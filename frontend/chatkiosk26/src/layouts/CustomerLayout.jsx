export function CustomerLayout({ currentPath, onNavigate, children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-title">ChatKiosk26</div>
        <nav className="nav-links" aria-label="주 메뉴">
          <button
            type="button"
            className={currentPath === '/' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('/')}
          >
            고객 주문
          </button>
          <button
            type="button"
            className={currentPath === '/admin/menus' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('/admin/menus')}
          >
            관리자 메뉴
          </button>
          <button
            type="button"
            className={currentPath === '/admin/statistics' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('/admin/statistics')}
          >
            판매 통계
          </button>
        </nav>
      </header>
      <main className="main-content">{children}</main>
    </div>
  )
}
