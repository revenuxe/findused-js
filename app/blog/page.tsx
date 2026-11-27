import type { Metadata } from "next";
import { getBlogSummaries } from "@/lib/blog-server";
import { jsonLd } from "@/lib/blog";
import { BlogListClient } from "./blog-list-client";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: { absolute: "Laptop Selling & Buying Guides | FindUsed Journal" },
  description:
    "Practical laptop selling guides, refurbished buying checklists, and upgrade comparisons. Get clear answers and plan your next step with FindUsed.",
  keywords: ["laptop blog", "refurbished laptop guide", "selling laptop tips", "tech insights", "laptop comparisons"],
  alternates: { canonical: "https://findused.in/blog" },
  openGraph: {
    title: "FindUsed Blog - Tech Guides & Insights",
    url: "https://findused.in/blog",
  },
};

export default async function BlogPage() {
  const blogPosts = await getBlogSummaries();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://findused.in" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://findused.in/blog" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "FindUsed Blog",
            description: "Expert guides on buying and selling laptops, tech insights, and market trends",
            url: "https://findused.in/blog",
            publisher: {
              "@type": "Organization",
              name: "FindUsed",
              logo: { "@type": "ImageObject", url: "https://findused.in/assets/findused-logo.webp" },
            },
          }),
        }}
      />
      <BlogListClient blogPosts={blogPosts} />
    </>
  );
}
