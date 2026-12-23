import type { Metadata } from "next";

export const metadata: Metadata = {
  // The template is repeated here because a layout that sets a title stops the
  // root template from reaching the posts and category pages below it.
  title: { default: "Blog", template: "%s | Osvaldo Restrepo" },
  description:
    "Articles on AI engineering, LLMs, RAG systems, voice AI, and full-stack development. Practical guides from production experience.",
  openGraph: {
    images: ["/og.png"],
    title: "Blog | Osvaldo Restrepo",
    description:
      "Articles on AI engineering, LLMs, RAG systems, voice AI, and full-stack development.",
    url: "/blog",
    type: "website",
  },
  alternates: { canonical: "/blog" },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
