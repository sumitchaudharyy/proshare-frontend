import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { StatsCounter } from './vengeance/StatsCounter';

export const Button = forwardRef(function Button(
  { className, variant = 'primary', size = 'md', loading = false, children, disabled, ...props },
  ref,
) {
  const variants = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm',
    secondary: 'bg-white text-navy border border-gray-200 hover:border-emerald-300 hover:text-emerald-700',
    danger: 'bg-danger text-white hover:opacity-90',
    gold: 'bg-gold text-white hover:opacity-90',
    ghost: 'text-text-secondary hover:text-navy',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors',
        'disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
});

export function Input({ label, error, className, ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1 block text-sm font-medium text-text">{label}</span>}
      <input
        className={cn(
          'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text',
          'placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40',
          error && 'border-danger',
          className,
        )}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}

export function Select({ label, children, className, ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1 block text-sm font-medium text-text">{label}</span>}
      <select
        className={cn(
          'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-emerald-500/40',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Badge({ tone = 'gray', className, children }) {
  const tones = {
    gray: 'bg-gray-100 text-gray-700',
    emerald: 'bg-emerald-100 text-emerald-800',
    gold: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-700',
    navy: 'bg-navy/10 text-navy',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone], className)}>
      {children}
    </span>
  );
}

export function Card({ className, children, ...props }) {
  return (
    <div className={cn('rounded-xl border border-gray-100 bg-surface p-5 shadow-sm', className)} {...props}>
      {children}
    </div>
  );
}

// glow-border-card: Vengeance-style hover glow wrapper
export function GlowCard({ className, children, ...props }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'group relative rounded-xl border border-gray-100 bg-surface p-5 shadow-sm',
        'hover:shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:border-emerald-200 transition-shadow',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Spinner({ className }) {
  return <Loader2 className={cn('h-5 w-5 animate-spin text-emerald-600', className)} />;
}

export function ProgressBar({ value, className }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-gray-100', className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
      />
    </div>
  );
}

// stats-counter / animated-number: count up when scrolled into view
export function AnimatedNumber({ value, format = (v) => v, className }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={className}
    >
      {format(value)}
    </motion.span>
  );
}

export function StatCard({ label, value, hint, format, icon: Icon }) {
  return (
    <Card className="flex items-start gap-3">
      {Icon && (
        <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">{label}</p>
        <p className="mt-1 text-xl font-semibold text-navy">
          {typeof value === 'number' ? (
            <StatsCounter value={value} format={format} />
          ) : (
            <AnimatedNumber value={value} format={format} />
          )}
        </p>
        {hint && <p className="mt-0.5 text-xs text-text-secondary">{hint}</p>}
      </div>
    </Card>
  );
}

// kinetic-text-loader: simple pulsing loading state
export function KineticLoader({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-text-secondary">
      <Spinner />
      <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4 }}>
        {label}
      </motion.span>
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="rounded-xl border border-dashed border-gray-200 bg-background/50 p-10 text-center">
      <p className="font-medium text-navy">{title}</p>
      {children && <div className="mt-1 text-sm text-text-secondary">{children}</div>}
    </div>
  );
}

export function ErrorText({ children }) {
  if (!children) return null;
  return <p className="text-sm text-danger">{children}</p>;
}
