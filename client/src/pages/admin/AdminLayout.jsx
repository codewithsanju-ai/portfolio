import { NavLink, Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../components/Icon';
import { useAdmin } from '../../AdminContext';

const NAV = [['/admin', 'Dashboard', 'chart', true], ['/admin/projects', 'Projects', 'folder'], ['/admin/profile', 'Profile & Photo', 'user'], ['/admin/messages', 'Messages', 'inbox']];

export default function AdminLayout() {
  const { admin, loading, logout } = useAdmin();
  const nav = useNavigate();
  const { pathname } = useLocation();
  if (loading) return <div className="admin-loading">Loading...</div>;
  if (!admin) return <Navigate to="/admin/login" replace />;
  return (
    <div className="admin">
      <aside className="side">
        <div className="logo"><span className="dot" />Admin Panel</div>
        <nav>
          {NAV.map(([to, t, ic, end]) => <NavLink key={to} to={to} end={end} className={({ isActive }) => 'side-link' + (isActive ? ' on' : '')}><Icon name={ic} size={18} /> {t}</NavLink>)}
        </nav>
        <div className="side-bottom">
          <NavLink to="/" className="side-link"><Icon name="home" size={18} /> View website</NavLink>
          <button className="side-link" onClick={() => { logout(); nav('/admin/login'); }}><Icon name="logout" size={18} /> Log out</button>
        </div>
      </aside>
      <main className="admin-main">
        <div className="admin-top">Namaste, <b>{admin.name}</b></div>
        <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
