import { useEffect, useState } from 'react';
import Icon from '../../components/Icon';
import { api } from '../../api';
import { useProfile } from '../../ProfileContext';
import { Upload, csv } from './shared';

function Rows({ title, rows, onChange, fields, blank }) {
  const upd = (i, k, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <div className="acard">
      <div className="acard-head"><h3>{title}</h3><button type="button" className="abtn" onClick={() => onChange([...rows, { ...blank }])}><Icon name="plus" size={14} /> Add</button></div>
      {rows.map((r, i) => (
        <div className="row-ed" key={i}>
          {fields.map(([k, ph, w, type]) => <input key={k} style={{ flex: w }} type={type || 'text'} placeholder={ph} value={r[k] ?? ''} onChange={(e) => upd(i, k, type === 'number' ? Number(e.target.value) : e.target.value)} />)}
          <button type="button" className="abtn danger" onClick={() => onChange(rows.filter((_, j) => j !== i))} aria-label="Remove"><Icon name="trash" size={14} /></button>
        </div>
      ))}
    </div>
  );
}

export default function AdminProfile() {
  const { reload } = useProfile();
  const [f, setF] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api('/admin/profile', { admin: true }).then((p) => setF({ stats: [], skills: [], timeline: [], ...p, typed: (p.typed || []).join(', ') })).catch((e) => setErr(e.message));
  }, []);
  if (!f) return err ? <div className="form-err">{err}</div> : <p className="muted">Loading...</p>;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault(); setBusy(true); setErr(''); setMsg('');
    try {
      await api('/admin/profile', { method: 'PUT', admin: true, body: { ...f, typed: csv(f.typed) } });
      await reload(); setMsg('Save ho gaya. Website par ab naya content dikhega.');
    } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  const T = (k, label, ph, wide) => <label className={'afield' + (wide ? ' wide' : '')}><span>{label}</span><input value={f[k] || ''} onChange={set(k)} placeholder={ph} /></label>;
  return (
    <form onSubmit={save}>
      <div className="ahead"><h1 className="ah1">Profile & Photo</h1><button className="btn primary sm" disabled={busy}>{busy ? 'Saving...' : 'Save changes'}</button></div>
      {msg && <div className="form-ok">{msg}</div>}{err && <div className="form-err">{err}</div>}
      <div className="acard">
        <h3>Aapki photo</h3>
        <p className="muted small">Ye photo website ke hero section me gol frame ke andar dikhegi. Seedha, saaf chehra wali photo best rehti hai.</p>
        <Upload value={f.photo} onChange={(v) => setF({ ...f, photo: v })} label="Upload photo" />
        <h3 className="mt-s">Resume (optional)</h3>
        <Upload kind="file" accept=".pdf" value={f.resume} onChange={(v) => setF({ ...f, resume: v })} label="Upload PDF" />
      </div>
      <div className="acard">
        <h3>Basic info</h3>
        <div className="afields">
          {T('name', 'Name')}{T('role', 'Role / title')}
          {T('headline', 'Hero headline', '', true)}{T('typed', 'Typing text (comma se alag)', 'Data Analyst, Python Developer', true)}
          <label className="afield wide"><span>Hero sub text</span><textarea rows="3" value={f.subHeadline || ''} onChange={set('subHeadline')} /></label>
          <label className="afield wide"><span>About me (har paragraph nayi line me)</span><textarea rows="5" value={f.about || ''} onChange={set('about')} /></label>
          {T('education', 'Education')}{T('location', 'Location')}{T('availability', 'Availability badge')}
        </div>
      </div>
      <div className="acard">
        <h3>Contact & social</h3>
        <div className="afields">
          {T('email', 'Email')}{T('phone', 'Phone (khali = hide)')}{T('whatsapp', 'WhatsApp number (khali = hide)')}
          {T('githubUsername', 'GitHub username')}{T('github', 'GitHub link')}{T('linkedin', 'LinkedIn link')}{T('instagram', 'Instagram link')}
        </div>
      </div>
      <Rows title="Stats (About section ke numbers)" rows={f.stats} onChange={(v) => setF({ ...f, stats: v })} blank={{ label: '', value: 0, suffix: '' }}
        fields={[['label', 'Label', 3], ['value', 'Number', 1, 'number'], ['suffix', '+ / %', 1]]} />
      <Rows title="Skills" rows={f.skills} onChange={(v) => setF({ ...f, skills: v })} blank={{ name: '', level: 70, group: '' }}
        fields={[['name', 'Skill', 2], ['level', 'Level %', 1, 'number'], ['group', 'Group (jaise Visualization)', 2]]} />
      <Rows title="Growth journey (timeline)" rows={f.timeline} onChange={(v) => setF({ ...f, timeline: v })} blank={{ tag: '', title: '', text: '' }}
        fields={[['tag', 'Tag (Now...)', 1], ['title', 'Title', 2], ['text', 'Description', 4]]} />
      <button className="btn primary" disabled={busy}>{busy ? 'Saving...' : 'Save changes'}</button>
    </form>
  );
}
