import { NextRequest, NextResponse } from "next/server";
import { SOURCE_CONTENT, TranslationContent } from "@/lib/i18n";

const NON_TRANSLATABLE_KEYS = new Set([
  "slug",
  "defaultRole",
  "roleValue",
  "num",
]);

// Server-side in-memory cache across requests
const translationCache = new Map<string, TranslationContent>();

function collectStrings(
  obj: unknown,
  out: string[],
  parentKey = ""
): void {
  if (typeof obj === "string") {
    if (!NON_TRANSLATABLE_KEYS.has(parentKey)) {
      out.push(obj);
    }
    return;
  }
  if (Array.isArray(obj)) {
    for (const item of obj) {
      collectStrings(item, out, parentKey);
    }
    return;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      collectStrings(v, out, k);
    }
  }
}

function applyStrings(
  obj: unknown,
  translated: string[],
  cursor: { index: number },
  parentKey = ""
): unknown {
  if (typeof obj === "string") {
    if (NON_TRANSLATABLE_KEYS.has(parentKey)) {
      return obj;
    }
    const next = translated[cursor.index] ?? obj;
    cursor.index += 1;
    return next;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => applyStrings(item, translated, cursor, parentKey));
  }
  if (obj && typeof obj === "object") {
    const res: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      res[k] = applyStrings(v, translated, cursor, k);
    }
    return res;
  }
  return obj;
}

async function translateViaGoogleCloud(
  texts: string[],
  target: string,
  apiKey: string
): Promise<string[]> {
  const res = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: texts,
        source: "en",
        target,
        format: "text",
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`Google Cloud Translate failed: ${res.status}`);
  }
  const data = (await res.json()) as {
    data?: { translations?: { translatedText: string }[] };
  };
  const items = data.data?.translations ?? [];
  return texts.map((orig, i) => items[i]?.translatedText ?? orig);
}

async function translateSinglePublic(
  text: string,
  target: string
): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    target
  )}&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) {
    throw new Error(`Public translate failed: ${res.status}`);
  }
  const data = (await res.json()) as unknown[];
  const segments = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
  const joined = segments.map((seg) => String(seg[0] ?? "")).join("");
  return joined || text;
}

async function translateInBatches(
  texts: string[],
  target: string,
  batchSize = 15
): Promise<string[]> {
  const results: string[] = new Array(texts.length);
  for (let i = 0; i < texts.length; i += batchSize) {
    const slice = texts.slice(i, i + batchSize);
    const translatedSlice = await Promise.all(
      slice.map((text) =>
        translateSinglePublic(text, target).catch(() => text)
      )
    );
    for (let j = 0; j < translatedSlice.length; j++) {
      results[i + j] = translatedSlice[j];
    }
  }
  return results;
}

export async function GET(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get("lang")?.trim();

  if (!lang || lang === "en") {
    return NextResponse.json({
      ok: true,
      lang: "en",
      content: SOURCE_CONTENT,
    });
  }

  // Basic ISO language code validation (e.g. "de", "fr", "zh-CN", "pt-BR")
  if (!/^[a-zA-Z]{2,3}(-[a-zA-Z]{2,4})?$/.test(lang)) {
    return NextResponse.json(
      { ok: false, error: "Invalid language code." },
      { status: 400 }
    );
  }

  const cached = translationCache.get(lang);
  if (cached) {
    return NextResponse.json({
      ok: true,
      lang,
      cached: true,
      content: cached,
    });
  }

  try {
    const sourceStrings: string[] = [];
    collectStrings(SOURCE_CONTENT, sourceStrings);

    const googleApiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
    const translatedStrings = googleApiKey
      ? await translateViaGoogleCloud(sourceStrings, lang, googleApiKey)
      : await translateInBatches(sourceStrings, lang);

    const translatedContent = applyStrings(
      SOURCE_CONTENT,
      translatedStrings,
      { index: 0 }
    ) as TranslationContent;

    translationCache.set(lang, translatedContent);

    return NextResponse.json({
      ok: true,
      lang,
      cached: false,
      content: translatedContent,
    });
  } catch (err) {
    console.error("Translation error:", err);
    return NextResponse.json(
      { ok: false, error: "Translation service unavailable." },
      { status: 502 }
    );
  }
}
