// 「お問い合わせ種別」の営業用の選択肢。日英どちらのフォームも labelJa が送信される。
export const salesInquiryType = {
  labelJa: '営業・サービスのご案内',
  labelEn: 'Sales / service proposals',
}

// 営業文によく出る語（2026年11〜12月に届いた実例から選定）。通知の目印に使うだけで、
// 受付・計測・返信の扱いは変えない。「ご提案」「ご案内」は実需の相談や採用応募にも
// 出るため入れていない。
const salesPhrases = [
  '突然のご連絡',
  '突然のお問い合わせ',
  '配信停止',
  'ご案内が不要',
  'ご不要',
  '日程調整',
  '成果報酬',
  'ご興味',
]

export const isSalesInquiry = (inquiryType: string) =>
  inquiryType === salesInquiryType.labelJa

// Google Chat 通知の先頭に付ける目印。
export const salesTag = (inquiryType: string, inquiryDetails: string) => {
  if (isSalesInquiry(inquiryType)) return '【営業】'
  if (salesPhrases.some((phrase) => inquiryDetails.includes(phrase))) {
    return '【営業の可能性】'
  }
  return ''
}
