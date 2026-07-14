import type { ReactNode, ElementType } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

type Direction = 'up' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  as?: ElementType;
}

const classMap: Record<Direction, string> = {
  up: 'reveal',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
};

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: ScrollRevealProps) {
  const { ref, visible } = useScrollReveal();
  return (
    <Tag
      ref={ref}
      className={`${classMap[direction]} ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
