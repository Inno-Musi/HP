import type { WorkItem } from '@/services/works/types'
import Image from 'next/image'
import { CaseLink } from '@/components/site-event'

type Props = {
  work: WorkItem
  language: 'ja' | 'en'
  placement?: 'home' | 'works'
  href?: string
  /** 画像の表示幅。指定すると画面幅より大きい画像を読み込まずに済む。 */
  sizes?: string
}

export const WorkCard = ({ work, language, href, placement = 'works', sizes }: Props) => {
  const cmsImage = language === 'en' ? work.imageEn || work.image : work.image
  // Fallback to a repo-hosted image keyed by slug when the CMS has none.
  const imageUrl =
    cmsImage?.url ?? (work.slug ? `/works/${work.slug}.jpg` : undefined)
  const title = language === 'ja' ? work.titleJa : work.titleEn || work.titleJa
  const category =
    language === 'ja' ? work.categoryJa : work.categoryEn || work.categoryJa
  const description =
    language === 'ja'
      ? work.descriptionJa
      : work.descriptionEn || work.descriptionJa

  const card = (
    <article className="bg-paper rounded-md overflow-hidden shadow-sm border border-hairline h-full">
      <div className="relative aspect-[16/10] bg-zinc-100">
        {imageUrl ? (
          <Image src={imageUrl} alt={title} fill sizes={sizes} className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-zinc-300 text-sm">
            No Image
          </div>
        )}
      </div>
      <div className="px-5 py-5 flex flex-col gap-y-3">
        {category && (
          <p className="text-sm font-roboto tracking-widest uppercase text-zinc-400">
            {category}
          </p>
        )}
        <p className="text-lg font-bold text-darkNavy leading-snug">{title}</p>
        {description && (
          <p className="text-sm leading-relaxed text-zinc-600">{description}</p>
        )}
      </div>
    </article>
  )

  if (!href) return card

  return (
    <CaseLink slug={work.slug ?? work.id} placement={placement} href={href} className="block h-full hover:opacity-80 duration-300">
      {card}
    </CaseLink>
  )
}
