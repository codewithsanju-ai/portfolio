import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const Ctx = createContext({ profile: {}, loaded: false, reload: () => {} });
export const useProfile = () => useContext(Ctx);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({});
  const [loaded, setLoaded] = useState(false);
  const reload = () => api('/profile').then(setProfile).catch(() => {}).finally(() => setLoaded(true));
  useEffect(() => { reload(); }, []);
  return <Ctx.Provider value={{ profile, loaded, reload }}>{children}</Ctx.Provider>;
}
