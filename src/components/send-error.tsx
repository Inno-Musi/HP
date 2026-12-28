import type { ToastState } from '@/lib/form-action'

type Props = {
  toast?: ToastState
}

// 送信そのものに失敗した時の表示。送信ボタンの直前に置く（押した人の目に入る位置）。
export const SendError = ({ toast }: Props) => {
  if (toast?.status !== 'error') return null

  return (
    <p
      role="alert"
      className="rounded-md border border-error bg-white px-4 py-3 text-error font-semibold text-sm leading-6 text-start"
    >
      {toast.message}
    </p>
  )
}
