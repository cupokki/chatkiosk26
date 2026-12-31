import { useState } from 'react'
import { createOrder } from '../../api/kiosk-api.js'
import { formatDateTime, formatPrice } from '../../utils/format.js'

export function CartPanel({ items, totalAmount, onUpdateQty, onRemove, onClear }) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [completedOrder, setCompletedOrder] = useState(null)

  async function handleCheckout() {
    if (items.length === 0 || submitting) return
    setSubmitting(true)
    setError('')
    setCompletedOrder(null)

    try {
      const result = await createOrder({
        items,
        totalAmount,
      })
      setCompletedOrder(
        result || {
          status: 'COMPLETED',
          totalAmount,
          orderedAt: new Date().toISOString(),
        },
      )
      onClear()
    } catch (err) {
      setError(err.message || '주문에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>장바구니</h2>
        {items.length > 0 && (
          <button type="button" className="btn-secondary" onClick={onClear} disabled={submitting}>
            비우기
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="status-text">장바구니가 비어 있습니다.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.menuId} className="cart-item">
              <div className="cart-item-info">
                <strong>{item.menuName}</strong>
                <span>{formatPrice(item.unitPrice * item.quantity)}</span>
              </div>
              <div className="cart-item-controls">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onUpdateQty(item.menuId, item.quantity - 1)}
                  aria-label={`${item.menuName} 수량 감소`}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onUpdateQty(item.menuId, item.quantity + 1)}
                  aria-label={`${item.menuName} 수량 증가`}
                >
                  +
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => onRemove(item.menuId)}
                >
                  삭제
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-footer">
        <div className="total-row">
          <span>합계</span>
          <strong>{formatPrice(totalAmount)}</strong>
        </div>
        <button
          type="button"
          className="btn-primary full-width"
          disabled={items.length === 0 || submitting}
          onClick={handleCheckout}
        >
          {submitting ? '결제 처리 중...' : '주문 완료 (결제)'}
        </button>
      </div>

      {error && <p className="error-text">주문 오류: {error}</p>}

      {completedOrder && (
        <div className="success-box" role="status">
          <strong>주문이 완료되었습니다.</strong>
          <div>상태: {completedOrder.status || 'COMPLETED'}</div>
          {completedOrder.id !== undefined && <div>주문 번호: {completedOrder.id}</div>}
          <div>결제 금액: {formatPrice(completedOrder.totalAmount ?? totalAmount)}</div>
          <div>주문 시각: {formatDateTime(completedOrder.orderedAt)}</div>
        </div>
      )}
    </section>
  )
}
