import { BreadCrumbs } from '@/components/bread-crumbs'
import { Button } from '@/components/button'
import { buildMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Link from 'next/link'

type Props = {
  params: Promise<{ language: 'ja' | 'en' }>
}

export const generateMetadata = async ({ params }: Props) => {
  const { language } = await params

  if (language === 'ja') {
    return buildMetadata({
      language,
      path: 'services',
      title: '事業内容｜フード／ホスピタリティ・AI/DX・人材支援 | 株式会社MUSICO',
      description:
        '社員食堂・オフィスカフェの運営から、ホスピタリティ業界向けのAI/DX、人材支援まで。MUSICOの3つの注力領域と、ケータリング・地方創生の関連領域をご紹介します。外資・大手企業での実績多数。',
    })
  }

  return buildMetadata({
    language,
    path: 'services',
    title: 'Services - Food/Hospitality, AI/DX, Talent | MUSICO Inc.',
    description:
      'From office café and employee dining operations to hospitality AI/DX and talent solutions — MUSICO’s three focus areas, plus catering and regional revitalization.',
  })
}

const featuredServices = [
  {
    titleJa: 'フード／ホスピタリティ',
    titleEn: 'Food / Hospitality',
    descJa:
      '外資・大手企業のオフィスカフェ・社員食堂・エグゼクティブダイニングを、企画から運営まで一気通貫で再設計。グローバル金融機関からITまで支援実績多数。',
    descEn:
      'End-to-end redesign of office cafés, employee dining, and executive dining for global enterprises — proven across leading financial institutions and tech firms.',
    image: '/service-corporate-food.jpg',
    href: '/corporate-food',
  },
  {
    titleJa: 'AI/DX × Hospitality',
    titleEn: 'AI/DX × Hospitality',
    descJa:
      '現場を知っているからこそ作れる、ホスピタリティ業界専用のAI/DX。属人化したノウハウを構造化し、現場で定着する仕組みへと再設計します。PoCパートナー募集中。',
    descEn:
      'Built by people who run the floor — AI/DX designed specifically for the hospitality industry. We structure knowledge trapped in individuals into systems that take root on-site. PoC partners welcome.',
    image: '/service-ai-dx.jpg',
    href: '/dx-ai',
  },
  {
    titleJa: '人材支援',
    titleEn: 'Talent Solutions',
    descJa:
      '人材紹介会社ではなく、人材課題ソリューションファーム。中立コンサルから入り、採用・育成・派遣・外部委託を組み合わせて根本解決します。',
    descEn:
      'Not a staffing agency — a talent solutions firm. Starting from a neutral diagnosis, we combine hiring, development, staffing, and outsourcing to solve at the root.',
    image: '/service-talent.jpg',
    href: '/talent',
  },
]

const coreServices = [
  {
    titleJa: 'ケータリング・イベント',
    titleEn: 'Catering & Events',
    descJa:
      'VIPイベント・役員会・社内パーティー・ポップアップまで、目的とグレードに応じた食体験を設計・実装します。',
    descEn:
      'Designing and executing food experiences — from VIP events and board dinners to internal parties and pop-ups — calibrated to purpose and standard.',
    image: '/service-catering.jpg',
    href: '/catering',
  },
  {
    titleJa: '地方創生支援',
    titleEn: 'Regional Revitalization',
    descJa:
      '食・農・観光を掛け合わせた地域ブランディングと事業開発。自治体・地域事業者と共に、持続可能な仕組みを現場で設計します。',
    descEn:
      'Regional branding and business development built across food, agriculture, and tourism — designed on-site with local governments and operators for sustainability.',
    image: '/service-regional.jpg',
    href: '/regional',
  },
]

// 直営店舗（内容を直すときはここだけ書き換える）
const ownedRestaurant = {
  name: 'YUUM CAFE&DINING',
  placeJa: 'コレド室町テラス 1F（東京・日本橋）',
  placeEn: 'COREDO Muromachi Terrace 1F, Nihonbashi, Tokyo',
  openJa: '2026年12月10日オープン',
  openEn: 'Opened December 10, 2026',
  descJa:
    '企業の食の現場で培った運営を、街のお客様へ。プレートランチとコーヒー、夜はお酒と料理を楽しめるカフェダイニングです。',
  descEn:
    'The operations we have refined inside corporate dining, now open to the city — plate lunches and coffee by day, drinks and dishes by night.',
  addressJa: '〒103-0022 東京都中央区日本橋室町3-2-1',
  addressEn: '3-2-1 Nihonbashi-Muromachi, Chuo-ku, Tokyo 103-0022',
  hoursJa: '11:00〜23:00',
  hoursEn: '11:00–23:00',
  url: 'https://www.yuum.jp/',
}

export default async function ServicesPage({ params }: Props) {
  const { language } = await params

  return (
    <>
      <div className="bg-ivory">
        <div className="max-w-[calc(100vw-32px)] mx-auto py-24 md:py-32 flex flex-col gap-y-16 lg:gap-y-24">
          {/* ヘッダー */}
          <div className="flex flex-col gap-y-6 max-w-[800px] lg:max-w-[1000px] w-full mx-auto">
            <div className="flex flex-col gap-y-3">
              <p className="text-sm font-roboto tracking-widest text-brass uppercase">
                Services
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-darkNavy">
                {language === 'ja' ? '事業内容' : 'What We Do'}
              </h1>
            </div>
            <div className="flex flex-col gap-y-4 text-base md:text-lg leading-relaxed text-zinc-700">
              <p className="text-darkNavy font-bold text-lg md:text-xl">
                {language === 'ja'
                  ? 'ホスピタリティを再設計する Hospitality Innovation Firm。'
                  : 'A Hospitality Innovation Firm — redesigning hospitality, end to end.'}
              </p>
              <p>
                {language === 'ja'
                  ? '私たちは、フード／ホスピタリティ、AI/DX、人材支援の3領域を注力領域として、ホスピタリティ業界の構造課題に挑んでいます。現場運用で培った知見を起点に、戦略から現場実装まで一気通貫で支援します。'
                  : "We focus on three areas — Food/Hospitality, AI/DX, and Talent — to tackle the structural challenges of the hospitality industry, supporting clients end to end from strategy to on-site execution, built on the know-how we've accumulated by running the floor."}
              </p>
              <p>
                {language === 'ja'
                  ? '加えて、ケータリング・イベントや地方創生といった関連領域でも、現場でホスピタリティを実装。そこで得た知見を、注力領域の方法論に還元しています。'
                  : 'We also implement hospitality on-site in related areas such as Catering & Events and Regional Revitalization — feeding what we learn back into the methodologies of our focus areas.'}
              </p>
            </div>
          </div>

          {/* 注力領域 - Featured */}
          <div className="flex flex-col gap-y-6 max-w-[800px] lg:max-w-[1000px] w-full mx-auto">
            <div className="flex items-center gap-x-3">
              <span className="inline-block w-2 h-2 rounded-full bg-darkNavy" />
              <p className="text-sm font-roboto tracking-[0.2em] font-semibold text-darkNavy uppercase">
                {language === 'ja' ? '注力領域 / Focus Areas' : 'Focus Areas'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <Link
                  key={service.titleJa}
                  href={`/${language}${service.href}`}
                  className="group bg-paper rounded-md overflow-hidden shadow-sm border-2 border-darkNavy flex flex-col hover:shadow-lg transition-shadow duration-200 relative"
                >
                  <span className="absolute z-10 top-3 left-3 inline-block px-3 py-1 bg-darkNavy text-white text-[10px] font-roboto font-semibold tracking-widest rounded">
                    {language === 'ja' ? 'FOCUS' : 'FOCUS'}
                  </span>
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={service.image}
                      alt={language === 'ja' ? service.titleJa : service.titleEn}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-6 py-6 flex flex-col gap-y-3 flex-1">
                    <p className="text-darkNavy font-bold text-lg md:text-xl">
                      {language === 'ja' ? service.titleJa : service.titleEn}
                    </p>
                    <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                      {language === 'ja' ? service.descJa : service.descEn}
                    </p>
                    <p className="text-xs font-roboto text-darkNavy mt-auto pt-2 group-hover:underline underline-offset-2 font-semibold">
                      {language === 'ja' ? '詳しく見る →' : 'Learn more →'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 現場領域 - Core (Execution Domains) */}
          <div className="flex flex-col gap-y-6 max-w-[800px] lg:max-w-[1000px] w-full mx-auto">
            <div className="flex items-center gap-x-3">
              <span className="inline-block w-2 h-2 rounded-full bg-zinc-400" />
              <p className="text-sm font-roboto tracking-[0.2em] font-semibold text-zinc-500 uppercase">
                {language === 'ja' ? '関連領域 / Related Areas' : 'Related Areas'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {coreServices.map((service) => (
                <Link
                  key={service.titleJa}
                  href={`/${language}${service.href}`}
                  className="group bg-paper rounded-md overflow-hidden shadow-sm border border-hairline flex flex-col hover:shadow-md transition-shadow duration-200"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={service.image}
                      alt={language === 'ja' ? service.titleJa : service.titleEn}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-5 py-4 flex flex-col gap-y-2 flex-1">
                    <p className="text-darkNavy font-bold text-base">
                      {language === 'ja' ? service.titleJa : service.titleEn}
                    </p>
                    <p className="text-xs font-roboto text-zinc-400 mt-auto group-hover:text-darkNavy group-hover:underline underline-offset-2">
                      {language === 'ja' ? '詳しく見る →' : 'Learn more →'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 直営店舗 */}
          <div className="flex flex-col gap-y-6 max-w-[800px] lg:max-w-[1000px] w-full mx-auto">
            <div className="flex items-center gap-x-3">
              <span className="inline-block w-2 h-2 rounded-full bg-brass" />
              <p className="text-sm font-roboto tracking-[0.2em] font-semibold text-zinc-500 uppercase">
                {language === 'ja' ? '直営店舗 / Our Restaurant' : 'Our Restaurant'}
              </p>
            </div>
            <a
              href={ownedRestaurant.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-paper rounded-md shadow-sm border border-hairline px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex flex-col gap-y-3 max-w-[620px]">
                <p className="text-xs font-roboto tracking-widest text-brass">
                  {language === 'ja'
                    ? ownedRestaurant.openJa
                    : ownedRestaurant.openEn}
                </p>
                <p className="text-darkNavy font-bold text-2xl md:text-3xl font-roboto tracking-wide">
                  {ownedRestaurant.name}
                </p>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  {language === 'ja'
                    ? ownedRestaurant.descJa
                    : ownedRestaurant.descEn}
                </p>
              </div>
              <div className="flex flex-col gap-y-1 text-sm text-zinc-600 md:text-right shrink-0">
                <p className="text-darkNavy font-semibold">
                  {language === 'ja'
                    ? ownedRestaurant.placeJa
                    : ownedRestaurant.placeEn}
                </p>
                <p>
                  {language === 'ja'
                    ? ownedRestaurant.addressJa
                    : ownedRestaurant.addressEn}
                </p>
                <p className="font-roboto">
                  {language === 'ja'
                    ? ownedRestaurant.hoursJa
                    : ownedRestaurant.hoursEn}
                </p>
                <p className="text-xs font-roboto text-darkNavy pt-2 font-semibold group-hover:underline underline-offset-2">
                  yuum.jp →
                </p>
              </div>
            </a>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-y-6 max-w-[800px] lg:max-w-[1000px] w-full mx-auto bg-darkNavy rounded-md px-8 md:px-12 py-10 text-white">
            <p className="text-xl md:text-2xl font-bold">
              {language === 'ja'
                ? 'どの領域でもまずはご相談ください'
                : 'Talk to Us About Any Domain'}
            </p>
            <p className="text-sm leading-relaxed opacity-80">
              {language === 'ja'
                ? '掲載以外のご要望にも対応します。ホスピタリティ領域の課題があれば、まずはお気軽にお問い合わせください。'
                : "We handle requests beyond what's listed. If you have a challenge in the hospitality domain, feel free to reach out."}
            </p>
            <Link href={`/${language}/contact`}>
              <Button
                type="button"
                text={language === 'ja' ? 'お問い合わせはこちら' : 'Contact Us'}
                className="rounded-full bg-paper text-darkNavy px-8 py-3 hover:opacity-80 duration-300 font-roboto w-fit"
              />
            </Link>
          </div>
        </div>
      </div>

      <BreadCrumbs
        language={language}
        crumbs={[
          {
            labelJa: '事業内容',
            labelEn: 'Services',
            href: '/services',
          },
        ]}
      />
    </>
  )
}
