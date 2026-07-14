import type { ReactNode } from 'react';
import ScrollReveal from './ScrollReveal';

interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({ badge, title, subtitle, center = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {badge && (
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
            {badge}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal direction="up" delay={100}>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal direction="up" delay={200}>
          <p className={`text-gray-400 text-lg ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
