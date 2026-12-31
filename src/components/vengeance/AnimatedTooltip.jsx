import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

// AnimatedTooltip: simplified adaptation of the Vengeance animated-tooltip.
// Wraps a trigger child and shows a tooltip bubble on hover of the wrapper.
export function AnimatedTooltip({ content, children, className }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      {open && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-50 bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-xs text-white shadow-md"
        >
          {content}
        </motion.div>
      )}
    </span>
  );
}
