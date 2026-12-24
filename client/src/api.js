const BASE = import.meta.env.VITE_API_URL || '/api';
const SERVER = import.meta.env.VITE_SERVER_URL || '';

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
export const getToken = () => ls.get('adminToken');
export const setToken = (t) => (t ? ls.set('adminToken', t) : ls.del('adminToken'));
export const getSavedAdmin = () => { try { return JSON.parse(ls.get('adminUser') || 'null'); } catch { return null; } };
export const saveAdmin = (u) => (u ? ls.set('adminUser', JSON.stringify(u)) : ls.del('adminUser'));

async function parse(res) {
  let data = null;
  try { data = await res.json(); } catch { /* not json */ }
  if (!res.ok) {
    const err = new Error((data && data.message) || 'Something went wrong (' + res.status + ')');
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function api(path, { method = 'GET', body, admin = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (admin && getToken()) headers.Authorization = 'Bearer ' + getToken();
  const res = await fetch(BASE + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  return parse(res);
}

export async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(BASE + '/admin/upload', { method: 'POST', headers: { Authorization: 'Bearer ' + getToken() }, body: fd });
  return parse(res);
}

export const imgUrl = (u) => (!u ? '' : /^https?:/i.test(u) ? u : SERVER + u);
export const fileName = (u) => (u ? decodeURIComponent(String(u).split('/').pop()) : '');