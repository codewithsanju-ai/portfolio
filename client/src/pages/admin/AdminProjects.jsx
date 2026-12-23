import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../../components/Icon';
import { api, imgUrl } from '../../api';
import { CATEGORIES } from '../../components/categories';
import { Upload, csv } from './shared';

const BLANK = { title: '', category: 'Excel', summary: '', description: '', image: '', gallery: [], tags: '', metric: '', metricLabel: '', githubUrl: '', liveUrl: '', fileUrl: '', featured: false, published: true, order: 0 };

export default function AdminProjects() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null); // null | project
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () => api('/admin/projects', { admin: true }).then(setItems).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditId(null); setForm({ ...BLANK }); setErr(''); };
  const openEdit = (p) => { setEditId(p._id); setForm({ ...BLANK, ...p, tags: (p.tags || []).join(', '), gallery: p.gallery || [] }); setErr(''); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    const body = { ...form, tags: csv(form.tags), order: Number(form.order) || 0 };
    try {
      if (editId) await api('/admin/projects/' + editId, { method: 'PUT', body, admin: true });
      else await api('/admin/projects', { method: 'POST', body, admin: true });
      setForm(null); await load();
    } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  const del = async (p) => {
    if (!window.confirm(`"${p.title}" delete karna hai?`)) return;
    try { await api('/admin/projects/' + p._id, { method: 'DELETE', admin: true }); load(); } catch (x) { setErr(x.message); }
  };
  const toggle = async (p, k) => {
    try { await api('/admin/projects/' + p._id, { method: 'PUT', body: { [k]: !p[k] }, admin: true }); load(); } catch (x) { setErr(x.message); }
  };

  return (
    <>
      <div className="ahead"><h1 className="ah1">Projects</h1><button className="btn primary sm" onClick={openNew}><Icon name="plus" size={16} /> Add project</button></div>
      {err && !form && <div className="form-err">{err}</div>}
      <div className="acard table-wrap">
        <table className="atable">
          <thead><tr><th></th><th>Title</th><th>Category</th><th>Featured</th><th>Visible</th><th></th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id}>
                <td>{p.image ? <img className="thumb" src={imgUrl(p.image)} alt="" /> : <span className="thumb empty"><Icon name="image" size={16} /></span>}</td>
                <td><b>{p.title}</b><small className="block muted">{p.summary?.slice(0, 70)}</small></td>
                <td>{p.category}</td>
                <td><button className={'tog' + (p.featured ? ' on' : '')} onClick={() => toggle(p, 'featured')} aria-label="Featured"><i /></button></td>
                <td><button className={'tog' + (p.published ? ' on' : '')} onClick={() => toggle(p, 'published')} aria-label="Published"><i /></button></td>
                <td className="nowrap"><button className="abtn" onClick={() => openEdit(p)}><Icon name="edit" size={14} /> Edit</button> <button className="abtn danger" onClick={() => del(p)}><Icon name="trash" size={14} /></button></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan="6" className="center muted">Koi project nahi. &quot;Add project&quot; dabao.</td></tr>}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {form && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.form className="modal-card" onSubmit={save} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
              <div className="ahead"><h2>{editId ? 'Edit project' : 'New project'}</h2><button type="button" className="abtn" onClick={() => setForm(null)}><Icon name="x" size={16} /></button></div>
              <div className="afields">
                <label className="afield wide"><span>Title *</span><input value={form.title} onChange={set('title')} required /></label>
                <label className="afield"><span>Category</span><select value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
                <label className="afield"><span>Order (chhota number pehle)</span><input type="number" value={form.order} onChange={set('order')} /></label>
                <label className="afield wide"><span>Short summary</span><input value={form.summary} onChange={set('summary')} placeholder="Ek line me project kya karta hai" /></label>
                <label className="afield wide"><span>Full description (har paragraph nayi line me)</span><textarea rows="5" value={form.description} onChange={set('description')} /></label>
                <label className="afield wide"><span>Tools / tags (comma se alag)</span><input value={form.tags} onChange={set('tags')} placeholder="Excel, Pivot Tables, Power Query" /></label>
                <label className="afield"><span>Highlight number (jaise 32% ya 3x)</span><input value={form.metric} onChange={set('metric')} /></label>
                <label className="afield"><span>Highlight ka label</span><input value={form.metricLabel} onChange={set('metricLabel')} placeholder="sales growth" /></label>
                <label className="afield"><span>GitHub link</span><input value={form.githubUrl} onChange={set('githubUrl')} placeholder="https://github.com/..." /></label>
                <label className="afield"><span>Live / dashboard link</span><input value={form.liveUrl} onChange={set('liveUrl')} /></label>
                <div className="afield wide"><span>Cover image</span><Upload value={form.image} onChange={(v) => setForm({ ...form, image: v })} label="Upload screenshot" /></div>
                <div className="afield wide"><span>Excel / Python file (download ke liye)</span>
                  <Upload kind="file" accept=".xlsx,.xlsm,.xls,.csv,.pdf,.py,.ipynb,.zip,.pbix,.twbx" value={form.fileUrl} onChange={(v) => setForm({ ...form, fileUrl: v })} label="Upload file" /></div>
                <div className="afield wide"><span>Extra screenshots</span>
                  <div className="gal">{form.gallery.map((g) => <div key={g} className="gal-i"><img src={imgUrl(g)} alt="" /><button type="button" onClick={() => setForm({ ...form, gallery: form.gallery.filter((x) => x !== g) })}><Icon name="x" size={12} /></button></div>)}</div>
                  <Upload value="" onChange={(v) => v && setForm({ ...form, gallery: [...form.gallery, v] })} label="Add screenshot" /></div>
                <label className="check"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Featured (landing par bada spotlight)</label>
                <label className="check"><input type="checkbox" checked={form.published} onChange={set('published')} /> Website par dikhao</label>
              </div>
              {err && <div className="form-err">{err}</div>}
              <div className="btn-row"><button className="btn primary" disabled={busy}>{busy ? 'Saving...' : 'Save project'}</button><button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button></div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
