// 「営業・サービスのご案内」を選んだ送信の完了画面。表示は contact/completed と同じで、
// GA4 の generate_lead（URL に contact/completed を含むと発火）に数えないために URL だけ分けている。
export { default, generateMetadata } from '../completed/page'
