import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetail from './pages/ProjectDetail';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminProfile from './pages/admin/AdminProfile';
import AdminMessages from './pages/admin/AdminMessages';

function PublicLayout({ children }) {
  const { pathname, hash } = useLocation();
  // smooth scroll for links like /#contact
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => { const el = document.getElementById(hash.slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 120);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return (
    <>
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{children}</motion.main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/projects" element={<PublicLayout><ProjectsPage /></PublicLayout>} />
      <Route path="/projects/:slug" element={<PublicLayout><ProjectDetail /></PublicLayout>} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="messages" element={<AdminMessages />} />
      </Route>
      <Route path="*" element={<PublicLayout><div className="section page-top wrap center"><h1 className="h2">404</h1><p className="muted">This page could not be found.</p></div></PublicLayout>} />
    </Routes>
  );
}