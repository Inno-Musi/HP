import localNewsJson from './local-news.json'
import type { NewsItem } from './types'

// サイト内のファイル（local-news.json）に書いたお知らせ。
// microCMS の news が無くても本番で出る。直すときは local-news.json を編集する。
export const localNews: NewsItem[] = [...(localNewsJson as NewsItem[])].sort(
  (a, b) => (a.publishedAt < b.publishedAt ? 1 : -1),
)

export const findLocalNews = (id: string): NewsItem | undefined =>
  localNews.find((n) => n.id === id)

// サイト内のお知らせと CMS のお知らせを 1 本にまとめる（同じ id はサイト内を優先・新しい順）
export const mergeWithLocalNews = (cms: NewsItem[]): NewsItem[] => {
  const ids = new Set(localNews.map((n) => n.id))
  return [...localNews, ...cms.filter((n) => !ids.has(n.id))].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  )
}
