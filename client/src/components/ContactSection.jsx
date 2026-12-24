import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import Reveal from './Reveal';
import { api } from '../api';
import { useProfile } from '../ProfileContext';

const SUBJECTS = ['Excel / Power BI dashboard', 'Python data analysis', 'Web app (MERN)', 'Collaboration', 'Something else'];
const EMPTY = { name: '', email: '', phone: '', subject: SUBJECTS[0], message: '', website: '' };

function Field({ label, error, children }) {
  return <label className={'field' + (error ? ' bad' : '')}><span>{label}</span>{children}<AnimatePresence>{error && <motion.em initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{error}</motion.em>}</AnimatePresence></label>;
}

export default function ContactSection() {
  const { profile: p } = useProfile();
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | done
  const [serverErr, setServerErr] = useState('');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: '' }); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) er.email = 'Please enter a valid email';
    if (f.message.trim().length < 10) er.message = 'Please add a few more details (10+ characters)';
    setErr(er); setServerErr('');
    if (Object.keys(er).length) return;
    setState('sending');
    try { await api('/messages', { method: 'POST', body: f }); setState('done'); setF(EMPTY); }
    catch (x) { setServerErr(x.message); setState('idle'); }
  };

  const wa = (p.whatsapp || '').replace(/\D/g, '');
  const cards = [
    p.email && ['mail', 'Email', p.email, 'mailto:' + p.email, '#e11d2e'],
    wa && ['whatsapp', 'WhatsApp', 'Chat on WhatsApp', 'https://wa.me/' + (wa.length === 10 ? '91' + wa : wa), '#22c55e'],
    p.phone && ['phone', 'Call', p.phone, 'tel:' + p.phone.replace(/[^\d+]/g, ''), '#f59e0b'],
    p.linkedin && ['linkedin', 'LinkedIn', 'Connect with me', p.linkedin, '#3b82f6'],
    p.github && ['github', 'GitHub', '@' + (p.githubUsername || 'github'), p.github, '#a3a3a3'],
    p.instagram && ['instagram', 'Instagram', 'Follow me', p.instagram, '#ec4899'],
  ].filter(Boolean);

  return (
    <section className="section contact-sec" id="contact">
      <div className="contact-bg"><span className="orb o1" /><span className="orb o2" /></div>
      <div className="wrap">
        <Reveal className="center">
          <div className="kicker c"><span className="line" />CONTACT<span className="line" /></div>
          <h2 className="big">Let&apos;s build something <span className="accent">worth showing.</span></h2>
          <p className="muted lead-c">Dashboard, Python analysis or a web app, just tell me what you need. I will reply as soon as I can.</p>
        </Reveal>

        <div className="contact-grid">
          <div className="contact-cards">
            <Reveal><div className="avail"><span className="pulse" />{p.availability || 'Open to collaboration'}{p.location && <span className="loc"><Icon name="pin" size={14} /> {p.location}</span>}</div></Reveal>
            {cards.map(([ic, t, v, href, c], i) => (
              <Reveal key={t} delay={i * 70}>
                <motion.a className="ccard" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{ '--c': c }} whileHover={{ x: 8 }}>
                  <motion.span className="ccard-ic" whileHover={{ rotate: -10, scale: 1.1 }}><Icon name={ic} size={22} /></motion.span>
                  <span className="ccard-t"><small>{t}</small><b>{v}</b></span>
                  <Icon name="up_right" size={18} className="ccard-go" />
                </motion.a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="form-wrap">
            <div className="form-card">
              <AnimatePresence mode="wait">
                {state === 'done' ? (
                  <motion.div key="done" className="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <motion.div className="tick" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }}><Icon name="check" size={40} stroke={3} /></motion.div>
                    <h3>Message received!</h3>
                    <p className="muted">Thank you. I will get back to you soon.</p>
                    <button className="btn ghost" onClick={() => setState('idle')}>Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="form-title"><Icon name="send" size={20} /> Send me a message</h3>
                    <div className="row2">
                      <Field label="Your name" error={err.name}><input value={f.name} onChange={set('name')} placeholder="Ramesh Patel" autoComplete="name" /></Field>
                      <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" /></Field>
                    </div>
                    <div className="row2">
                      <Field label="Phone (optional)"><input value={f.phone} onChange={set('phone')} placeholder="+91 ..." autoComplete="tel" /></Field>
                      <Field label="What do you need?"><select value={f.subject} onChange={set('subject')}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select></Field>
                    </div>
                    <Field label="Message" error={err.message}><textarea rows="5" value={f.message} onChange={set('message')} placeholder="Tell me about your project or question..." /></Field>
                    <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
                    {serverErr && <div className="form-err">{serverErr}</div>}
                    <motion.button className="btn primary full" type="submit" disabled={state === 'sending'} whileTap={{ scale: 0.97 }}>
                      {state === 'sending' ? 'Sending...' : <>Send message <Icon name="send" size={16} /></>}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}