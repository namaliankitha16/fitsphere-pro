import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { galleryImages as fallbackGallery } from '../data/content';
import { useContent } from '../api/hooks';

const categories = ['All', 'Facility', 'Equipment', 'Workout'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { data: galleryImages } = useContent('gallery', 'gallery_images', fallbackGallery);

  const filtered = filter === 'All' ? galleryImages : galleryImages.filter((img) => img.category === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);
  const prev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [lightboxIndex, closeLightbox, next, prev]);

  return (
    <div>
      <PageHero
        badge="Gallery"
        title={<>Inside <span className="text-gradient-crimson">FitSphere Pro</span></>}
        subtitle="Take a visual tour of our premium facilities, equipment, and vibrant community."
        bgImage="https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'btn-gradient text-white'
                    : 'glass text-gray-300 hover:text-gold-400 border border-gold-400/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <ScrollReveal key={`${img.title}-${i}`} direction="scale" delay={(i % 4) * 80}>
                <button
                  onClick={() => setLightboxIndex(i)}
                  className="group relative rounded-xl overflow-hidden h-56 block w-full img-zoom border border-gold-400/10 card-glow"
                >
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="h-8 w-8 text-gold-400 mb-2" />
                    <p className="text-white text-sm font-semibold">{img.title}</p>
                    <p className="text-gold-400 text-xs">{img.category}</p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[2000] bg-ink-950/95 backdrop-blur-xl flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-6 right-6 p-3 rounded-full glass-strong text-white hover:text-crimson-400 transition-colors z-10"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
            className="absolute left-4 md:left-8 p-3 rounded-full glass-strong text-white hover:text-gold-400 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
            className="absolute right-4 md:right-8 p-3 rounded-full glass-strong text-white hover:text-gold-400 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="max-w-5xl w-full px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].title}
              className="w-full max-h-[80vh] object-contain rounded-xl animate-scale-in"
            />
            <div className="text-center mt-4">
              <p className="text-white font-semibold text-lg">{filtered[lightboxIndex].title}</p>
              <p className="text-gold-400 text-sm">{filtered[lightboxIndex].category} • {lightboxIndex + 1} / {filtered.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
