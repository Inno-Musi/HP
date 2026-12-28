import { CaseLink } from '@/components/site-event'
import { fetchWorkDetail } from '@/services/works/fetch-work-detail'
import type { WorkItem } from '@/services/works/types'

const cafe = 'us-bank-office-cafe'
const relocation = 'enterprise-office-relocation-fb'
const dining = 'us-ibank-executive-dining'
const ordering = 'inventory-ordering-platform'

// 日本語トップに出す3本。会社の実績として閲覧の多い食の事例を並べる。
export function featuredWorks(works: WorkItem[]) {
  const bySlug = new Map(works.filter((w) => w.slug).map((w) => [w.slug, w]))
  const selected = []
  for (const slug of [cafe, dining, relocation]) {
    const work = bySlug.get(slug)
    if (work) selected.push(work)
    bySlug.delete(slug)
  }
  return [...selected, ...bySlug.values()].slice(0, 3)
}

const articles = new Map([
  ['office-cafe-introduction-guide', { slug: cafe, title: '米国系金融機関のオフィスカフェ運営を見る' }],
  ['employee-cafeteria-launch', { slug: relocation, title: '1,000名以上のオフィスで食堂とカフェを立ち上げた事例' }],
  ['employee-cafeteria-outsourcing', { slug: relocation, title: 'オフィス移転で、設計から運営までどこを委託したか' }],
  ['what-is-executive-dining', { slug: dining, title: '投資銀行で役員ダイニングとカフェを一緒に運営した事例' }],
])

export const consultation = new Map([
  [cafe, 'オフィスカフェの運営費を相談する'],
  [relocation, '移転に伴う食堂の立ち上げを相談する'],
  [dining, '役員・来客向けの食事提供を相談する'],
  [ordering, '在庫管理と発注の効率化を相談する'],
])

export async function RelatedCases({ article }: { article?: string }) {
  const match = article ? articles.get(article) : undefined
  if (article && !match) return null
  const choices = match ? [match] : [
    { slug: cafe, title: '米国系金融機関のオフィスカフェ運営' },
    { slug: relocation, title: '1,000名以上のオフィスの移転と食堂・カフェの立ち上げ' },
  ]
  const available = await Promise.all(choices.map(async (item) =>
    (await fetchWorkDetail(item.slug))?.slug === item.slug ? item : null))
  if (!available.some(Boolean)) return null

  return (
    <section className="w-full max-w-[800px] lg:max-w-[1000px] mx-auto">
      <h2 className="text-xl md:text-2xl font-display text-darkNavy mb-4">
        {article ? 'この記事に関連する事例' : 'オフィスの食を支える仕事'}
      </h2>
      {available.map((item) => item && (
        <CaseLink key={item.slug} placement={article ? 'insight' : 'about'}
          slug={item.slug} href={`/ja/works/${item.slug}`}
          className="flex items-center justify-between gap-4 border-t border-hairline bg-paper px-5 py-5 text-darkNavy leading-relaxed hover:underline underline-offset-4">
          <span>{item.title}</span>
          <span aria-hidden="true" className="text-brass">→</span>
        </CaseLink>
      ))}
    </section>
  )
}
