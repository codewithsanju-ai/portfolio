import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../components/Icon';
import { api } from '../../api';

const when = (d) => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export default function AdminMessages() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState('');
  const load = () => api('/admin/messages', { admin: true }).then(setItems).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);
  const status = async (m, s) => { try { await api('/admin/messages/' + m._id, { method: 'PATCH', body: { status: s }, admin: true }); load(); } catch (x) { setErr(x.message); } };
  const del = async (m) => { if (window.confirm('Ye message delete karna hai?')) { try { await api('/admin/messages/' + m._id, { method: 'DELETE', admin: true }); load(); } catch (x) { setErr(x.message); } } };
  const wa = (p) => { const d = String(p || '').replace(/\D/g, ''); return d ? 'https://wa.me/' + (d.length === 10 ? '91' + d : d) : ''; };
  return (
    <>
      <h1 className="ah1">Messages</h1>
      {err && <div className="form-err">{err}</div>}
      {items.length === 0 && <div className="acard muted">Abhi koi message nahi aaya.</div>}
      {items.map((m, i) => (
        <motion.div key={m._id} className={'acard msg' + (m.status === 'new' ? ' unread' : '')} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.04 }}>
          <div className="msg-top" onClick={() => setOpen(open === m._id ? null : m._id)}>
            <div><b>{m.name}</b> <span className="muted small">· {m.email}{m.phone ? ' · ' + m.phone : ''}</span><div className="small muted">{m.subject} · {when(m.createdAt)}</div></div>
            <span className={'st st-' + m.status}>{m.status}</span>
          </div>
          <p className={'msg-body' + (open === m._id ? ' open' : '')}>{m.message}</p>
          <div className="btn-row">
            <button className="abtn" onClick={() => setOpen(open === m._id ? null : m._id)}><Icon name="eye" size={14} /> {open === m._id ? 'Hide' : 'Read'}</button>
            <a className="abtn" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || 'Your message')}`} onClick={() => m.status === 'new' && status(m, 'replied')}><Icon name="mail" size={14} /> Reply</a>
            {wa(m.phone) && <a className="abtn" href={wa(m.phone)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={14} /> WhatsApp</a>}
            {m.status !== 'closed' && <button className="abtn" onClick={() => status(m, 'closed')}><Icon name="check" size={14} /> Close</button>}
            {m.status !== 'new' && <button className="abtn" onClick={() => status(m, 'new')}>Mark new</button>}
            <button className="abtn danger" onClick={() => del(m)}><Icon name="trash" size={14} /></button>
          </div>
        </motion.div>
      ))}
    </>
  );
}
