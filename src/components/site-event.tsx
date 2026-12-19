'use client'

import Link from 'next/link'
import { type ReactNode, useEffect, useRef } from 'react'

type Placement = 'home' | 'about' | 'insight' | 'works' | 'detail'

// Queue early events as gtag commands even before Next's afterInteractive
// script has loaded. Do not include form values, URL parameters or free text.
function track(event: string, params: Record<string, string>) {
  const target = window as Window & { dataLayer?: unknown[] }
  const queue = (target.dataLayer ??= [])
  function gtag(..._args: unknown[]) {
    queue.push(arguments)
  }
  gtag('event', event, params)
}

type Props = {
  href: string
  className: string
  children: ReactNode
  placement: Placement
  slug: string
}

export function CaseLink({ href, className, children, placement, slug }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const contact = placement === 'detail'
  useEffect(() => {
    const el = ref.current
    if (!el || contact || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5)) {
        observer.disconnect()
        track('case_link_view', { placement, case_slug: slug })
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [contact, placement, slug])

  const measure = () => track(contact ? 'case_contact_click' : 'case_link_click', {
    placement,
    case_slug: slug,
  })

  return (
    <Link href={href} ref={ref} className={className} onClick={measure}
      onAuxClick={(event) => { if (event.button === 1) measure() }}>
      {children}
    </Link>
  )
}

export function ContactReceipt({ language }: { language: 'ja' | 'en' }) {
  useEffect(() => {
    const match = document.cookie.match(/(?:^|; *)musico_sent=(service|partner|trade|other)(?:;|$)/)
    if (!match) return
    document.cookie = `musico_sent=; Max-Age=0; Path=/${language}/contact/completed; SameSite=Lax`
    track('contact_success', { inquiry_category: match[1], language })
  }, [language])
  return null
}
