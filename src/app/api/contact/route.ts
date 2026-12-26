import { NextRequest, NextResponse } from "next/server";

interface InquiryPayload {
  role?: string;
  service?: string;
  name?: string;
  email?: string;
  phone?: string;
  region?: string;
  message?: string;
  locale?: string;
  companyWebsite?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createReferenceId(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `VS-2026-${random}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;

    // Honeypot check: silently accept spam without forwarding
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: createReferenceId(),
      });
    }

    const role = body.role?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const region = body.region?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const locale = body.locale?.trim() ?? "en";

    if (!role || !name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Role, name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid business email address." },
        { status: 400 }
      );
    }

    const referenceId = createReferenceId();
    const record = {
      referenceId,
      role,
      service: service || "General",
      name,
      email,
      phone: phone || "N/A",
      region: region || "N/A",
      message,
      locale,
      receivedAt: new Date().toISOString(),
    };

    // Optional Resend email delivery
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "contact@veselisourcing.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "Veseli Sourcing <onboarding@resend.dev>";

    if (resendApiKey && toEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${referenceId}] New ${role} Inquiry — ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Role: ${role}`,
            `Service: ${record.service}`,
            `Name / Company: ${name}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${record.phone}`,
            `Target Region: ${record.region}`,
            `Language: ${locale.toUpperCase()}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          { ok: false, error: "Unable to send inquiry right now." },
          { status: 502 }
        );
      }
    }

    // Optional Webhook forwarding (Slack, Discord, n8n, Zapier, Make)
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch((err) => {
        console.error("Webhook delivery failed:", err);
      });
    }

    console.info("Veseli Sourcing inquiry received:", record);

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
