import { createContext, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken, getSavedAdmin, saveAdmin } from './api';

const Ctx = createContext(null);
export const useAdmin = () => useContext(Ctx);

export function AdminProvider({ children }) {
  // saved admin se turant login dikhta hai, reload par flash nahi hota
  const [admin, setAdmin] = useState(() => (getToken() ? getSavedAdmin() : null));
  const [loading, setLoading] = useState(!!getToken());

  useEffect(() => {
    if (!getToken()) { setLoading(false); return; }
    api('/auth/me', { admin: true })
      .then((d) => { setAdmin(d.admin); saveAdmin(d.admin); })
      .catch((e) => {
        // token tabhi hatao jab server saaf bole ki token galat hai
        if (e.status === 401) { setToken(null); saveAdmin(null); setAdmin(null); }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const d = await api('/auth/login', { method: 'POST', body: { email, password } });
    setToken(d.token); saveAdmin(d.admin); setAdmin(d.admin);
  };
  const logout = () => { setToken(null); saveAdmin(null); setAdmin(null); };

  return <Ctx.Provider value={{ admin, loading, login, logout }}>{children}</Ctx.Provider>;
}
