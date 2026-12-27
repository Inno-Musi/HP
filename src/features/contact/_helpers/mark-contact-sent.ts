import { cookies } from 'next/headers'

const categories = new Map([
  ['協業・提携について', 'partner'],
  ['事業やサービスのご相談', 'service'],
  ['新規取引のお申込', 'trade'],
  ['その他', 'other'],
])

// A single-use signal for the completion page. The form accepts free text
// server-side, so map only known labels and never pass the submitted value.
export async function markContactSent(language: 'ja' | 'en', inquiryType: string) {
  if (!process.env.GA_ID && !process.env.GTM_ID) return
  const jar = await cookies()
  jar.set('musico_sent', categories.get(inquiryType) ?? 'other', {
    // The form navigates client-side, and Chrome keeps matching document.cookie
    // against the URL the document was loaded from. A cookie scoped to the
    // completion page is therefore unreadable there.
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60,
  })
}
