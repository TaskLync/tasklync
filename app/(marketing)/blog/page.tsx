import { Suspense } from "react";
import { getLocale, getTranslations } from "next-intl/server";

import { getAllPosts, getFeaturedPosts } from "@/lib/content/blog";
import { getAllCategories } from "@/lib/content/categories";
import type { Locale } from "@/i18n/config";

import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { PostGrid } from "@/components/blog/PostGrid";

import { generateMetadata as buildMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
} from "@/lib/seo/schemas";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("blogIndex");

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blog",
  });
}

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function BlogIndexPage({
  searchParams,
}: PageProps) {
  const resolvedSearchParams = await searchParams;
  const locale = (await getLocale()) as Locale;

  const allPosts = getAllPosts(locale);
  const [featured] = getFeaturedPosts(1, locale);
  const categories = getAllCategories();

  const activeCategory = resolvedSearchParams.category;

  const filteredPosts = activeCategory
    ? allPosts.filter((post) => post.category === activeCategory)
    : allPosts;

  const gridPosts = featured
    ? filteredPosts.filter((post) => post.slug !== featured.slug)
    : filteredPosts;

  const schema = buildSchemaGraph([
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Blog", url: "/blog" },
    ]),
    {
      "@type": "ItemList",
      itemListElement: gridPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  ]);

  return (
    <main
      className=""
      style={{ background: "#F7F7F2", minHeight: "100vh" }}
    >
      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <BlogHero />

      {featured && <FeaturedPost post={featured} />}

      <Suspense fallback={null}>
        <CategoryFilter categories={categories} />
      </Suspense>

      <PostGrid posts={gridPosts} />

      <div className="h-24" />
    </main>
  );
}