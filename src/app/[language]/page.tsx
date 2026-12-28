import { SectionContact } from '@/features/root/_components/section-contact'
import { SectionFv } from '@/features/root/_components/section-fv'
import { SectionInsights } from '@/features/root/_components/section-insights'
import { SectionNews } from '@/features/root/_components/section-news'
import { SectionServices } from '@/features/root/_components/section-services'
import { SectionWorks } from '@/features/root/_components/section-works'
import {
  TrustBar,
  companyTrustSectors,
  companyTrustStats,
  homeTrustStatsJa,
} from '@/components/trust-bar'
import { buildMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{
    language: 'en' | 'ja'
  }>
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { language } = await params

  if (language === 'ja') {
    return buildMetadata({
      language,
      title: '株式会社MUSICO | 社員食堂・オフィスカフェ・ケータリングの運営',
      description:
        '株式会社MUSICO（ミュジコ）は、外資系金融機関をはじめとする企業の社員食堂・オフィスカフェ・役員食堂・ケータリングを、企画から運営まで担う会社です。ホスピタリティ業界向けのAI/DX、人材支援、地方創生も手がけています。',
    })
  }

  return buildMetadata({
    language,
    title: 'MUSICO Inc. | A Hospitality Innovation Firm',
    description:
      'MUSICO is a Hospitality Innovation Firm. We weave food, space, operations, and technology into one continuous system — with AI/DX and Talent as focus areas, implemented on-site across corporate food, catering, and regional revitalization.',
  })
}

export default async function HomePage({ params }: Props) {
  const { language } = await params

  return (
    <div className="flex flex-col gap-y-12 lg:gap-y-20 bg-ivory overflow-hidden">
      <SectionFv language={language} />
      <TrustBar
        language={language}
        labelJa="支援実績のある業種"
        labelEn="Sectors We Serve"
        sectors={companyTrustSectors}
        stats={language === 'ja' ? homeTrustStatsJa : companyTrustStats}
      />
      <SectionServices language={language} />
      <SectionWorks language={language} />
      {language === 'ja' && <SectionInsights />}
      <SectionNews language={language} />
      <SectionContact language={language} />
    </div>
  )
}
