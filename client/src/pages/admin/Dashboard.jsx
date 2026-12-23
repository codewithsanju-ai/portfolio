import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../components/Icon';
import CountUp from '../../components/CountUp';
import { api } from '../../api';
import { catOf } from '../../components/categories';

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { api('/admin/stats', { admin: true }).then(setS).catch((e) => setErr(e.message)); }, []);
  if (err) return <div className="form-err">{err}</div>;
  if (!s) return <p className="muted">Loading...</p>;
  const max = Math.max(1, ...s.byCategory.map((c) => c.value));
  const kpis = [['folder', 'Projects', s.projects, `${s.published} published`], ['star', 'Featured', s.featured, 'landing par spotlight'], ['inbox', 'Messages', s.messages, 'total mile'], ['zap', 'New messages', s.newMessages, 'reply baaki']];
  return (
    <>
      <h1 className="ah1">Dashboard</h1>
      <div className="kpis">
        {kpis.map(([ic, t, v, sub], i) => (
          <motion.div key={t} className="kpi" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <span className="kpi-ic"><Icon name={ic} size={20} /></span>
            <div><small>{t}</small><b><CountUp to={v} /></b><em>{sub}</em></div>
          </motion.div>
        ))}
      </div>
      <div className="acols">
        <div className="acard">
          <h3>Projects by category</h3>
          {s.byCategory.length === 0 && <p className="muted">Abhi koi project nahi. <Link className="link" to="/admin/projects">Pehla project add karo</Link></p>}
          {s.byCategory.map((c) => (
            <div className="hb" key={c.label}>
              <div className="hb-top"><span><Icon name={catOf(c.label).icon} size={14} /> {c.label}</span><b>{c.value}</b></div>
              <div className="bar"><motion.i style={{ background: catOf(c.label).color }} initial={{ width: 0 }} animate={{ width: (c.value / max) * 100 + '%' }} transition={{ duration: 0.9 }} /></div>
            </div>
          ))}
        </div>
        <div className="acard">
          <div className="acard-head"><h3>Recent messages</h3><Link className="link" to="/admin/messages">All →</Link></div>
          {s.recent.length === 0 && <p className="muted">Abhi koi message nahi aaya.</p>}
          {s.recent.map((m) => (
            <div className="rm" key={m._id}><div><b>{m.name}</b><small>{m.subject || m.email}</small></div><span className={'st st-' + m.status}>{m.status}</span></div>
          ))}
        </div>
      </div>
    </>
  );
}
