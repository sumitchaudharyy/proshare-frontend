import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const container = (stagger, delay) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

const item = {
  hidden: { y: '110%' },
  show: {
    y: '0%',
    transition: { duration: 0.6, ease: EASE },
  },
};

export function TextAnimation({ children, delay = 0, divideBy = 'word', className }) {
  let text = children;
  if (typeof text === 'number' || typeof text === 'boolean') {
    text = String(text);
  }
  if (typeof text !== 'string') {
    return <span className={className}>{children}</span>;
  }

  const parts = divideBy === 'letter' ? text.split('') : text.split(' ');
  const stagger = divideBy === 'letter' ? 0.02 : 0.05;

  return (
    <motion.span
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={className}
      style={{ display: 'inline-block' }}
    >
      {parts.map((part, i) => (
        <span key={i} className="inline-block overflow-hidden relative" style={{ verticalAlign: 'top' }}>
          <motion.span variants={item} className="inline-block will-change-transform">
            {divideBy === 'letter' ? (part === ' ' ? '\u00A0' : part) : part + '\u00A0'}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
