import { apiGet, apiPost, apiPatch } from './api';

// ---- auth ----
export async function login(email, password) {
  const data = await apiPost('/auth/login', { email, password });
  return data;
}

export async function register(payload) {
  return apiPost('/auth/register', payload);
}

export async function logout() {
  return apiPost('/auth/logout', {});
}

export async function me() {
  return apiGet('/auth/me');
}

// ---- properties ----
// Accepts optional query params (search, city, type, minPrice, maxPrice,
// minFunding, status, sort, page, limit) per the backend marketplace endpoint.
export async function listProperties(params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''),
  ).toString();
  return apiGet(`/properties${query ? `?${query}` : ''}`);
}

export async function getProperty(id) {
  return apiGet(`/properties/${id}`);
}

export async function getBrokerProperties() {
  return apiGet('/broker/properties');
}

// Broker creates a draft property. All money is integer paise.
export async function createProperty(payload) {
  return apiPost('/properties', payload);
}

export async function getBrokerSummary() {
  return apiGet('/broker/summary');
}

// ---- admin ----
export async function getAdminStats() {
  return apiGet('/admin/stats');
}

export async function getAdminUsers() {
  return apiGet('/admin/users');
}

export async function updateUser(id, patch) {
  return apiPatch(`/admin/users/${id}`, patch);
}

export async function getPropertyInvestors(id) {
  return apiGet(`/properties/${id}/investors`);
}

export async function updateProperty(id, patch) {
  return apiPatch(`/properties/${id}`, patch);
}

// ---- investments / wallet ----
export async function getWallet() {
  return apiGet('/wallet');
}

export async function topup(amount, paymentId) {
  return apiPost('/wallet/topup', { amount, paymentId });
}

export async function getTransactions() {
  return apiGet('/transactions');
}

export async function getPortfolio() {
  return apiGet('/portfolio/summary');
}

export async function getInvestments() {
  return apiGet('/investments/me');
}

// Buy units. Sends an Idempotency-Key so a replayed request cannot double-purchase.
export async function invest(propertyId, units, idempotencyKey) {
  const headers = idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : undefined;
  return apiPost('/investments', { propertyId, units }, headers);
}

export async function getInvestStatus(id, status) {
  return apiPost(`/properties/${id}/status`, { status });
}

export async function submitProperty(id) {
  return apiPost(`/properties/${id}/submit`, {});
}

export async function approveProperty(id) {
  return apiPost(`/properties/${id}/approve`, {});
}

export async function rejectProperty(id, reason) {
  return apiPost(`/properties/${id}/reject`, { reason });
}
