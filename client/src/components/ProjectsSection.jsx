import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import Icon from './Icon';
import Reveal from './Reveal';
import ProjectCard, { Cover } from './ProjectCard';
import { api, imgUrl } from '../api';
import { catOf } from './categories';

export function Spotlight({ p }) {
  const c = catOf(p.category);
  return (
    <Reveal>
      <div className="spot">
        <Link to={'/projects/' + p.slug} className="spot-cover"><Cover p={p} big /></Link>
        <div className="spot-body">
          <span className="cat-badge solid" style={{ '--cat': c.color }}><Icon name={c.icon} size={14} /> Featured · {p.category}</span>
          <h3>{p.title}</h3>
          <p>{p.description || p.summary}</p>
          <div className="tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
          {p.metric && <div className="spot-metric"><b>{p.metric}</b><span>{p.metricLabel}</span></div>}
          <div className="btn-row">
            <Link to={'/projects/' + p.slug} className="btn primary">View case study <Icon name="arrow" size={16} /></Link>
            {p.githubUrl && <a className="btn ghost" href={p.githubUrl} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> Code</a>}
            {p.fileUrl && <a className="btn ghost" href={imgUrl(p.fileUrl)} target="_blank" rel="noreferrer"><Icon name="download" size={16} /> File</a>}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Filters({ items, value, onChange }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  return (
    <LayoutGroup id="filters">
      <div className="filters">
        {cats.map((c) => (
          <button key={c} className={'filter' + (value === c ? ' on' : '')} onClick={() => onChange(c)}>
            {value === c && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="filter-t">{c === 'All' ? <Icon name="layers" size={14} /> : <Icon name={catOf(c).icon} size={14} />} {c}</span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}

export default function ProjectsSection({ compact = true }) {
  const [items, setItems] = useState([]);
  const [cat, setCat] = useState('All');
  const [loading, setLoading] = useState(true);
  useEffect(() => { api('/projects').then(setItems).catch(() => {}).finally(() => setLoading(false)); }, []);

  const spotlight = compact ? items.find((i) => i.featured) : null;
  const rest = items.filter((i) => (cat === 'All' || i.category === cat) && i !== spotlight);
  const shown = compact ? rest.slice(0, 6) : rest;

  return (
    <>
      {spotlight && cat === 'All' && <Spotlight p={spotlight} />}
      {items.length > 1 && <Filters items={items} value={cat} onChange={setCat} />}
      {loading ? <p className="muted center">Loading projects...</p> : (
        <motion.div className="pgrid" layout>
          <AnimatePresence mode="popLayout">{shown.map((p, i) => <ProjectCard key={p._id} p={p} index={i} />)}</AnimatePresence>
        </motion.div>
      )}
      {!loading && items.length === 0 && <p className="muted center">Abhi koi project nahi hai. Admin panel se pehla project add karo.</p>}
      {compact && items.length > 0 && (
        <Reveal className="center mt"><Link to="/projects" className="btn ghost">View all projects <Icon name="arrow" size={16} /></Link></Reveal>
      )}
    </>
  );
}
