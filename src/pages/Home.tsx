import { Link } from 'react-router-dom';
import {
  ArrowRight, Users, Award, Star, Quote,
  ChevronRight, Zap, Target, TrendingUp, Clock, MapPin,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { useCountUp } from '../hooks/useCountUp';
import { stats as fallbackStats, membershipPlans as fallbackPlans, facilities as fallbackFacilities, trainers as fallbackTrainers, galleryImages as fallbackGallery, testimonials as fallbackTestimonials, branches as fallbackBranches } from '../data/content';
import { useContent } from '../api/hooks';
import type { Stat } from '../api/types';

const heroPhrases = [
  'Transform Your Body',
  'Elevate Your Mind',
  'Ignite Your Passion',
  'Conquer Your Goals',
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <ScrollReveal direction="scale" delay={index * 100}>
      <div className="glass rounded-2xl p-6 text-center card-glow border border-gold-400/10">
        <span ref={ref} className="text-4xl md:text-5xl font-bold text-gradient-gold">
          {value.toLocaleString()}{stat.suffix}
        </span>
        <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
      </div>
    </ScrollReveal>
  );
}

export default function Home() {
  const typed = useTypingEffect(heroPhrases);
  const { data: stats } = useContent<Stat>('stats', 'stats', fallbackStats.map((s, i) => ({ id: i, label: s.label, value: s.value, suffix: s.suffix })));
  const { data: membershipPlans } = useContent('plans', 'membership_plans', fallbackPlans);
  const { data: facilities } = useContent('facilities', 'facilities', fallbackFacilities);
  const { data: trainers } = useContent('trainers', 'trainers', fallbackTrainers);
  const { data: galleryImages } = useContent('gallery', 'gallery_images', fallbackGallery);
  const { data: testimonials } = useContent('testimonials', 'testimonials', fallbackTestimonials);
  const { data: branches } = useContent('branches', 'branches', fallbackBranches);

  return (
    <div className="overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center hero-bg"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
        />
        <div className="absolute inset-0 bg-hero-overlay" />

        {/* Floating accent shapes */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-crimson-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <ScrollReveal direction="up">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6">
              Hyderabad's #1 Premium Fitness Destination
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-4">
              <span className="text-gradient-gold">FitSphere</span> Pro
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <div className="h-12 md:h-16 flex items-center justify-center mb-6">
              <span className="text-2xl md:text-4xl font-semibold text-white">
                {typed}
                <span className="typing-cursor" />
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
              World-class equipment, certified trainers, and a community that pushes you to be your best.
              Your transformation starts here.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-gradient px-8 py-4 rounded-full text-white font-semibold text-lg inline-flex items-center justify-center gap-2 group">
                Start Your Journey
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/membership" className="px-8 py-4 rounded-full glass text-white font-semibold text-lg border border-gold-400/30 hover:border-gold-400 transition-all hover-lift inline-flex items-center justify-center gap-2">
                Explore Plans
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold-400/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="img-zoom rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="FitSphere Pro gym interior"
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-6 shadow-2xl hidden md:block">
                <div className="flex items-center gap-3">
                  <Award className="h-10 w-10 text-gold-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">15+ Years</p>
                    <p className="text-gray-400 text-sm">of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                About FitSphere Pro
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                More Than a Gym.<br />A <span className="text-gradient-gold">Lifestyle.</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                FitSphere Pro isn't just about lifting weights — it's about lifting lives. We've built
                Hyderabad's most comprehensive fitness ecosystem across four premium branches, combining
                cutting-edge equipment, expert coaching, and a thriving community.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { Icon: Zap, label: 'State-of-the-art Equipment' },
                  { Icon: Users, label: 'Supportive Community' },
                  { Icon: Target, label: 'Personalized Goals' },
                  { Icon: TrendingUp, label: 'Proven Results' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="p-2 rounded-lg glass">
                      <Icon className="h-5 w-5 text-gold-400" />
                    </div>
                    <span className="text-gray-300 text-sm">{label}</span>
                  </div>
                ))}
              </div>
              <Link to="/facilities" className="btn-gold px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                Discover More
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== MEMBERSHIP PREVIEW ===== */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Membership Plans
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Choose the <span className="text-gradient-gold">Perfect Plan</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Flexible memberships designed to fit your goals and budget.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {membershipPlans.map((plan, i) => (
              <ScrollReveal key={plan.name} direction="up" delay={i * 150}>
                <div className={`relative glass rounded-2xl p-8 card-glow border ${plan.popular ? 'border-gold-400/50' : 'border-gold-400/10'} hover-lift h-full flex flex-col`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 btn-gradient text-white text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gradient-gold">₹{plan.price}</span>
                    <span className="text-gray-400 text-sm">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-gray-300 text-sm">
                        <ChevronRight className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/membership"
                    className={`block text-center py-3 rounded-full font-semibold transition-all ${plan.popular ? 'btn-gradient text-white' : 'glass text-gold-400 border border-gold-400/30 hover:border-gold-400'}`}
                  >
                    View Details
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/membership" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                Explore All Memberships
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FACILITIES PREVIEW ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                World-Class Facilities
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Everything You Need to <span className="text-gradient-crimson">Succeed</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                From cardio to CrossFit, steam to sauna — we've got it all.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.slice(0, 6).map((facility, i) => (
              <ScrollReveal key={facility.name} direction="up" delay={i * 100}>
                <div className="group relative rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-64">
                  <img src={facility.image} alt={facility.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{facility.name}</h3>
                    <p className="text-gray-300 text-sm line-clamp-2">{facility.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/facilities" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                View All Facilities
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TRAINERS PREVIEW ===== */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Meet the Experts
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Certified <span className="text-gradient-gold">Trainers</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Learn from the best in the business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.slice(0, 3).map((trainer, i) => (
              <ScrollReveal key={trainer.name} direction="up" delay={i * 150}>
                <div className="glass rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift">
                  <div className="img-zoom relative h-72">
                    <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-3 right-3 glass-strong px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3 text-gold-400 fill-gold-400" />
                      <span className="text-xs font-bold text-white">{trainer.rating}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                    <p className="text-gold-400 text-sm mb-2">{trainer.role}</p>
                    <p className="text-gray-400 text-sm mb-4">{trainer.specialization} • {trainer.experience}</p>
                    <Link to="/trainers" className="text-gold-400 text-sm font-semibold inline-flex items-center gap-1 group">
                      View Profile
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/trainers" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                Meet All Trainers
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Gallery
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                A Glimpse <span className="text-gradient-crimson">Inside</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.slice(0, 8).map((img, i) => (
              <ScrollReveal key={i} direction="scale" delay={i * 80}>
                <Link to="/gallery" className="group relative rounded-xl overflow-hidden h-48 block img-zoom border border-gold-400/10">
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-semibold">{img.title}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/gallery" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                View Full Gallery
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS PREVIEW ===== */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Success Stories
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                What Our <span className="text-gradient-gold">Members Say</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <ScrollReveal key={t.name} direction="up" delay={i * 150}>
                <div className="glass rounded-2xl p-6 card-glow border border-gold-400/10 h-full flex flex-col">
                  <Quote className="h-8 w-8 text-gold-400 mb-4" />
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-gold-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/testimonials" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                Read More Stories
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CONTACT PREVIEW ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
                Visit Us
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Find Your <span className="text-gradient-crimson">Nearest Branch</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {branches.map((branch, i) => (
              <ScrollReveal key={branch.id} direction="up" delay={i * 100}>
                <Link to={`/branch/${branch.id}`} className="glass rounded-2xl p-6 card-glow border border-gold-400/10 hover-lift block h-full">
                  <MapPin className="h-8 w-8 text-gold-400 mb-3" />
                  <h3 className="text-lg font-bold text-white mb-1">{branch.name}</h3>
                  <p className="text-gray-400 text-sm mb-2 line-clamp-2">{branch.address}</p>
                  <p className="text-gold-400 text-xs flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {branch.hours}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-10">
              <Link to="/contact" className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 group">
                Contact Us
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 px-4">
        <ScrollReveal direction="scale">
          <div className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1600)' }} />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-crimson-900/60" />
            <div className="relative p-12 md:p-20 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to <span className="text-gradient-gold">Transform?</span>
              </h2>
              <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto">
                Join 5,000+ members who've already changed their lives. Your first step starts today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-gradient px-8 py-4 rounded-full text-white font-semibold text-lg inline-flex items-center justify-center gap-2 group">
                  Register Now
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/bmi" className="px-8 py-4 rounded-full glass text-white font-semibold text-lg border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center gap-2">
                  Calculate Your BMI
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
