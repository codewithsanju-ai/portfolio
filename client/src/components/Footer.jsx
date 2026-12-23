import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icon';
import { useProfile } from '../ProfileContext';

export default function Footer() {
  const { profile: p } = useProfile();
  const socials = [['github', p.github], ['linkedin', p.linkedin], ['instagram', p.instagram], ['mail', p.email && 'mailto:' + p.email]].filter((s) => s[1]);
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <div className="logo"><span className="dot" />{p.name || 'Sanjay Kushwaha'}</div>
          <p className="muted small">{p.role || 'Data Science Enthusiast'} · {p.location}</p>
        </div>
        <div className="foot-links">
          <Link to="/#projects">Projects</Link><Link to="/#journey">Journey</Link><Link to="/#contact">Contact</Link>
          <Link to="/admin/login" className="admin-link">Admin</Link>
        </div>
        <div className="socials">
          {socials.map(([n, h]) => (
            <motion.a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} whileHover={{ y: -4, scale: 1.1 }} className="soc"><Icon name={n} size={18} /></motion.a>
          ))}
        </div>
      </div>
      <div className="wrap copy muted small">© {new Date().getFullYear()} {p.name || 'Sanjay Kushwaha'}. Built with React, Node.js, Express and MongoDB.</div>
    </footer>
  );
}
