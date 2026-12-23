import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Icon from './Icon';
import { useProfile } from '../ProfileContext';

const LINKS = [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['GitHub', 'github'], ['Journey', 'journey'], ['Contact', 'contact']];

export default function Navbar() {
  const { profile } = useProfile();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const first = (profile.name || 'Sanjay Kushwaha').split(' ')[0];
  return (
    <motion.header className={'nav' + (solid ? ' solid' : '')} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <div className="nav-in">
        <Link to="/" className="logo"><span className="dot" />{first}<span className="logo-sub">/analytics</span></Link>
        <nav className="nav-links desk">
          {LINKS.map(([t, id]) => <Link key={id} to={'/#' + id}>{t}</Link>)}
        </nav>
        <Link to="/#contact" className="nav-cta desk">Hire me <Icon name="arrow" size={16} /></Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <Icon name={open ? 'x' : 'menu'} size={24} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {LINKS.map(([t, id], i) => (
              <motion.div key={id} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                <Link to={'/#' + id}>{t}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
