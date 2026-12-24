import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon';
import Reveal from './Reveal';
import CountUp from './CountUp';
import { useProfile } from '../ProfileContext';

const LANG = { Python: '#f2c94c', JavaScript: '#f1e05a', 'Jupyter Notebook': '#da5b0b', HTML: '#e34c26', CSS: '#7b5cff', C: '#8a8a8a', 'C++': '#f34b7d', PHP: '#8892bf', TypeScript: '#3178c6' };

export default function GitHubSection() {
  const { profile: p } = useProfile();
  const [repos, setRepos] = useState(null);
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);
  const name = p.githubUsername;

  useEffect(() => {
    if (!name) return;
    let off = false;
    Promise.all([
      fetch(`https://api.github.com/users/${name}/repos?per_page=100&sort=updated`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('gh')))),
      fetch(`https://api.github.com/users/${name}`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([r, u]) => { if (!off) { setRepos(r.filter((x) => !x.fork).slice(0, 6)); setUser(u); } })
      .catch(() => { if (!off) setFailed(true); });
    return () => { off = true; };
  }, [name]);

  if (!name) return null;
  return (
    <section className="section github-sec" id="github">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><div className="kicker"><span className="line" />LIVE FROM GITHUB</div><h2>Fresh code, straight from my repos.</h2></div>
          <p>This section loads live from GitHub, so new repos show up here automatically.</p>
        </Reveal>
        {user && (
          <Reveal className="gh-stats">
            {[['Public repos', user.public_repos], ['Followers', user.followers], ['Following', user.following]].map(([l, v]) => (
              <div key={l} className="gh-stat"><b><CountUp to={v} /></b><span>{l}</span></div>
            ))}
            <a className="btn primary" href={p.github || `https://github.com/${name}`} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> Follow on GitHub</a>
          </Reveal>
        )}
        {failed && <p className="muted center">GitHub could not be loaded right now. <a className="link" href={p.github || `https://github.com/${name}`} target="_blank" rel="noreferrer">Open GitHub directly</a></p>}
        <div className="repo-grid">
          {(repos || []).map((r, i) => (
            <motion.a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="repo" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -6 }}>
              <div className="repo-top"><Icon name="folder" size={18} /><b>{r.name}</b><Icon name="up_right" size={16} className="repo-go" /></div>
              <p>{r.description || 'No description yet.'}</p>
              <div className="repo-meta">
                {r.language && <span><i className="ldot" style={{ background: LANG[r.language] || '#d81f2f' }} />{r.language}</span>}
                <span><Icon name="star" size={13} /> {r.stargazers_count}</span>
                <span><Icon name="fork" size={13} /> {r.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}