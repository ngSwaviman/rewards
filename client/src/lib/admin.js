// Admin panel helpers. The code is checked by the server, never stored in this site.
import { apiBase } from './api.js';

const KEY = 'mb_admin_code';

export function getAdminCode() {
  try {
    return sessionStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminCode(code) {
  try {
    sessionStorage.setItem(KEY, code);
  } catch {
    /* private mode — the code will be asked again after a reload */
  }
}

export function clearAdminCode() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export async function fetchClaims(code, query = '') {
  if (!apiBase) {
    throw new Error('The rewards server is not set up yet, so claims cannot be listed.');
  }
  const params = new URLSearchParams({ limit: '500' });
  if (query.trim()) params.set('q', query.trim());

  let response;
  try {
    response = await fetch(`${apiBase}/api/admin/claims?${params.toString()}`, {
      headers: { 'x-admin-code': code },
    });
  } catch {
    throw new Error('Could not reach the rewards server. Check your internet connection.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.error || 'Could not load claims');
    error.status = response.status;
    throw error;
  }
  return data;
}
