import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon';
import ProjectCard from '../components/ProjectCard';
import { Filters } from '../components/ProjectsSection';
import { api } from '../api';

export default function ProjectsPage() {
  const [items, setItems] = useState([]);
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => { window.scrollTo(0, 0); api('/projects').then(setItems).catch(() => {}).finally(() => setLoading(false)); }, []);
  const shown = useMemo(() => items.filter((p) => (cat === 'All' || p.category === cat)
    && (!q || (p.title + ' ' + (p.tags || []).join(' ') + ' ' + p.summary).toLowerCase().includes(q.toLowerCase()))), [items, cat, q]);
  return (
    <section className="section page-top">
      <div className="wrap">
        <div className="sec-head">
          <div><div className="kicker"><span className="line" />ALL PROJECTS</div><h1 className="h2">Everything I have built.</h1></div>
          <div className="search"><Icon name="chart" size={16} /><input placeholder="Search project ya tool..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
        </div>
        {items.length > 1 && <Filters items={items} value={cat} onChange={setCat} />}
        {loading ? <p className="muted center">Loading...</p> : (
          <motion.div className="pgrid" layout><AnimatePresence mode="popLayout">{shown.map((p, i) => <ProjectCard key={p._id} p={p} index={i} />)}</AnimatePresence></motion.div>
        )}
        {!loading && shown.length === 0 && <p className="muted center">Koi project nahi mila.</p>}
      </div>
    </section>
  );
}
