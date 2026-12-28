import { featuredWorks } from '@/features/works/_components/case-paths'
import { Button } from '@/components/button'
import { MotionUp } from '@/components/motion-up'
import { WorkCard } from '@/features/works/_components/work-card'
import { fetchWorksList } from '@/services/works/fetch-works-list'
import Link from 'next/link'

type Props = {
  language: 'ja' | 'en'
}

export const SectionWorks = async ({ language }: Props) => {
  const FETCH_LIMIT = language === 'ja' ? 100 : 3
  const res = await fetchWorksList({
    limit: FETCH_LIMIT,
    orders: '-publishedAt',
  })
  const worksList = language === 'ja' ? featuredWorks(res.contents) : res.contents
  if (!worksList.length) return null

  return (
    <div className="flex flex-col gap-y-10 items-center">
      <MotionUp>
        <div className="text-center">
          <p className="text-6xl font-medium text-darkNavy font-roboto">
            WORKS
          </p>
          {language === 'ja' && (
            <h2 className="text-lg font-medium">実績・事例</h2>
          )}
        </div>
      </MotionUp>
      <div className="w-[1200px] max-w-[calc(100vw-32px)] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {worksList.map((work) => (
          <MotionUp key={work.id}>
            <WorkCard
              work={work}
              placement="home"
              sizes={
                language === 'ja'
                  ? '(min-width: 768px) 400px, (min-width: 640px) 50vw, 100vw'
                  : undefined
              }
              language={language}
              href={work.slug ? `/${language}/works/${work.slug}` : undefined}
            />
          </MotionUp>
        ))}
      </div>
      <MotionUp>
        {language === 'ja' ? (
          <div className="flex flex-col items-center gap-y-5 px-4 text-center">
            <p className="text-sm md:text-base leading-relaxed text-ink/80">
              オフィスの食堂・カフェ・ケータリングのご相談を承っています。
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link href="/ja/contact">
                <Button
                  type="button"
                  text="食堂・カフェの運営を相談する"
                  className="rounded-full bg-darkNavy text-white border border-darkNavy py-3 px-8 hover:opacity-80 duration-300 font-roboto"
                />
              </Link>
              <Link href="/ja/works">
                <Button
                  type="button"
                  text="すべての事例を見る"
                  className="rounded-full bg-paper text-darkNavy border border-darkNavy py-3 px-8 hover:opacity-100 hover:bg-darkNavy hover:text-white duration-300 font-roboto"
                />
              </Link>
            </div>
          </div>
        ) : (
          <Link href="/en/works">
            <Button
              type="button"
              text="See More"
              className="rounded-full bg-paper text-darkNavy border border-darkNavy py-3 px-12 hover:opacity-100 hover:bg-darkNavy hover:text-white duration-300 text-lg font-roboto"
            />
          </Link>
        )}
      </MotionUp>
    </div>
  )
}
