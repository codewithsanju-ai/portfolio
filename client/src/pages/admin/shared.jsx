import { useRef, useState } from 'react';
import Icon from '../../components/Icon';
import { uploadFile, imgUrl, fileName } from '../../api';

export function Upload({ value, onChange, accept = 'image/*', kind = 'image', label = 'Upload' }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true); setErr('');
    try { const r = await uploadFile(file); onChange(r.url); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="upl">
      {kind === 'image' && (value ? <img src={imgUrl(value)} alt="" className="upl-prev" /> : <div className="upl-prev empty"><Icon name="image" size={26} /></div>)}
      <div className="upl-side">
        {kind === 'file' && value && <div className="muted small">{fileName(value)}</div>}
        <input ref={ref} type="file" accept={accept} hidden onChange={pick} />
        <button type="button" className="abtn" onClick={() => ref.current.click()} disabled={busy}><Icon name="upload" size={15} /> {busy ? 'Uploading...' : value ? 'Change' : label}</button>
        {value && <button type="button" className="abtn danger" onClick={() => onChange('')}><Icon name="trash" size={15} /> Remove</button>}
        {err && <div className="form-err">{err}</div>}
      </div>
    </div>
  );
}

export const csv = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
