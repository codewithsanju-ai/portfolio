import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Typewriter from '../components/Typewriter';
import ProjectsSection from '../components/ProjectsSection';
import GitHubSection from '../components/GitHubSection';
import ContactSection from '../components/ContactSection';
import { useProfile } from '../ProfileContext';
import { imgUrl } from '../api';

const GROUP_ICON = { 'Data & Analysis': 'chart', Visualization: 'pie', Databases: 'database', 'Web Development': 'globe', Programming: 'code' };
const FLOAT = [['grid', 'Excel', '#22a559', { top: '6%', left: '-4%' }, 0], ['terminal', 'Python', '#f2c94c', { top: '18%', right: '-6%' }, 0.6],
  ['database', 'SQL', '#3cc2e0', { bottom: '22%', left: '-8%' }, 1.2], ['pie', 'Power BI', '#f2a20c', { bottom: '-3%', left: '10%' }, 1.8]];

function Hero({ p }) {
  const words = (p.headline || 'Turning raw data into clear decisions, one dataset at a time.').split(' ');
  const hot = Math.max(0, words.length - 3);
  const initials = (p.name || 'SK').split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <section className="hero" id="home">
      <div className="hero-bg"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="grid-bg" /></div>
      <div className="wrap hero-grid">
        <div>
          <motion.div className="badge" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <span className="pulse" />{p.availability || 'Open to collaboration'}
          </motion.div>
          <motion.div className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}><span className="line" />{(p.role || 'DATA SCIENCE ENTHUSIAST').toUpperCase()}</motion.div>
          <h1 className="headline">
            {words.map((w, i) => (
              <motion.span key={i} className={'word' + (i >= hot ? ' accent' : '')} initial={{ opacity: 0, y: 40, rotateX: -50 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: 'easeOut' }}>{w}&nbsp;</motion.span>
            ))}
          </h1>
          <motion.p className="typed-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>I am a <Typewriter words={p.typed} /></motion.p>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>{p.subHeadline}</motion.p>
          <motion.div className="btn-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15 }}>
            <Link to="/#projects" className="btn primary">See my work <Icon name="arrow" size={16} /></Link>
            <Link to="/#contact" className="btn ghost"><Icon name="mail" size={16} /> Get in touch</Link>
            {p.resume && <a href={imgUrl(p.resume)} target="_blank" rel="noreferrer" className="btn ghost"><Icon name="download" size={16} /> Resume</a>}
          </motion.div>
          <motion.div className="socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
            {[['github', p.github], ['linkedin', p.linkedin], ['instagram', p.instagram], ['mail', p.email && 'mailto:' + p.email]].filter((s) => s[1]).map(([n, h]) => (
              <motion.a key={n} className="soc" href={h} target="_blank" rel="noreferrer" aria-label={n} whileHover={{ y: -4, scale: 1.12 }}><Icon name={n} size={18} /></motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <div className="ring" />
          <div className="ring r2" />
          <div className="photo-frame">
            {p.photo ? <img src={imgUrl(p.photo)} alt={p.name} /> : <div className="photo-ph"><span>{initials}</span></div>}
          </div>
          {FLOAT.map(([ic, label, color, pos, d]) => (
            <motion.div key={label} className="chip3d" style={{ ...pos, '--c': color }} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4, delay: d, ease: 'easeInOut' }}>
              <Icon name={ic} size={16} /> {label}
            </motion.div>
          ))}
          <motion.div className="mini-chart" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}>
            <div className="mc-head"><span>Learning curve</span><b>+AI/ML</b></div>
            <svg viewBox="0 0 160 56" preserveAspectRatio="none">
              <defs><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e11d2e" stopOpacity=".45" /><stop offset="1" stopColor="#e11d2e" stopOpacity="0" /></linearGradient></defs>
              <motion.path d="M0 50 L20 42 L40 46 L60 30 L80 34 L100 20 L120 24 L140 8 L160 4 L160 56 L0 56Z" fill="url(#mcg)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} />
              <motion.path d="M0 50 L20 42 L40 46 L60 30 L80 34 L100 20 L120 24 L140 8 L160 4" fill="none" stroke="#e11d2e" strokeWidth="2.5" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.4, duration: 1.6, ease: 'easeInOut' }} />
            </svg>
          </motion.div>
        </motion.div>
      </div>
      <motion.a href="#about" className="scroll-ind" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} aria-label="Scroll"><Icon name="arrow" size={18} style={{ transform: 'rotate(90deg)' }} /></motion.a>
    </section>
  );
}

