import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Shield, Clock, Users,
  Dumbbell, Sparkles, ChevronRight, Star, Quote, AlertTriangle,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { getFacilityDetailBySlug, facilityDetails, facilityIconMap } from '../data/facilityDetails';

export default function FacilityDetail() {
  const { slug } = useParams();
  const facility = getFacilityDetailBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeImage, setActiveImage] = useState(0);

  if (!facility) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Facility not found</h2>
          <Link to="/facilities" className="btn-gradient px-6 py-3 rounded-full text-white font-semibold inline-block">
            Back to Facilities
          </Link>
        </div>
      </div>
    );
  }

  const Icon = facilityIconMap[facility.icon] || Dumbbell;
  const otherFacilities = facilityDetails.filter((f) => f.slug !== facility.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        badge={`Facilities • ${facility.name}`}
        title={<><span className="text-gradient-gold">{facility.name}</span></>}
        subtitle={facility.tagline}
        bgImage={facility.heroImage}
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2 group">
            Join Now
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/facilities" className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            All Facilities
          </Link>
        </div>
      </PageHero>

      {/* Quick stats bar */}
      <section className="py-8 px-4 border-b border-gold-400/10">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="inline-flex p-3 rounded-xl glass mb-2">
              <Clock className="h-5 w-5 text-gold-400" />
            </div>
            <p className="text-white text-sm font-semibold">{facility.hours}</p>
            <p className="text-gray-500 text-xs">Operating Hours</p>
          </div>
          <div className="text-center">
            <div className="inline-flex p-3 rounded-xl glass mb-2">
              <Users className="h-5 w-5 text-gold-400" />
            </div>
            <p className="text-white text-sm font-semibold">{facility.capacity}</p>
            <p className="text-gray-500 text-xs">Capacity</p>
          </div>
          <div className="text-center">
            <div className="inline-flex p-3 rounded-xl glass mb-2">
              <Icon className="h-5 w-5 text-gold-400" />
            </div>
            <p className="text-white text-sm font-semibold">{facility.equipment.length} Items</p>
            <p className="text-gray-500 text-xs">Equipment</p>
          </div>
        </div>
      </section>

      {/* Overview + Gallery */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal direction="left">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="p-2.5 rounded-xl glass-strong">
                  <Icon className="h-6 w-6 text-gold-400" />
                </div>
                <span className="text-gold-400 text-sm font-semibold tracking-wider uppercase">Overview</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                A Premium <span className="text-gradient-gold">{facility.name}</span> Experience
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {facility.longDescription}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="rounded-3xl overflow-hidden border border-gold-400/10">
                <div className="relative h-80 img-zoom">
                  <img
                    src={facility.gallery[activeImage]}
                    alt={`${facility.name} view ${activeImage + 1}`}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
                </div>
                <div className="flex gap-2 p-3 glass">
                  {facility.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-1 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImage === i ? 'border-gold-400' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${i + 1}`} className="h-16 w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Equipment list */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Equipment
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                What You'll <span className="text-gradient-gold">Find Here</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {facility.equipment.map((item, i) => (
              <ScrollReveal key={item.name} direction="up" delay={(i % 2) * 100}>
                <div className="glass rounded-2xl p-5 border border-gold-400/10 hover-lift flex items-start gap-4">
                  <div className="p-3 rounded-xl glass-strong shrink-0">
                    <Dumbbell className="h-5 w-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{item.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + Safety */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Benefits */}
            <ScrollReveal direction="left">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="p-2.5 rounded-xl glass-strong">
                    <Sparkles className="h-5 w-5 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Key Benefits</h3>
                </div>
                <div className="space-y-3">
                  {facility.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                      <p className="text-gray-300 text-sm leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Safety */}
            <ScrollReveal direction="right">
              <div className="glass rounded-3xl p-8 border border-crimson-400/20 h-full">
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="p-2.5 rounded-xl glass-strong">
                    <Shield className="h-5 w-5 text-crimson-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Safety Guidelines</h3>
                </div>
                <div className="space-y-3">
                  {facility.safety.map((rule) => (
                    <div key={rule} className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-crimson-400 shrink-0 mt-0.5" />
                      <p className="text-gray-300 text-sm leading-relaxed">{rule}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Trainer recommendation */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal direction="scale">
            <div className="glass-strong rounded-3xl p-10 border border-gold-400/20">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1 text-center">
                  <div className="relative inline-block">
                    <img
                      src={facility.trainerRecommendation.image}
                      alt={facility.trainerRecommendation.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-gold-400/30"
                    />
                    <div className="absolute -bottom-2 -right-2 glass-strong p-2 rounded-full">
                      <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <Quote className="h-8 w-8 text-gold-400/30 mb-4" />
                  <p className="text-gray-200 text-lg leading-relaxed italic mb-4">
                    "{facility.trainerRecommendation.quote}"
                  </p>
                  <p className="text-white font-semibold">{facility.trainerRecommendation.name}</p>
                  <p className="text-gold-400 text-sm">{facility.trainerRecommendation.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Common <span className="text-gradient-gold">Questions</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {facility.faqs.map((faq, i) => (
              <ScrollReveal key={i} direction="up" delay={i * 80}>
                <div className="glass rounded-xl border border-gold-400/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="text-white font-semibold text-sm">{faq.q}</span>
                    <ChevronRight className={`h-5 w-5 text-gold-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                  </button>
                  <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                    <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <ScrollReveal direction="scale">
          <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-12 text-center border border-gold-400/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to <span className="text-gradient-gold">Experience</span> {facility.name}?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Book a free tour today and see our {facility.name} in person at any of our Hyderabad branches.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-gradient px-10 py-4 rounded-full text-white font-semibold text-lg inline-flex items-center justify-center gap-2 group">
                Book a Free Tour
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/membership" className="px-10 py-4 rounded-full glass text-white font-semibold text-lg border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center">
                View Membership Plans
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Other facilities */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Explore More
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Other <span className="text-gradient-crimson">Facilities</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {otherFacilities.map((f, i) => {
              const OtherIcon = facilityIconMap[f.icon] || Dumbbell;
              return (
                <ScrollReveal key={f.slug} direction="up" delay={i * 120}>
                  <Link
                    to={`/facilities/${f.slug}`}
                    className="group relative rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-72 block"
                  >
                    <img
                      src={f.heroImage}
                      alt={f.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/20" />
                    <div className="absolute top-4 left-4">
                      <div className="p-2.5 rounded-xl glass-strong">
                        <OtherIcon className="h-6 w-6 text-gold-400" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-1">{f.name}</h3>
                      <p className="text-gray-300 text-sm">{f.tagline}</p>
                      <div className="mt-3 inline-flex items-center gap-1 text-gold-400 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
