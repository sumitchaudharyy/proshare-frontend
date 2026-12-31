import { cn } from '../../lib/utils';

// Kinetic text loader: per-letter animated loading text.
// Adapted from Vengeance UI kinetic-text-loader: webfont import + keyframe
// dot dropped (runtime network fetch), letters kept as animated spans.
export function KineticTextLoader({ text = 'Loading', className }) {
  const letters = text.split('');

  return (
    <div
      role="status"
      aria-label={text}
      className={cn('relative flex items-center justify-center font-light text-text-secondary', className)}
    >
      <p className="m-0 whitespace-nowrap">
        {letters.map((char, index) => (
          <span
            key={index}
            className="inline-block animate-[ktl-bounce_1800ms_cubic-bezier(0.25,0.25,0.75,0.75)_infinite]"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            {char}
          </span>
        ))}
      </p>
    </div>
  );
}
