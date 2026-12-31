import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

// GlassDock: simplified adaptation of the Vengeance glass-dock.
// Floating glass quick-actions bar; gsap/MorphSVG icon morphing dropped
// (gsap not installed) — framer-motion hover scale instead.
export function GlassDock({ items = [], dockClassName, className }) {
  return (
    <div
      className={cn(
        'fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-end gap-2 rounded-2xl border border-gray-100 bg-white/80 p-2 shadow-lg backdrop-blur',
        dockClassName,
        className,
      )}
    >
      {items.map((item) => {
        const Inner = (
          <motion.span
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-xs font-medium text-navy hover:bg-emerald-50"
          >
            <span className="text-base leading-none">{item.icon}</span>
            <span>{item.title}</span>
          </motion.span>
        );
        return item.href ? (
          <Link key={item.title} to={item.href} aria-label={item.title}>
            {Inner}
          </Link>
        ) : (
          <button key={item.title} type="button" onClick={item.onClick} aria-label={item.title}>
            {Inner}
          </button>
        );
      })}
    </div>
  );
}
