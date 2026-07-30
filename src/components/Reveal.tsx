import { ReactNode } from 'react';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

type Variant = 'up' | 'left' | 'right' | 'scale' | 'blur';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: Variant;
  as?: 'div' | 'li' | 'section';
}

const hidden: Record<Variant, string> = {
  up: 'opacity-0 translate-y-8',
  left: 'opacity-0 -translate-x-8',
  right: 'opacity-0 translate-x-8',
  scale: 'opacity-0 scale-95',
  blur: 'opacity-0 translate-y-6 blur-[10px]',
};

const Reveal = ({ children, delay = 0, className, variant = 'up', as: Tag = 'div' }: RevealProps) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-all [transition-duration:900ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] will-change-transform',
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0' : hidden[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
