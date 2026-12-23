import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../components/Icon';
import { useAdmin } from '../../AdminContext';

export default function AdminLogin() {
  const { admin, login } = useAdmin();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  if (admin) return <Navigate to="/admin" replace />;
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { await login(email, password); nav('/admin', { replace: true }); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="login-page">
      <span className="orb o1" /><span className="orb o2" />
      <motion.form className="login-card" onSubmit={submit} initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
        <div className="login-ic"><Icon name="user" size={28} /></div>
        <h1>Admin login</h1>
        <p className="muted small">Sirf portfolio owner ke liye</p>
        <label className="afield"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label>
        <label className="afield"><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
        {err && <div className="form-err">{err}</div>}
        <button className="btn primary full" disabled={busy}>{busy ? 'Logging in...' : 'Login'}</button>
        <Link to="/" className="muted small center-link">← Back to website</Link>
      </motion.form>
    </div>
  );
}
