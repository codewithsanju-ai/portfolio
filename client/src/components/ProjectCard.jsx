import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icon';
import { imgUrl } from '../api';
import { catOf } from './categories';

export function Cover({ p, big = false }) {
  const c = catOf(p.category);
  if (p.image) return <img className="cover-img" src={imgUrl(p.image)} alt={p.title} loading="lazy" />;
  return (
    <div className={'cover-art' + (big ? ' big' : '')} style={{ '--cat': c.color }}>
      <div className="bars">{[40, 70, 55, 90, 65, 80].map((h, i) => <motion.i key={i} initial={{ height: 8 }} whileInView={{ height: h + '%' }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7 }} />)}</div>
      <motion.div className="cover-icon" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}><Icon name={c.icon} size={big ? 64 : 44} stroke={1.6} /></motion.div>
    </div>
  );
}

export default function ProjectCard({ p, index = 0 }) {
  const c = catOf(p.category);
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px');
    e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px');
  };
  return (
    <motion.article className="pcard" onMouseMove={glow} layout initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, delay: Math.min(index, 6) * 0.06 }} whileHover={{ y: -8 }}>
      <Link to={'/projects/' + p.slug} className="pcard-cover"><Cover p={p} />
        <span className="cat-badge" style={{ '--cat': c.color }}><Icon name={c.icon} size={13} /> {p.category}</span>
        {p.featured && <span className="feat-badge"><Icon name="star" size={12} /> Featured</span>}
      </Link>
      <div className="pcard-body">
        <h3><Link to={'/projects/' + p.slug}>{p.title}</Link></h3>
        <p>{p.summary}</p>
        <div className="tags">{(p.tags || []).slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
        <div className="pcard-foot">
          {p.metric ? <div className="metric">{p.metric}<small>{p.metricLabel}</small></div> : <span />}
          <div className="pcard-actions">
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={18} /></a>}
            {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" aria-label="Live"><Icon name="up_right" size={18} /></a>}
            <Link to={'/projects/' + p.slug} className="more">Details <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
