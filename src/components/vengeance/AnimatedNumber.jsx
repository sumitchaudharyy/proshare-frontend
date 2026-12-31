import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

// Animated number display: re-animates (fade/slide) whenever the value changes.
// Adapted from Vengeance UI animated-number (framer-motion instead of gsap).
export function AnimatedNumber({ value, format, className }) {
  const display = typeof format === 'function' ? format(value) : Number(value).toLocaleString('en-IN');
  return (
    <motion.span
      key={display}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn('tabular-nums', className)}
    >
      {display}
    </motion.span>
  );
}
