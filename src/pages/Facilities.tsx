import { Link } from 'react-router-dom';
import {
  HeartPulse, Dumbbell, Flame, Flower2, Music, Waves, Thermometer,
  Lock, ShowerHead, Car, Wifi, Coffee, Package, ArrowRight, ArrowUpRight,
  Clock, Users, Sparkles,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { facilities as fallbackFacilities } from '../data/content';
import { facilityDetails, facilityIconMap } from '../data/facilityDetails';
import { useContent } from '../api/hooks';

export default function Facilities() {
  const { data: facilities } = useContent('facilities', 'facilities', fallbackFacilities);

  return (
    <div>
      <PageHero
        badge="World-Class Facilities"
        title={<>Premium <span className="text-gradient-gold">Facilities</span></>}
        subtitle="13 dedicated zones designed for every aspect of your fitness journey. Explore each one in detail."
        bgImage="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <Link to="/register" className="btn-gradient px-8 py-4 rounded-full text-white font-semibold inline-flex items-center gap-2 group">
          Book a Free Tour
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </PageHero>

      {/* Stats bar */}
      <section className="py-8 px-4 border-b border-gold-400/10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { Icon: Sparkles, value: '13', label: 'Dedicated Zones' },
            { Icon: Dumbbell, value: '100+', label: 'Equipment Units' },
            { Icon: Clock, value: '18 hrs', label: 'Open Daily' },
            { Icon: Users, value: '5,200+', label: 'Active Members' },
          ].map(({ Icon, value, label }) => (
            <div key={label} className="text-center">
              <div className="inline-flex p-3 rounded-xl glass mb-2">
                <Icon className="h-5 w-5 text-gold-400" />
              </div>
              <p className="text-white text-xl font-bold">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Facility cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, i) => {
              const detail = facilityDetails.find((d) => d.name === facility.name);
              const slug = detail?.slug || facility.name.toLowerCase().replace(/\s+/g, '-');
              const Icon = facilityIconMap[facility.icon] || Dumbbell;
              return (
                <ScrollReveal key={facility.name} direction="up" delay={(i % 3) * 100}>
                  <Link
                    to={`/facilities/${slug}`}
                    className="group relative rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-80 block"
                  >
                    <img
                      src={facility.image}
                      alt={facility.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
                    <div className="absolute top-4 left-4">
                      <div className="p-2.5 rounded-xl glass-strong">
                        <Icon className="h-6 w-6 text-gold-400" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 p-2 rounded-xl glass-strong opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="h-5 w-5 text-gold-400" />
                    </div>
                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{facility.name}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">{facility.desc}</p>
                      <div className="mt-3 inline-flex items-center gap-1 text-gold-400 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        View Details <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <ScrollReveal direction="scale">
          <div className="text-center">
            <div className="glass-strong rounded-3xl p-10 max-w-3xl mx-auto border border-gold-400/20">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Experience It <span className="text-gradient-gold">In Person</span>
              </h2>
              <p className="text-gray-400 mb-6">
                Book a free tour of any of our Hyderabad branches today and explore all 13 facilities.
              </p>
              <Link to="/register" className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center gap-2 group">
                Book a Free Tour
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
