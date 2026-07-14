import type { ReactNode } from 'react';
import ScrollReveal from './ScrollReveal';

interface PageHeroProps {
  title: ReactNode;
  subtitle?: string;
  bgImage: string;
  badge?: string;
  children?: ReactNode;
}

export default function PageHero({ title, subtitle, bgImage, badge, children }: PageHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center hero-bg"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-32 max-w-4xl mx-auto">
        {badge && (
          <ScrollReveal direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6 animate-fade-in">
              {badge}
            </span>
          </ScrollReveal>
        )}
        <ScrollReveal direction="up" delay={100}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-white leading-tight">
            {title}
          </h1>
        </ScrollReveal>
        {subtitle && (
          <ScrollReveal direction="up" delay={200}>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          </ScrollReveal>
        )}
        {children && (
          <ScrollReveal direction="up" delay={300}>
            <div className="mt-8">{children}</div>
          </ScrollReveal>
        )}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  );
}
