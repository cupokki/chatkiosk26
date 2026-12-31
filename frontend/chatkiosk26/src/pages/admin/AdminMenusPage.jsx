import { useEffect, useState } from 'react'
import {
  createAdminMenu,
  deleteAdminMenu,
  fetchAdminMenus,
  updateAdminMenu,
} from '../../api/kiosk-api.js'
import { formatPrice } from '../../utils/format.js'

const INITIAL_FORM = {
  id: null,
  name: '',
  price: '',
  description: '',
  categoryId: '',
  tags: '',
  available: true,
}

export function AdminMenusPage() {
  const [filters, setFilters] = useState({
    keyword: '',
    categoryId: '',
    available: '',
    minPrice: '',
    maxPrice: '',
    page: 0,
    size: 10,
  })
  const [menus, setMenus] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(INITIAL_FORM)
  const [saving, setSaving] = useState(false)
  const [actionMessage, setActionMessage] = useState('')

  async function loadMenus(nextFilters = filters) {
    setLoading(true)
    setError('')
    try {
      const data = await fetchAdminMenus(nextFilters)
      if (Array.isArray(data)) {
        setMenus(data)
        setTotalPages(1)
      } else {
        setMenus(data?.content || [])
        setTotalPages(Math.max(1, Number(data?.totalPages || 1)))
      }
    } catch (err) {
      setError(err.message || '관리자 메뉴 조회에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    fetchAdminMenus(filters)
      .then((data) => {
        if (!active) return
        if (Array.isArray(data)) {
          setMenus(data)
          setTotalPages(1)
        } else {
          setMenus(data?.content || [])
          setTotalPages(Math.max(1, Number(data?.totalPages || 1)))
        }
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || '관리자 메뉴 조회에 실패했습니다.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.page])

  function handleSearch(event) {
    event.preventDefault()
    const next = { ...filters, page: 0 }
    setFilters(next)
    loadMenus(next)
  }

  function handleEditSelect(menu) {
    setForm({
      id: menu.id,
      name: menu.name || '',
      price: menu.price ?? '',
      description: menu.description || '',
      categoryId: menu.categoryId ?? '',
      tags: Array.isArray(menu.tags) ? menu.tags.join(', ') : '',
      available: menu.available !== false,
    })
    setActionMessage('')
  }

  async function handleSaveMenu(event) {
    event.preventDefault()
    if (!form.name.trim() || saving) return

    setSaving(true)
    setActionMessage('')
    setError('')

    const payload = {
      name: form.name.trim(),
      price: Number(form.price || 0),
      description: form.description.trim(),
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      available: Boolean(form.available),
    }

    try {
      if (form.id !== null) {
        await updateAdminMenu(form.id, payload)
        setActionMessage('메뉴가 수정되었습니다.')
      } else {
        await createAdminMenu(payload)
        setActionMessage('새 메뉴가 등록되었습니다.')
      }
      setForm(INITIAL_FORM)
      await loadMenus(filters)
    } catch (err) {
      setError(err.message || '메뉴 저장에 실패했습니다.')
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleAvailable(menu) {
    setError('')
    setActionMessage('')
    try {
      await updateAdminMenu(menu.id, { available: !(menu.available !== false) })
      setActionMessage(`"${menu.name}" 판매 상태가 변경되었습니다.`)
      await loadMenus(filters)
    } catch (err) {
      setError(err.message || '판매 상태 변경에 실패했습니다.')
    }
  }

  async function handleDelete(menu) {
    setError('')
    setActionMessage('')
    try {
      await deleteAdminMenu(menu.id)
      setActionMessage(`"${menu.name}" 메뉴가 삭제되었습니다.`)
      await loadMenus(filters)
    } catch (err) {
      setError(err.message || '메뉴 삭제에 실패했습니다.')
    }
  }

  return (
    <div className="admin-stack">
      <section className="panel">
        <h2>{form.id !== null ? `메뉴 수정 (#${form.id})` : '메뉴 등록'}</h2>
        <form className="form-grid" onSubmit={handleSaveMenu}>
          <label>
            메뉴명 *
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            가격 (원) *
            <input
              type="number"
              min="0"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </label>
          <label>
            카테고리 ID
            <input
              type="number"
              min="1"
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            />
          </label>
          <label>
            태그 (쉼표 구분)
            <input
              type="text"
              placeholder="인기, 매운맛"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
          </label>
          <label className="span-2">
            설명
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => setForm({ ...form, available: e.target.checked })}
            />
            판매 가능
          </label>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? '저장 중...' : form.id !== null ? '수정 저장' : '메뉴 등록'}
            </button>
            {form.id !== null && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setForm(INITIAL_FORM)}
              >
                취소
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>동적 메뉴 검색</h2>
        <form className="filter-row" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="키워드"
            value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
          />
          <input
            type="number"
            placeholder="카테고리 ID"
            value={filters.categoryId}
            onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
          />
          <select
            value={filters.available}
            onChange={(e) => setFilters({ ...filters, available: e.target.value })}
          >
            <option value="">판매 여부(전체)</option>
            <option value="true">판매 중</option>
            <option value="false">품절</option>
          </select>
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
            검색
          </button>
        </form>

        {actionMessage && <p className="success-text">{actionMessage}</p>}
        {error && <p className="error-text">오류: {error}</p>}
        {loading && <p className="status-text">불러오는 중...</p>}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>메뉴명</th>
                <th>카테고리</th>
                <th>가격</th>
                <th>판매 상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              {menus.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-cell">
                    조회된 메뉴가 없습니다.
                  </td>
                </tr>
              ) : (
                menus.map((menu) => (
                  <tr key={menu.id}>
                    <td>{menu.id}</td>
                    <td>{menu.name}</td>
                    <td>{menu.categoryName || menu.categoryId || '-'}</td>
                    <td>{formatPrice(menu.price)}</td>
                    <td>{menu.available !== false ? '판매 중' : '품절'}</td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => handleEditSelect(menu)}
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => handleToggleAvailable(menu)}
                      >
                        상태 변경
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => handleDelete(menu)}
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-row">
          <button
            type="button"
            className="btn-secondary"
            disabled={filters.page <= 0 || loading}
            onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
          >
            이전
          </button>
          <span>
            {filters.page + 1} / {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            disabled={filters.page + 1 >= totalPages || loading}
            onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
          >
            다음
          </button>
        </div>
      </section>
    </div>
  )
}
