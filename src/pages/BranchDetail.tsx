import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { branches, facilities, trainers } from '../data/content';

export default function BranchDetail() {
  const { id } = useParams();
  const branch = branches.find((b) => b.id === id);

  if (!branch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Branch not found</h2>
          <Link to="/" className="btn-gold px-6 py-3 rounded-full font-semibold inline-block">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const mapUrl = `https://www.google.com/maps?q=${branch.lat},${branch.lng}&z=15&output=embed`;

  return (
    <div>
      <PageHero
        badge={`FitSphere Pro • ${branch.name}`}
        title={<>Our <span className="text-gradient-gold">{branch.name}</span> Branch</>}
        subtitle="Premium facilities, expert trainers, and a thriving fitness community."
        bgImage={branch.image}
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2 group">
            Join This Branch
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href={`tel:${branch.phone}`} className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center gap-2">
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </PageHero>

      {/* Branch info */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Info card */}
            <ScrollReveal direction="left">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                <SectionHeading
                  badge="Branch Details"
                  title={<>Visit <span className="text-gradient-gold">{branch.name}</span></>}
                  center={false}
                />
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl glass shrink-0">
                      <MapPin className="h-6 w-6 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Address</p>
                      <p className="text-gray-400 text-sm">{branch.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl glass shrink-0">
                      <Phone className="h-6 w-6 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Phone</p>
                      <p className="text-gray-400 text-sm">{branch.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl glass shrink-0">
                      <Clock className="h-6 w-6 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Working Hours</p>
                      <p className="text-gray-400 text-sm">{branch.hours} • Open 365 days</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gold-400/10">
                  <p className="text-white font-semibold mb-4">What's Available Here:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {facilities.map((f) => (
                      <div key={f.name} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0" />
                        {f.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal direction="right">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                <SectionHeading
                  badge="Location"
                  title={<>Find <span className="text-gradient-crimson">Us</span></>}
                  center={false}
                />
                <div className="rounded-2xl overflow-hidden border border-gold-400/10 h-96">
                  <iframe
                    title={`${branch.name} location`}
                    src={mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(0.3) invert(0.9)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Trainers at this branch */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Our Team"
            title={<>Trainers at <span className="text-gradient-gold">{branch.name}</span></>}
            subtitle="Meet the certified professionals at this branch."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.slice(0, 3).map((trainer, i) => (
              <ScrollReveal key={trainer.name} direction="up" delay={i * 120}>
                <div className="glass rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift">
                  <div className="img-zoom relative h-64">
                    <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-3 right-3 glass-strong px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3 text-gold-400 fill-gold-400" />
                      <span className="text-xs font-bold text-white">{trainer.rating}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{trainer.name}</h3>
                    <p className="text-gold-400 text-sm">{trainer.role}</p>
                    <p className="text-gray-400 text-xs mt-1">{trainer.specialization}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other branches */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="More Locations"
            title={<>Other <span className="text-gradient-crimson">Branches</span></>}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {branches.filter((b) => b.id !== id).map((b, i) => (
              <ScrollReveal key={b.id} direction="up" delay={i * 100}>
                <Link to={`/branch/${b.id}`} className="glass rounded-2xl p-6 card-glow border border-gold-400/10 hover-lift block h-full">
                  <MapPin className="h-8 w-8 text-gold-400 mb-3" />
                  <h3 className="text-lg font-bold text-white mb-1">{b.name}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{b.address}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
