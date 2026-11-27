import { sellingLandings } from "@/lib/selling-landings";
import { serviceAreas } from "@/lib/service-areas";
import type { MetadataRoute } from "next";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { editorialPosts, getEditorialPost } from "@/lib/blog-content";
import { modelProfiles, modelProfileAliases, modelProfileKey } from "@/lib/model-content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createServerSupabaseClient();

  // Keep static and editorial URLs discoverable during a database outage.
  let blogs: { slug: string; updated_at: string | null }[] = [];
  try {
    const result = await supabase.from("blogs").select("slug, updated_at")
      .eq("published", true).abortSignal(AbortSignal.timeout(8000));
    if (result.error) console.warn("Sitemap: published blog lookup unavailable");
    else blogs = result.data || [];
  } catch {
    console.warn("Sitemap: using static and editorial URLs after blog lookup failed");
  }

  const allBlogs = [...editorialPosts, ...(blogs ?? []).filter(blog => !getEditorialPost(blog.slug) && blog.slug !== 'sell-used-laptop-bangalore-guide')];
  const blogEntries: MetadataRoute.Sitemap = allBlogs.map((blog) => ({
    url: `https://findused.in/blog/${blog.slug}`,
    ...(blog.updated_at && Number.isFinite(Date.parse(blog.updated_at)) ? { lastModified: new Date(blog.updated_at) } : {}),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const staticPages: MetadataRoute.Sitemap = [
    { url: "https://findused.in/", changeFrequency: "daily", priority: 1.0 },
    { url: "https://findused.in/laptop", changeFrequency: "weekly", priority: 0.95 },
    { url: "https://findused.in/sell", changeFrequency: "daily", priority: 0.95 },
    { url: "https://findused.in/sell/laptop", changeFrequency: "daily", priority: 0.9 },
    { url: "https://findused.in/sell/desktop", changeFrequency: "daily", priority: 0.9 },
    { url: "https://findused.in/about", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://findused.in/contact", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://findused.in/terms", changeFrequency: "yearly", priority: 0.5 },
    { url: "https://findused.in/privacy", changeFrequency: "yearly", priority: 0.5 },
    { url: "https://findused.in/blog", changeFrequency: "weekly", priority: 0.7 },
    ...Object.keys(sellingLandings).map(path => ({ url: `https://findused.in/${path}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    // Repair
    { url: "https://findused.in/bangalore/areas", changeFrequency: "monthly", priority: 0.7 },
    ...serviceAreas.map(area => ({ url: `https://findused.in/bangalore/areas/${area.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: "https://findused.in/repair", changeFrequency: "weekly", priority: 0.8 },
  ];

  const modelEntries: MetadataRoute.Sitemap = [];
  try {
    const [models, series, brands] = await Promise.all([
      supabase.from("models").select("slug,series_id").eq("active", true)
        .in("slug", [...Object.keys(modelProfiles), ...Object.keys(modelProfileAliases)].map(key => key.split("/")[1])).abortSignal(AbortSignal.timeout(8000)),
      supabase.from("series").select("id,slug,brand_id").abortSignal(AbortSignal.timeout(8000)),
      supabase.from("brands").select("id,slug,category_id").abortSignal(AbortSignal.timeout(8000)),
    ]);
    const categories = await supabase.from("categories").select("id,slug").eq("slug", "laptop").abortSignal(AbortSignal.timeout(8000));
    if (models.error || series.error || brands.error || categories.error) throw new Error("Model sitemap lookup unavailable");
    for (const model of models.data ?? []) {
      const family = series.data?.find(row => row.id === model.series_id);
      const brand = brands.data?.find(row => row.id === family?.brand_id);
      if (!family?.slug || !brand?.slug || !model.slug || brand.category_id !== categories.data?.[0]?.id || !modelProfiles[modelProfileKey(brand.slug, model.slug)]) continue;
      modelEntries.push({ url: `https://findused.in/sell/laptop/${brand.slug}/${family.slug}/${model.slug}`, changeFrequency: "monthly", priority: 0.7 });
    }
  } catch {
    console.warn("Sitemap: verified model URLs temporarily unavailable");
  }
  return [...new Map([...staticPages, ...blogEntries, ...modelEntries].map(entry => [entry.url, entry])).values()];
}
