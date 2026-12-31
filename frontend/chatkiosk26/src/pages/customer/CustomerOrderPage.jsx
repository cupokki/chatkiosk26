import { useEffect, useState } from 'react'
import { fetchCustomerMenus } from '../../api/kiosk-api.js'
import { useCart } from '../../contexts/cart-context.js'
import { MenuListPanel } from '../../features/menu/MenuListPanel.jsx'
import { AiCartChatPanel } from '../../features/chat/AiCartChatPanel.jsx'
import { CartPanel } from '../../features/cart/CartPanel.jsx'

function extractCategories(menus) {
  const map = new Map()
  menus.forEach((menu) => {
    if (menu.categoryId !== undefined && menu.categoryId !== null) {
      map.set(String(menu.categoryId), {
        id: menu.categoryId,
        name: menu.categoryName || `카테고리 ${menu.categoryId}`,
      })
    }
  })
  return Array.from(map.values())
}

export function CustomerOrderPage() {
  const [menus, setMenus] = useState([])
  const [selectedCategoryId, setSelectedCategoryId] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const {
    items,
    totalAmount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyCartActions,
  } = useCart()

  async function loadMenus() {
    setLoading(true)
    setError('')
    try {
      const data = await fetchCustomerMenus()
      const list = Array.isArray(data) ? data : data?.content || []
      setMenus(list)
    } catch (err) {
      setError(err.message || '메뉴 목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    fetchCustomerMenus()
      .then((data) => {
        if (!active) return
        const list = Array.isArray(data) ? data : data?.content || []
        setMenus(list)
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || '메뉴 목록을 불러오지 못했습니다.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const categories = extractCategories(menus)

  return (
    <div className="customer-grid">
      <MenuListPanel
        menus={menus}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
        onAddToCart={(menu) => addItem(menu, 1)}
        loading={loading}
        error={error}
        onRetry={loadMenus}
      />

      <div className="side-column">
        <AiCartChatPanel
          menus={menus}
          cartItems={items}
          onApplyActions={applyCartActions}
        />
        <CartPanel
          items={items}
          totalAmount={totalAmount}
          onUpdateQty={updateQuantity}
          onRemove={removeItem}
          onClear={clearCart}
        />
      </div>
    </div>
  )
}
