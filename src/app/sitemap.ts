import { fetchInsightsList } from '@/services/insights/fetch-insights-list'
import { hasEnglish } from '@/services/insights/has-english'
import { fetchNewsList } from '@/services/news/fetch-news-list'
import { fetchWorksList } from '@/services/works/fetch-works-list'
import type { MetadataRoute } from 'next'

const BASE_URL = 'https://www.musico.co.jp'

/**
 * sitemap.ts は既定でビルド時に静的生成されるため、microCMS で記事を改訂しても
 * 次のデプロイまで lastmod が動かない（実測: 2026-09-12 の改訂が反映されず
 * 8/15・8/22 のまま）。記事ページと同じく ISR で定期的に再生成する。
 */
export const revalidate = 3600

/**
 * sitemap の lastmod に使う日付。
 * publishedAt は初回公開日で、microCMS で本文を直しても動かない。
 * 記事を改訂したことを検索エンジンに伝えるには revisedAt（最終改訂日時）を優先する。
 */
const lastModifiedOf = (
  item: { revisedAt?: string; publishedAt?: string },
): Date | undefined => {
  const value = item.revisedAt ?? item.publishedAt
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

const bilingualEntries = (
  path: string,
  priority: number,
  lastModified?: Date,
  withEnglish = true,
): MetadataRoute.Sitemap => {
  const suffix = path ? `/${path}` : ''
  const jaUrl = `${BASE_URL}/ja${suffix}`
  const enUrl = `${BASE_URL}/en${suffix}`
  if (!withEnglish) {
    return [
      {
        url: jaUrl,
        lastModified: lastModified ?? new Date(),
        alternates: { languages: { ja: jaUrl } },
        priority,
      },
    ]
  }

  const alternates = { languages: { ja: jaUrl, en: enUrl } }

  return [
    { url: jaUrl, lastModified: lastModified ?? new Date(), alternates, priority },
    { url: enUrl, lastModified: lastModified ?? new Date(), alternates, priority },
  ]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { path: '', priority: 1 },
    { path: 'about', priority: 0.8 },
    { path: 'services', priority: 0.8 },
    { path: 'corporate-food', priority: 0.7 },
    { path: 'office-cafe', priority: 0.7 },
    { path: 'executive-dining', priority: 0.7 },
    { path: 'catering', priority: 0.7 },
    { path: 'regional', priority: 0.7 },
    { path: 'dx-ai', priority: 0.7 },
    { path: 'talent', priority: 0.7 },
    { path: 'works', priority: 0.7 },
    { path: 'insights', priority: 0.7 },
    { path: 'careers', priority: 0.7 },
    { path: 'contact', priority: 0.8 },
    { path: 'materials', priority: 0.6 },
    { path: 'news', priority: 0.7 },
    { path: 'privacy-policy', priority: 0.3 },
    { path: 'security-policy', priority: 0.3 },
  ]

  const [works, news, insights] = await Promise.all([
    fetchWorksList({ limit: 100, fields: ['slug', 'publishedAt', 'revisedAt'] }),
    fetchNewsList({ limit: 100, fields: ['id', 'publishedAt', 'revisedAt'] }),
    fetchInsightsList({
      limit: 100,
      fields: ['slug', 'publishedAt', 'revisedAt', 'titleEn', 'contentEn'],
    }),
  ])

  return [
    ...staticPages.flatMap(({ path, priority }) =>
      bilingualEntries(path, priority),
    ),
    ...works.contents
      .filter((work) => work.slug)
      .flatMap((work) =>
        bilingualEntries(`works/${work.slug}`, 0.6, lastModifiedOf(work)),
      ),
    ...news.contents.flatMap((item) =>
      bilingualEntries(`news/${item.id}`, 0.5, lastModifiedOf(item)),
    ),
    ...insights.contents
      .filter((item) => item.slug)
      .flatMap((item) =>
        bilingualEntries(
          `insights/${item.slug}`,
          0.6,
          lastModifiedOf(item),
          hasEnglish(item),
        ),
      ),
  ]
}
