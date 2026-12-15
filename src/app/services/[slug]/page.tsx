import { SOURCE_CONTENT } from "@/lib/i18n";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

export function generateStaticParams() {
  return SOURCE_CONTENT.servicesSection.items.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailClient slug={slug} />;
}
