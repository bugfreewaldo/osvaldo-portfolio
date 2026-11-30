import { getPostBySlug } from "@/lib/blog";
import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/ogCard";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug, "es") ?? getPostBySlug(slug);
  return ogCard({
    eyebrow: post?.frontmatter.category || "Blog",
    title: post?.frontmatter.title || slug.replace(/-/g, " "),
  });
}