function Marquee({ skills }) {
  const names = skills.length ? skills.map((s) => s.name) : ['Python', 'Excel', 'SQL', 'Power BI', 'Tableau', 'React', 'Node.js', 'MongoDB'];
  const row = [...names, ...names];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{row.map((n, i) => <span key={i}><Icon name="sparkle" size={14} /> {n}</span>)}</div>
    </div>
  );
}

function About({ p }) {
  const paras = (p.about || '').split('\n').filter(Boolean);
  const info = [['book', p.education], ['pin', p.location], ['mail', p.email]].filter((i) => i[1]);
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div>
          <Reveal className="kicker"><span className="line" />ABOUT ME</Reveal>
          <Reveal as="h2" delay={80} className="h2">Data first, code always.</Reveal>
          {paras.map((t, i) => <Reveal key={i} delay={140 + i * 80}><p className="lead">{t}</p></Reveal>)}
          <div className="info-list">
            {info.map(([ic, t], i) => (
              <Reveal key={ic} delay={200 + i * 80}><div className="info-row"><span className="info-ic"><Icon name={ic} size={18} /></span>{t}</div></Reveal>
            ))}
          </div>
        </div>
        <div className="stat-grid">
          {(p.stats || []).map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <motion.div className={'stat c' + (i % 4)} whileHover={{ y: -6, scale: 1.03 }}>
                <div className="stat-num"><CountUp to={s.value} /><em>{s.suffix}</em></div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ skills }) {
  const groups = {};
  skills.forEach((s) => { (groups[s.group || 'Other'] = groups[s.group || 'Other'] || []).push(s); });
  return (
    <section className="section tinted" id="skills">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><div className="kicker"><span className="line" />TOOLBELT</div><h2>What I actually build with.</h2></div>
          <p>Bars screen par aate hi apne level tak bharte hain.</p>
        </Reveal>
        <div className="skill-grid">
          {Object.entries(groups).map(([g, list], gi) => (
            <Reveal key={g} delay={gi * 90}>
              <motion.div className="skill-card" whileHover={{ y: -6 }}>
                <div className="skill-head"><motion.span className="skill-ic" whileHover={{ rotate: 12, scale: 1.1 }}><Icon name={GROUP_ICON[g] || 'layers'} size={22} /></motion.span><h3>{g}</h3></div>
                {list.map((s, i) => (
                  <div className="bar-row" key={s.name}>
                    <div className="bar-top"><span>{s.name}</span><span className="mono">{s.level}%</span></div>
                    <div className="bar"><motion.i initial={{ width: 0 }} whileInView={{ width: s.level + '%' }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.1 + i * 0.08, ease: 'easeOut' }} /></div>
                  </div>
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey({ items }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const icons = ['book', 'code', 'chart', 'cpu'];
  return (
    <section className="section" id="journey">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><div className="kicker"><span className="line" />MY GROWTH</div><h2>From code to data to AI.</h2></div>
          <p>Seekhne ka safar, ek stage se doosre tak.</p>
        </Reveal>
        <div className="timeline" ref={ref}>
          <div className="tl-line"><motion.i style={{ height: h }} /></div>
          {items.map((t, i) => (
            <Reveal key={i} x={i % 2 ? 40 : -40} y={0} className={'tl-item ' + (i % 2 ? 'right' : 'left')}>
              <motion.div className="tl-card" whileHover={{ scale: 1.02 }}>
                <span className="tl-tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </motion.div>
              <motion.span className={'tl-dot' + (t.tag === 'Now' ? ' now' : '')} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.2 }}><Icon name={icons[i % 4]} size={16} /></motion.span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { profile: p } = useProfile();
  return (
    <>
      <Hero p={p} />
      <Marquee skills={p.skills || []} />
      <About p={p} />
      <Skills skills={p.skills || []} />
      <section className="section projects-sec" id="projects">
        <div className="wrap">
          <Reveal className="sec-head">
            <div><div className="kicker"><span className="line" />SELECTED WORK</div><h2>Projects that show the work.</h2></div>
            <p>Excel dashboards, Python analysis aur web apps. Kisi par bhi click karo, poori detail milegi.</p>
          </Reveal>
          <ProjectsSection compact />
        </div>
      </section>
      <GitHubSection />
      <Journey items={p.timeline || []} />
      <ContactSection />
    </>
  );
}
