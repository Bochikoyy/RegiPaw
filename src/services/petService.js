export const FEE_SCHEDULE = {
  'New registration': 150.0,
  Renewal: 100.0,
};

async function request(path, options) {
  const response = await fetch(path, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(body.error || 'The request could not be completed.');
    err.status = response.status;
    err.code = body.code;
    err.petId = body.petId;
    throw err;
  }
  return body;
}

export function getOwners(query = '') {
  const qs = query ? `?q=${encodeURIComponent(query)}` : '';
  return request(`/api/owners${qs}`);
}

export function getOwnerDetail(ownerId) {
  return request(`/api/owners/${encodeURIComponent(ownerId)}`);
}

export function getRecords({ q = '', ownerId = '', status = '' } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (ownerId) params.set('ownerId', ownerId);
  if (status) params.set('status', status);
  const qs = params.toString();
  return request(`/api/records${qs ? `?${qs}` : ''}`);
}

export function getRecord(petId) {
  return request(`/api/records/${encodeURIComponent(petId)}`);
}

export function saveRegistration(payload) {
  return request('/api/registrations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function updateRecord(petId, payload) {
  return request(`/api/records/${encodeURIComponent(petId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function deleteRecord(petId) {
  return request(`/api/records/${encodeURIComponent(petId)}`, {
    method: 'DELETE',
  });
}

export function retryQrGeneration(petId) {
  return request(`/api/pets/${encodeURIComponent(petId)}/qr/retry`, {
    method: 'POST',
  });
}

export function lookupQrCode(code) {
  return request(`/api/qr/lookup?code=${encodeURIComponent(code)}`);
}

export function formatCurrency(amount) {
  const num = Number(amount || 0);
  return `₱${num.toFixed(2)}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '—';
  const match = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}
