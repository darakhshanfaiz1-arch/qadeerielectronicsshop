import { ReactNode, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** max tilt in degrees */
  intensity?: number;
  /** show mouse-follow lighting */
  glare?: boolean;
}

/**
 * Subtle 3D tilt + mouse-follow lighting.
 * Pointer-driven only (no re-renders), disabled for coarse pointers & reduced motion.
 */
const TiltCard = ({ children, className, intensity = 6, glare = true }: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const allowed = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || !allowed()) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * intensity}deg) rotateY(${
          (px - 0.5) * intensity
        }deg) translateY(-6px) scale(1.015)`;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
      });
    },
    [intensity],
  );

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.transform = '';
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn('tilt-wrap group relative', className)}
    >
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(340px circle at var(--mx,50%) var(--my,50%), hsl(var(--primary) / 0.12), transparent 65%)',
          }}
        />
      )}
      {children}
    </div>
  );
};

export default TiltCard;
