import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { BlogPost, BlogListItem, BlogPostFrontmatter } from '@/types/blog'
import { defaultLocale, type Locale } from '@/i18n/config'
import { getAuthor } from './authors'
import { getCategory } from './categories'

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')
const TRANSLATIONS_DIR = path.join(process.cwd(), 'content', 'blog-i18n')

/**
 * Only these frontmatter fields may be overridden by a translation file.
 * Slug, dates, category, author, tags, images and relatedPosts always come from the English post.
 */
const TRANSLATABLE_FIELDS = [
  'title',
  'excerpt',
  'metaTitle',
  'metaDescription',
  'featuredImageAlt',
  'faqItems',
] as const

function findPostFile(slug: string): string | null {
  const walk = (dir: string): string | null => {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith('_')) {
        const result = walk(path.join(dir, entry.name))
        if (result) return result
      } else if (entry.isFile() && entry.name === `${slug}.mdx`) {
        return path.join(dir, entry.name)
      }
    }
    return null
  }
  return walk(CONTENT_DIR)
}

function getAllMdxFiles(dir: string): string[] {
  const results: string[] = []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.isDirectory() && !entry.name.startsWith('_')) {
      results.push(...getAllMdxFiles(path.join(dir, entry.name)))
    } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
      results.push(path.join(dir, entry.name))
    }
  }
  return results
}

/** Applies a translation file (if any) on top of the English frontmatter and body. */
function localize(
  frontmatter: BlogPostFrontmatter,
  content: string,
  locale: Locale
): { frontmatter: BlogPostFrontmatter; content: string } {
  if (locale === defaultLocale) return { frontmatter, content }

  try {
    const file = path.join(TRANSLATIONS_DIR, locale, `${frontmatter.slug}.mdx`)
    if (!fs.existsSync(file)) return { frontmatter, content }

    const parsed = matter(fs.readFileSync(file, 'utf-8'))
    const translated = parsed.data as Partial<BlogPostFrontmatter>
    const merged: Record<string, unknown> = { ...frontmatter }

    for (const field of TRANSLATABLE_FIELDS) {
      if (translated[field] !== undefined) merged[field] = translated[field]
    }

    return {
      frontmatter: merged as unknown as BlogPostFrontmatter,
      content: parsed.content,
    }
  } catch {
    // A broken translation file must never take the blog down: fall back to English.
    return { frontmatter, content }
  }
}

export function getAllPostSlugs(): string[] {
  return getAllMdxFiles(CONTENT_DIR).map(f => path.basename(f, '.mdx'))
}

export function getPostBySlug(slug: string, locale: Locale = defaultLocale): BlogPost | null {
  const filePath = findPostFile(slug)
  if (!filePath) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content: englishContent } = matter(raw)
  const english = data as BlogPostFrontmatter

  if (english.draft) return null

  const { frontmatter, content } = localize(english, englishContent, locale)

  return {
    ...frontmatter,
    content,
    readingTime: Math.ceil(readingTime(content).minutes),
    authorData: getAuthor(frontmatter.author),
    categoryData: getCategory(frontmatter.category),
  }
}

export function getAllPosts(locale: Locale = defaultLocale): BlogListItem[] {
  return getAllMdxFiles(CONTENT_DIR)
    .map(filePath => {
      const raw = fs.readFileSync(filePath, 'utf-8')
      const { data, content: englishContent } = matter(raw)
      const english = data as BlogPostFrontmatter

      if (english.draft) return null

      const { frontmatter, content } = localize(english, englishContent, locale)

      return {
        ...frontmatter,
        readingTime: Math.ceil(readingTime(content).minutes),
        authorData: getAuthor(frontmatter.author),
        categoryData: getCategory(frontmatter.category),
      } as BlogListItem
    })
    .filter((p): p is BlogListItem => p !== null)
    .sort((a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
}

export function getPostsByCategory(
  categorySlug: string,
  locale: Locale = defaultLocale
): BlogListItem[] {
  return getAllPosts(locale).filter(p => p.category === categorySlug)
}

export function getFeaturedPosts(limit = 1, locale: Locale = defaultLocale): BlogListItem[] {
  return getAllPosts(locale).filter(p => p.featured).slice(0, limit)
}

export function getRelatedPosts(
  slug: string,
  limit = 3,
  locale: Locale = defaultLocale
): BlogListItem[] {
  const post = getPostBySlug(slug, locale)
  if (!post) return []

  if (post.relatedPosts?.length) {
    const all = getAllPosts(locale)
    // Slugs that do not exist yet (for example planned articles) are skipped safely.
    return post.relatedPosts
      .map(s => all.find(p => p.slug === s))
      .filter((p): p is BlogListItem => !!p)
      .slice(0, limit)
  }

  return getPostsByCategory(post.category, locale)
    .filter(p => p.slug !== slug)
    .slice(0, limit)
}

export function getPaginatedPosts(page: number, perPage = 12, locale: Locale = defaultLocale) {
  const all = getAllPosts(locale)
  const totalPages = Math.ceil(all.length / perPage)
  const posts = all.slice((page - 1) * perPage, page * perPage)
  return { posts, totalPages, totalPosts: all.length, currentPage: page }
}