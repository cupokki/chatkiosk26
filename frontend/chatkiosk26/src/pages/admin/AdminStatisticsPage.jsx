import { useEffect, useState } from 'react'
import { fetchSalesStatistics } from '../../api/kiosk-api.js'
import { formatPrice } from '../../utils/format.js'

export function AdminStatisticsPage() {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    categoryId: '',
    minPrice: '',
    maxPrice: '',
  })
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadStats(nextFilters = filters) {
    setLoading(true)
    setError('')
    try {
      const data = await fetchSalesStatistics(nextFilters)
      setStats(data)
    } catch (err) {
      setError(err.message || '판매 통계 조회에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    fetchSalesStatistics(filters)
      .then((data) => {
        if (!active) return
        setStats(data)
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || '판매 통계 조회에 실패했습니다.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    loadStats(filters)
  }

  const topMenus = Array.isArray(stats?.topMenus) ? stats.topMenus : []
  const maxQty = topMenus.reduce((max, item) => Math.max(max, Number(item.quantity || 0)), 1)

  return (
    <div className="admin-stack">
      <section className="panel">
        <h2>판매 통계 조회</h2>
        <form className="filter-row" onSubmit={handleSubmit}>
          <input
            type="date"
            aria-label="시작일"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
          <input
            type="date"
            aria-label="종료일"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
          <input
            type="number"
            placeholder="카테고리 ID"
            value={filters.categoryId}
            onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
          />
          <input
            type="number"
            placeholder="최소 가격"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
          <input
            type="number"
            placeholder="최대 가격"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            조회
          </button>
        </form>

        {loading && <p className="status-text">통계를 불러오는 중입니다...</p>}
        {error && <p className="error-text">오류: {error}</p>}

        <div className="summary-grid">
          <div className="summary-card">
            <span>총 매출 (COMPLETED)</span>
            <strong>{formatPrice(stats?.totalSales ?? 0)}</strong>
          </div>
          <div className="summary-card">
            <span>총 판매 수량</span>
            <strong>{Number(stats?.totalQuantity ?? 0).toLocaleString('ko-KR')}개</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>인기 메뉴 Top 5</h2>
        {topMenus.length === 0 ? (
          <p className="status-text">집계된 인기 메뉴가 없습니다.</p>
        ) : (
          <ul className="top-menu-list">
            {topMenus.slice(0, 5).map((item, idx) => {
              const qty = Number(item.quantity || 0)
              const widthPercent = Math.round((qty / maxQty) * 100)
              return (
                <li key={item.menuId || idx} className="top-menu-item">
                  <div className="top-menu-row">
                    <span>
                      {idx + 1}. {item.menuName}
                    </span>
                    <span>
                      {qty}개 ({formatPrice(item.salesAmount ?? 0)})
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${widthPercent}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
