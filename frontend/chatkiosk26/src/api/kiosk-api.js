import { apiRequest, buildQueryString } from './client.js'

// 고객용 API
export function fetchCustomerMenus(categoryId) {
  const query = buildQueryString({ categoryId })
  return apiRequest(`/api/menus${query}`)
}

export function requestAiCartActions(payload) {
  return apiRequest('/api/ai/cart-actions', {
    method: 'POST',
    body: payload,
  })
}

export function createOrder(payload) {
  return apiRequest('/api/orders', {
    method: 'POST',
    body: payload,
  })
}

// 관리자용 API
export function fetchAdminMenus(params) {
  const query = buildQueryString(params)
  return apiRequest(`/api/admin/menus${query}`)
}

export function createAdminMenu(payload) {
  return apiRequest('/api/admin/menus', {
    method: 'POST',
    body: payload,
  })
}

export function updateAdminMenu(menuId, payload) {
  return apiRequest(`/api/admin/menus/${menuId}`, {
    method: 'PATCH',
    body: payload,
  })
}

export function deleteAdminMenu(menuId) {
  return apiRequest(`/api/admin/menus/${menuId}`, {
    method: 'DELETE',
  })
}

export function fetchSalesStatistics(params) {
  const query = buildQueryString(params)
  return apiRequest(`/api/admin/statistics/sales${query}`)
}
