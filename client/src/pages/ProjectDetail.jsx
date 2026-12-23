import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon';
import ProjectCard, { Cover } from '../components/ProjectCard';
import { api, imgUrl } from '../api';
import { catOf } from '../components/categories';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const [missing, setMissing] = useState(false);
  const [shot, setShot] = useState(0);
  useEffect(() => {
    window.scrollTo(0, 0); setP(null); setMissing(false); setShot(0);
    api('/projects/' + slug).then(setP).catch(() => setMissing(true));
  }, [slug]);

  if (missing) return <section className="section page-top"><div className="wrap center"><h2>Project nahi mila</h2><Link className="btn primary" to="/projects">Sab projects</Link></div></section>;
  if (!p) return <section className="section page-top"><div className="wrap center muted">Loading...</div></section>;
  const c = catOf(p.category);
  const shots = Array.from(new Set([p.image, ...(p.gallery || [])].filter(Boolean)));
  return (
    <section className="section page-top">
      <div className="wrap">
        <Link to="/projects" className="back"><Icon name="arrow" size={16} style={{ transform: 'rotate(180deg)' }} /> All projects</Link>
        <div className="detail-grid">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="cat-badge solid" style={{ '--cat': c.color }}><Icon name={c.icon} size={14} /> {p.category}</span>
            <h1 className="h2 mt-s">{p.title}</h1>
            <p className="lead">{p.summary}</p>
            <div className="btn-row">
              {p.githubUrl && <a className="btn primary" href={p.githubUrl} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> View code</a>}
              {p.liveUrl && <a className="btn ghost" href={p.liveUrl} target="_blank" rel="noreferrer"><Icon name="up_right" size={16} /> Live demo</a>}
              {p.fileUrl && <a className="btn ghost" href={imgUrl(p.fileUrl)} target="_blank" rel="noreferrer"><Icon name="download" size={16} /> Download file</a>}
            </div>
            {p.metric && <div className="spot-metric big"><b>{p.metric}</b><span>{p.metricLabel}</span></div>}
            <div className="tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
          </motion.div>
          <motion.div className="shots" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
            <div className="shot-main">
              <AnimatePresence mode="wait">
                <motion.div key={shot} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  {shots.length ? <img src={imgUrl(shots[shot])} alt={p.title} /> : <Cover p={p} big />}
                </motion.div>
              </AnimatePresence>
            </div>
            {shots.length > 1 && <div className="thumbs">{shots.map((s, i) => <button key={s} className={i === shot ? 'on' : ''} onClick={() => setShot(i)}><img src={imgUrl(s)} alt="" /></button>)}</div>}
          </motion.div>
        </div>
        {p.description && <div className="prose">{p.description.split('\n').filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}</div>}
        {p.related?.length > 0 && (
          <div className="mt"><h2 className="h3">More {p.category} projects</h2><div className="pgrid">{p.related.map((r, i) => <ProjectCard key={r._id} p={r} index={i} />)}</div></div>
        )}
      </div>
    </section>
  );
}
