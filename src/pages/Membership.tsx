import { Link } from 'react-router-dom';
import { Check, X, ChevronRight, Crown, Sparkles, Shield, Download, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { membershipPlans as fallbackPlans, comparisonFeatures, faqs as fallbackFaqs } from '../data/content';
import { useState } from 'react';
import { useContent } from '../api/hooks';
import type { Faq } from '../api/types';

export default function Membership() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { data: membershipPlans } = useContent('plans', 'membership_plans', fallbackPlans);
  const { data: faqs } = useContent<Faq>('faqs', 'faqs', fallbackFaqs.map(f => ({ id: 0, question: f.q, answer: f.a })));

  const membershipFaqs = faqs.slice(0, 5);

  return (
    <div>
      <PageHero
        badge="Membership Plans"
        title={<>Choose Your <span className="text-gradient-gold">Membership</span></>}
        subtitle="Flexible plans designed for every fitness journey. No hidden fees, no lock-in — just results."
        bgImage="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <Link to="/register" className="btn-gradient px-8 py-4 rounded-full text-white font-semibold inline-flex items-center gap-2 group">
          Join Now
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </PageHero>

      {/* Pricing Cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Pricing"
            title={<>Transparent <span className="text-gradient-gold">Pricing</span></>}
            subtitle="Choose the plan that fits your goals. Cancel anytime."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {membershipPlans.map((plan, i) => (
              <ScrollReveal key={plan.name} direction="up" delay={i * 150}>
                <div className={`relative glass rounded-3xl p-8 card-glow border ${plan.popular ? 'border-gold-400/60 shadow-2xl scale-105' : 'border-gold-400/10'} hover-lift h-full flex flex-col`}>
                  {plan.popular && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 btn-gradient text-white text-xs font-bold px-5 py-1.5 rounded-full whitespace-nowrap">
                      MOST POPULAR
                    </span>
                  )}
                  <div className="mb-6">
                    {plan.name === 'Elite' ? (
                      <Crown className="h-10 w-10 text-gold-400 mb-3" />
                    ) : plan.name === 'Pro' ? (
                      <Sparkles className="h-10 w-10 text-crimson-400 mb-3" />
                    ) : (
                      <Shield className="h-10 w-10 text-gray-300 mb-3" />
                    )}
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  </div>
                  <div className="mb-6 pb-6 border-b border-gold-400/10">
                    <span className="text-5xl font-bold text-gradient-gold">₹{plan.price}</span>
                    <span className="text-gray-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-gray-300 text-sm">
                        <div className="p-1 rounded-full bg-gold-400/20 shrink-0 mt-0.5">
                          <Check className="h-3 w-3 text-gold-400" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`block text-center py-3.5 rounded-full font-semibold transition-all ${plan.popular ? 'btn-gradient text-white' : 'glass text-gold-400 border border-gold-400/30 hover:border-gold-400'}`}
                  >
                    Choose {plan.name}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Why Join"
            title={<>Membership <span className="text-gradient-crimson">Benefits</span></>}
            subtitle="More than just gym access — a complete fitness ecosystem."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Crown, title: 'Premium Access', desc: 'All branches, all equipment, all hours.' },
              { Icon: Sparkles, title: 'Expert Coaching', desc: 'Certified trainers at your service.' },
              { Icon: Shield, title: 'No Lock-in', desc: 'Month-to-month flexibility, cancel anytime.' },
              { Icon: Download, title: 'Free Brochure', desc: 'Download our membership guide.' },
            ].map(({ Icon, title, desc }, i) => (
              <ScrollReveal key={title} direction="up" delay={i * 100}>
                <div className="glass rounded-2xl p-6 card-glow border border-gold-400/10 hover-lift text-center">
                  <div className="inline-flex p-3 rounded-xl glass mb-4">
                    <Icon className="h-8 w-8 text-gold-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                  <p className="text-gray-400 text-sm">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal direction="up">
            <div className="text-center mt-8">
              <a
                href="/FitSphere-Pro-Membership-Brochure.pdf"
                download
                className="btn-gold px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Membership Brochure (PDF)
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            badge="Compare"
            title={<>Plan <span className="text-gradient-gold">Comparison</span></>}
            subtitle="See exactly what each plan includes."
          />
          <ScrollReveal direction="up">
            <div className="glass rounded-2xl overflow-hidden border border-gold-400/10">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold-400/20">
                      <th className="text-left p-4 text-gold-400 font-semibold text-sm uppercase tracking-wider">Feature</th>
                      <th className="p-4 text-center text-white font-bold">Starter</th>
                      <th className="p-4 text-center text-gold-400 font-bold bg-gold-400/5">Pro</th>
                      <th className="p-4 text-center text-white font-bold">Elite</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row, i) => (
                      <tr key={row.feature} className={`border-b border-gold-400/5 ${i % 2 === 0 ? 'bg-ink-900/30' : ''}`}>
                        <td className="p-4 text-gray-300 text-sm">{row.feature}</td>
                        <td className="p-4 text-center">
                          {row.starter === true ? (
                            <Check className="h-5 w-5 text-green-400 mx-auto" />
                          ) : row.starter === false ? (
                            <X className="h-5 w-5 text-gray-600 mx-auto" />
                          ) : (
                            <span className="text-gray-300 text-sm">{row.starter}</span>
                          )}
                        </td>
                        <td className="p-4 text-center bg-gold-400/5">
                          {row.pro === true ? (
                            <Check className="h-5 w-5 text-green-400 mx-auto" />
                          ) : row.pro === false ? (
                            <X className="h-5 w-5 text-gray-600 mx-auto" />
                          ) : (
                            <span className="text-gold-400 text-sm font-semibold">{row.pro}</span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {row.elite === true ? (
                            <Check className="h-5 w-5 text-green-400 mx-auto" />
                          ) : row.elite === false ? (
                            <X className="h-5 w-5 text-gray-600 mx-auto" />
                          ) : (
                            <span className="text-gray-300 text-sm">{row.elite}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td className="p-4" />
                      <td className="p-4 text-center text-2xl font-bold text-white">₹1,999</td>
                      <td className="p-4 text-center bg-gold-400/5">
                        <span className="text-2xl font-bold text-gradient-gold">₹3,499</span>
                      </td>
                      <td className="p-4 text-center text-2xl font-bold text-white">₹5,999</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Membership FAQ */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            badge="Membership FAQ"
            title={<>Got <span className="text-gradient-crimson">Questions?</span></>}
          />
          <div className="space-y-4">
            {membershipFaqs.map((faq, i) => (
              <ScrollReveal key={i} direction="up" delay={i * 80}>
                <div className="glass rounded-xl border border-gold-400/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="text-white font-semibold text-sm">{faq.question}</span>
                    <ChevronRight className={`h-5 w-5 text-gold-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                  </button>
                  <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                    <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 px-4">
        <ScrollReveal direction="scale">
          <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-12 text-center border border-gold-400/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to <span className="text-gradient-gold">Get Started?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join today and get your first month at 50% off.
            </p>
            <Link to="/register" className="btn-gradient px-10 py-4 rounded-full text-white font-semibold text-lg inline-flex items-center gap-2 group">
              Join Membership
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
