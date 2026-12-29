import { removeHtmlTag } from '@/helpers/remove-html-tag'
import type { InsightItem } from './types'

/**
 * 英語の題と本文がそろっている記事だけを英語側に出す。
 * どちらかが空の記事は日本語だけの記事として扱い、英語ページ（404）・
 * 英語の一覧・hreflang・sitemap のいずれにも出さない。
 * 一覧を fields で絞って取得するときは titleEn と contentEn を含めること。
 */
export const hasEnglish = ({
  titleEn,
  contentEn,
}: Pick<InsightItem, 'titleEn' | 'contentEn'>): boolean =>
  Boolean(titleEn?.trim() && removeHtmlTag(contentEn ?? '').trim())
