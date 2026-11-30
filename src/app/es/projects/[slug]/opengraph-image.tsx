/* Tarjeta social de cada proyecto, p. ej. /es/projects/mila-neonatal-llm/opengraph-image */
import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/ogCard";
import { PROJECT_META } from "@/lib/projectMeta";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = PROJECT_META[slug]?.es;
  return ogCard({
    eyebrow: "Proyecto",
    title: meta?.title ?? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: meta?.subtitle,
  });
}
