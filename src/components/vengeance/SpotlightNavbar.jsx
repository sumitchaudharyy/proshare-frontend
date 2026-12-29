import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { animate } from 'framer-motion';
import { cn } from '../../lib/utils';

export function SpotlightNavbar({
  items = [
    { label: 'Home', to: '/' },
    { label: 'Marketplace', to: '/marketplace' },
  ],
  className,
  onItemClick,
  defaultActiveIndex = 0,
}) {
  const navRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [hoverX, setHoverX] = useState(null);

  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;

    const handleMouseMove = (e) => {
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;
      setHoverX(x);
      spotlightX.current = x;
      nav.style.setProperty('--spotlight-x', `${x}px`);
    };

    const handleMouseLeave = () => {
      setHoverX(null);
      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
      if (activeItem) {
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const targetX = itemRect.left - navRect.left + itemRect.width / 2;

        animate(spotlightX.current, targetX, {
          type: 'spring',
          stiffness: 200,
          damping: 20,
          onUpdate: (v) => {
            spotlightX.current = v;
            nav.style.setProperty('--spotlight-x', `${v}px`);
          },
        });
      }
    };

    nav.addEventListener('mousemove', handleMouseMove);
    nav.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      nav.removeEventListener('mousemove', handleMouseMove);
      nav.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;
    const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);

    if (activeItem) {
      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      const targetX = itemRect.left - navRect.left + itemRect.width / 2;

      animate(ambienceX.current, targetX, {
        type: 'spring',
        stiffness: 200,
        damping: 20,
        onUpdate: (v) => {
          ambienceX.current = v;
          nav.style.setProperty('--ambience-x', `${v}px`);
        },
      });
    }
  }, [activeIndex]);

  const handleItemClick = (item, index) => {
    setActiveIndex(index);
    onItemClick?.(item, index);
  };

  return (
    <div className={cn('relative flex justify-center', className)}>
      <nav
        ref={navRef}
        className={cn(
          'spotlight-nav relative h-11 rounded-full transition-all duration-300 overflow-hidden border border-gray-200 bg-surface shadow-sm',
        )}
      >
        <ul className="relative flex items-center h-full px-2 gap-0 z-[10]">
          {items.map((item, idx) => (
            <li key={idx} className="relative h-full flex items-center justify-center">
              <Link
                to={item.to}
                data-index={idx}
                onClick={() => handleItemClick(item, idx)}
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                  activeIndex === idx
                    ? "text-emerald-700 font-semibold bg-emerald-50"
                    : "text-gray-600 hover:text-emerald-600 hover:bg-gray-50",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Moving spotlight (follows mouse) */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-full z-[1] opacity-0 transition-opacity duration-300"
          style={{
            opacity: hoverX !== null ? 1 : 0,
            background: `
              radial-gradient(
                120px circle at var(--spotlight-x) 100%,
                rgba(16,185,129,0.12) 0%,
                transparent 50%
              )
            `,
          }}
        />

        {/* Active-state ambience (stays on active item) */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-[2px] z-[2]"
          style={{
            background: `
              radial-gradient(
                60px circle at var(--ambience-x) 0%,
                rgba(16,185,129,0.9) 0%,
                transparent 100%
              )
            `,
          }}
        />
      </nav>
    </div>
  );
}

export default SpotlightNavbar;
