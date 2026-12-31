import { formatPrice } from '../../utils/format.js'

export function MenuListPanel({
  menus,
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddToCart,
  loading,
  error,
  onRetry,
}) {
  const filteredMenus =
    selectedCategoryId === 'ALL'
      ? menus
      : menus.filter((menu) => String(menu.categoryId) === String(selectedCategoryId))

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>메뉴 목록</h2>
        <button type="button" className="btn-secondary" onClick={onRetry} disabled={loading}>
          새로고침
        </button>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="카테고리 필터">
        <button
          type="button"
          className={selectedCategoryId === 'ALL' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => onSelectCategory('ALL')}
        >
          전체
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={String(selectedCategoryId) === String(cat.id) ? 'tab-btn active' : 'tab-btn'}
            onClick={() => onSelectCategory(String(cat.id))}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading && <p className="status-text">메뉴를 불러오는 중입니다...</p>}
      {error && <p className="error-text">메뉴 조회 오류: {error}</p>}

      {!loading && !error && filteredMenus.length === 0 && (
        <p className="status-text">표시할 메뉴가 없습니다.</p>
      )}

      <div className="menu-grid">
        {filteredMenus.map((menu) => {
          const isAvailable = menu.available !== false
          return (
            <article key={menu.id} className="menu-card">
              <div className="menu-card-top">
                <strong>{menu.name}</strong>
                <span>{formatPrice(menu.price)}</span>
              </div>
              {menu.categoryName && <div className="meta-text">{menu.categoryName}</div>}
              {menu.description && <p className="desc-text">{menu.description}</p>}
              {Array.isArray(menu.tags) && menu.tags.length > 0 && (
                <div className="tag-list">
                  {menu.tags.map((tag) => (
                    <span key={tag} className="tag-item">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="btn-primary"
                disabled={!isAvailable}
                onClick={() => onAddToCart(menu)}
              >
                {isAvailable ? '담기' : '품절'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
