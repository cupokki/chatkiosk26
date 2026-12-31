import { useState } from 'react'
import { requestAiCartActions } from '../../api/kiosk-api.js'

export function AiCartChatPanel({ menus, cartItems, onApplyActions }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: '원하시는 메뉴를 말씀해주세요. 예: "김치찌개 하나 담고, 콜라는 빼줘"',
    },
  ])
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || sending) return

    const userMessage = { role: 'user', text: trimmed }
    const nextHistory = [...messages, userMessage]
    setMessages(nextHistory)
    setInput('')
    setSending(true)

    try {
      const response = await requestAiCartActions({
        message: trimmed,
        history: nextHistory,
        cartItems,
      })

      const actions = Array.isArray(response?.actions) ? response.actions : []
      if (actions.length === 0) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: response?.reply || '요청을 장바구니 작업으로 이해하지 못했습니다. 다시 입력해 주세요.',
          },
        ])
        return
      }

      const { applied, unmatched } = onApplyActions(actions, menus)
      const summaryParts = []
      if (applied.length > 0) summaryParts.push(`적용됨: ${applied.join(', ')}`)
      if (unmatched.length > 0) summaryParts.push(`처리 불가: ${unmatched.join(', ')}`)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: summaryParts.join(' / ') || '장바구니를 확인해 주세요.',
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'error',
          text: `AI 요청 실패 (${err.message}). 장바구니는 변경되지 않았습니다. 다시 입력하거나 메뉴 목록에서 직접 담아주세요.`,
        },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="panel">
      <h2>대화형 주문 (AI)</h2>
      <div className="chat-log" aria-live="polite">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-msg chat-${msg.role}`}>
            <strong>
              {msg.role === 'user' ? '고객' : msg.role === 'error' ? '오류' : '안내'}:
            </strong>{' '}
            <span>{msg.text}</span>
          </div>
        ))}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="예: 아메리카노 2잔 담아줘"
          disabled={sending}
        />
        <button type="submit" className="btn-primary" disabled={sending || !input.trim()}>
          {sending ? '처리 중...' : '전송'}
        </button>
      </form>
    </section>
  )
}
