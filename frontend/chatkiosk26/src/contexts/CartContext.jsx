import { useState } from 'react'
import { CartContext } from './cart-context.js'

function normalizeName(name) {
  return String(name || '').trim().toLowerCase()
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function addItem(menu, quantity = 1) {
    const qty = Math.max(1, Number(quantity) || 1)
    setItems((prev) => {
      const existing = prev.find((item) => item.menuId === menu.id)
      if (existing) {
        return prev.map((item) =>
          item.menuId === menu.id
            ? { ...item, quantity: item.quantity + qty }
            : item,
        )
      }
      return [
        ...prev,
        {
          menuId: menu.id,
          menuName: menu.name,
          unitPrice: Number(menu.price || 0),
          quantity: qty,
        },
      ]
    })
  }

  function updateQuantity(menuId, nextQuantity) {
    const qty = Number(nextQuantity)
    if (qty <= 0) {
      removeItem(menuId)
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId ? { ...item, quantity: qty } : item,
      ),
    )
  }

  function removeItem(menuId) {
    setItems((prev) => prev.filter((item) => item.menuId !== menuId))
  }

  function clearCart() {
    setItems([])
  }

  function applyCartActions(actions = [], availableMenus = []) {
    const applied = []
    const unmatched = []

    setItems((prev) => {
      let next = [...prev]

      actions.forEach((action) => {
        const type = String(action?.type || '').toUpperCase()
        const targetName = normalizeName(action?.menuName)
        const qty = Number(action?.quantity || 1)

        const matchedMenu = availableMenus.find(
          (menu) => normalizeName(menu.name) === targetName,
        )

        if (type === 'ADD') {
          if (!matchedMenu || matchedMenu.available === false) {
            unmatched.push(action?.menuName || '알 수 없는 메뉴')
            return
          }
          const existing = next.find((item) => item.menuId === matchedMenu.id)
          if (existing) {
            next = next.map((item) =>
              item.menuId === matchedMenu.id
                ? { ...item, quantity: item.quantity + Math.max(1, qty) }
                : item,
            )
          } else {
            next.push({
              menuId: matchedMenu.id,
              menuName: matchedMenu.name,
              unitPrice: Number(matchedMenu.price || 0),
              quantity: Math.max(1, qty),
            })
          }
          applied.push(`${matchedMenu.name} ${Math.max(1, qty)}개 추가`)
          return
        }

        if (type === 'REMOVE') {
          const existing = next.find(
            (item) => normalizeName(item.menuName) === targetName,
          )
          if (!existing) {
            unmatched.push(action?.menuName || '알 수 없는 메뉴')
            return
          }
          next = next.filter((item) => item.menuId !== existing.menuId)
          applied.push(`${existing.menuName} 제거`)
          return
        }

        if (type === 'UPDATE') {
          const existing = next.find(
            (item) => normalizeName(item.menuName) === targetName,
          )
          if (!existing) {
            unmatched.push(action?.menuName || '알 수 없는 메뉴')
            return
          }
          if (qty <= 0) {
            next = next.filter((item) => item.menuId !== existing.menuId)
            applied.push(`${existing.menuName} 제거`)
          } else {
            next = next.map((item) =>
              item.menuId === existing.menuId ? { ...item, quantity: qty } : item,
            )
            applied.push(`${existing.menuName} 수량 ${qty}개로 변경`)
          }
        }
      })

      return next
    })

    return { applied, unmatched }
  }

  const totalAmount = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        totalAmount,
        totalCount,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyCartActions,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
