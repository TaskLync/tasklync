import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content/blog";
import { getAllCategories } from "@/lib/content/categories";
import { siteConfig } from "@/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/download`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/for-professionals`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/safety`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/careers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/delete-account`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/blog`, changeFrequency: "daily", priority: 0.9 },
  ];

  const blogPosts = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt ?? now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // NOTE: /blog/category/[slug] pages do not exist in the app today (the blog filters with ?category=).
  // They were listed in the previous sitemap, which produces 404 entries. They are dropped here.
  void getAllCategories;

  return [...staticPages, ...blogPosts];
}