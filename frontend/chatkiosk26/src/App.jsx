import { useEffect, useState } from 'react'
import { CartProvider } from './contexts/CartContext.jsx'
import { CustomerLayout } from './layouts/CustomerLayout.jsx'
import { CustomerOrderPage } from './pages/customer/CustomerOrderPage.jsx'
import { AdminMenusPage } from './pages/admin/AdminMenusPage.jsx'
import { AdminStatisticsPage } from './pages/admin/AdminStatisticsPage.jsx'

function normalizePath(pathname) {
  if (pathname === '/admin') return '/admin/menus'
  if (pathname === '/admin/menus' || pathname === '/admin/statistics') {
    return pathname
  }
  return '/'
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname),
  )

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(path) {
    const next = normalizePath(path)
    if (next !== window.location.pathname) {
      window.history.pushState({}, '', next)
    }
    setCurrentPath(next)
  }

  let page = <CustomerOrderPage />
  if (currentPath === '/admin/menus') {
    page = <AdminMenusPage />
  } else if (currentPath === '/admin/statistics') {
    page = <AdminStatisticsPage />
  }

  return (
    <CartProvider>
      <CustomerLayout currentPath={currentPath} onNavigate={navigate}>
        {page}
      </CustomerLayout>
    </CartProvider>
  )
}

export default App
