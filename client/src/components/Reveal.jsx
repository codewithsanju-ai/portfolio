import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0, y = 26, x = 0, className = '', as = 'div' }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag className={className} initial={{ opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65, delay: delay / 1000, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Tag>
  );
}
