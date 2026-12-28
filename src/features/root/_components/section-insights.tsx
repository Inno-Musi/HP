import { Button } from '@/components/button'
import { MotionUp } from '@/components/motion-up'
import { InsightCard } from '@/features/insights/_components/insights-list'
import { fetchInsightsList } from '@/services/insights/fetch-insights-list'
import Link from 'next/link'

// 日本語トップ専用（英語トップには出さない）。
export const SectionInsights = async () => {
  const { contents: insights } = await fetchInsightsList({
    limit: 3,
    fields: [
      'id',
      'slug',
      'titleJa',
      'descriptionJa',
      'categoryJa',
      'publishedAt',
    ],
  })

  if (insights.length === 0) return null

  return (
    <div className="flex flex-col gap-y-10 items-center">
      <MotionUp>
        <div className="text-center">
          <p className="text-6xl font-medium text-darkNavy font-roboto">
            INSIGHTS
          </p>
          <h2 className="text-lg font-medium">記事・コラム</h2>
        </div>
      </MotionUp>
      <div className="w-[1200px] max-w-[calc(100vw-32px)] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((insight) => (
          <MotionUp key={insight.id}>
            <InsightCard insight={insight} language="ja" as="h3" />
          </MotionUp>
        ))}
      </div>
      <MotionUp>
        <Link href="/ja/insights">
          <Button
            type="button"
            text="すべての記事を見る"
            className="rounded-full bg-paper text-darkNavy border border-darkNavy py-3 px-8 hover:opacity-100 hover:bg-darkNavy hover:text-white duration-300 font-roboto"
          />
        </Link>
      </MotionUp>
    </div>
  )
}
