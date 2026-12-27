import { BreadCrumbs } from '@/components/bread-crumbs'
import { GeometricBackground } from '@/components/geometric-background'
import { buildMetadata } from '@/lib/metadata'
import Link from 'next/link'

// 「営業・サービスのご案内」を選んだ送信の完了画面。GA4 の generate_lead（URL に
// contact/completed を含むと発火）に数えないため、通常の完了画面とは URL を分けている。
type Props = {
  params: Promise<{
    language: 'ja' | 'en'
  }>
}

export const generateMetadata = async ({ params }: Props) => {
  const { language } = await params

  if (language === 'ja') {
    return {
      ...buildMetadata({
        language,
        path: 'contact/received',
        title: 'お問い合わせ完了 | 株式会社MUSICO',
        description: '株式会社MUSICOへのお問い合わせ完了ページです。',
      }),
      robots: { index: false, follow: false },
    }
  }

  return {
    ...buildMetadata({
      language,
      path: 'contact/received',
      title: 'Contact Completed | MUSICO Inc.',
      description: 'Contact completion page for MUSICO Inc.',
    }),
    robots: { index: false, follow: false },
  }
}

export default async function ContactReceivedPage({ params }: Props) {
  const { language } = await params

  return (
    <>
      <GeometricBackground className="fixed" />
      <div className="py-[100px] md:py-[160px] px-4">
        <div className="bg-paper max-w-[800px] w-full mx-auto px-4 md:px-10 py-8 md:py-10 rounded-md flex flex-col gap-y-6 text-center">
          <h1 className="text-center text-2xl md:text-3xl font-display">
            {language === 'ja' ? 'お問い合わせ完了' : 'Inquiry Completed'}
          </h1>
          <div className="leading-7 md:leading-8 tracking-wide text-sm md:text-base">
            {language === 'ja' ? (
              <>
                <p>ご案内頂きありがとうございます。</p>
                <p>内容を受け付けました。</p>
                <p>内容によりご返信を差し上げない場合があります。</p>
                <p>あらかじめご了承ください。</p>
              </>
            ) : (
              <>
                <p>Thank you for your proposal.</p>
                <p>We have received your message.</p>
                <p>We may not be able to reply to every proposal.</p>
                <p>Thank you for your understanding.</p>
              </>
            )}
          </div>
          <Link
            href={language === 'ja' ? '/ja' : '/en'}
            className="flex items-center gap-x-1 font-bold text-darkNavy hover:underline underline-offset-2 mx-auto"
          >
            {language === 'ja' ? 'トップページへ戻る' : 'Back to Homepage'}
          </Link>
        </div>
      </div>
      <BreadCrumbs
        language={language}
        crumbs={[
          {
            labelJa: 'お問い合わせ',
            labelEn: 'Contact',
            href: '/contact',
          },
          {
            labelJa: 'お問い合わせ完了',
            labelEn: 'Contact Completed',
            href: '/contact/received',
          },
        ]}
      />
    </>
  )
}
