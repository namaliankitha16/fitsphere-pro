import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Video } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { testimonials as fallbackTestimonials } from '../data/content';
import { useContent } from '../api/hooks';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { data: testimonials } = useContent('testimonials', 'testimonials', fallbackTestimonials);

  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  return (
    <div>
      <PageHero
        badge="Success Stories"
        title={<>Member <span className="text-gradient-gold">Testimonials</span></>}
        subtitle="Real stories from real members who transformed their lives at FitSphere Pro."
        bgImage="https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      {/* Featured slider */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            badge="Featured Reviews"
            title={<>What Members <span className="text-gradient-crimson">Say</span></>}
          />

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            {/* Main featured testimonial */}
            <ScrollReveal direction="up">
              <div className="glass-strong rounded-3xl p-8 md:p-12 border border-gold-400/20 relative overflow-hidden">
                <Quote className="absolute top-6 right-6 h-20 w-20 text-gold-400/10" />
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-gold-400/30 shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-gold-400 fill-gold-400" />
                      ))}
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">
                      "{testimonials[current].text}"
                    </p>
                    <div>
                      <p className="text-white font-bold text-lg">{testimonials[current].name}</p>
                      <p className="text-gold-400 text-sm">{testimonials[current].role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                aria-label="Previous"
                className="p-3 rounded-full glass hover:text-gold-400 transition-all hover:scale-110"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? 'w-8 bg-gold-400' : 'w-2 bg-gray-600 hover:bg-gold-400/50'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next"
                className="p-3 rounded-full glass hover:text-gold-400 transition-all hover:scale-110"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All testimonials grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="All Reviews"
            title={<>Every <span className="text-gradient-gold">Story Matters</span></>}
            subtitle="Read all our member reviews and success stories."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} direction="up" delay={(i % 3) * 120}>
                <div className="glass rounded-2xl p-6 card-glow border border-gold-400/10 hover-lift h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-gold-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-gold-400/30 mb-2" />
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">"{t.text}"</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Video Stories"
            title={<>Watch Their <span className="text-gradient-crimson">Journeys</span></>}
            subtitle="Hear directly from our members about their transformation."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <ScrollReveal key={`video-${t.name}`} direction="up" delay={i * 150}>
                <div className="group relative rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-72">
                  <img src={t.image} alt={t.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />
                  <button
                    aria-label={`Play ${t.name}'s video`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="p-5 rounded-full glass-strong group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-8 w-8 text-gold-400 fill-gold-400" />
                    </div>
                  </button>
                  <div className="absolute bottom-0 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <Video className="h-4 w-4 text-gold-400" />
                      <p className="text-white font-semibold">{t.name}</p>
                    </div>
                    <p className="text-gray-300 text-sm">{t.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rating summary */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <ScrollReveal direction="scale">
          <div className="max-w-3xl mx-auto glass-strong rounded-3xl p-10 text-center border border-gold-400/20">
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-8 w-8 text-gold-400 fill-gold-400" />
              ))}
            </div>
            <p className="text-4xl font-bold text-gradient-gold mb-2">4.9 / 5.0</p>
            <p className="text-gray-400">Based on 1,200+ member reviews across all branches</p>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
