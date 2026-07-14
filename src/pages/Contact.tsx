import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { branches as fallbackBranches } from '../data/content';
import { useContent, submitContact } from '../api/hooks';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { data: branches } = useContent('branches', 'branches', fallbackBranches);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      await submitContact(form);
      setSent(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    } catch {
      setSubmitError('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        badge="Get in Touch"
        title={<>Contact <span className="text-gradient-crimson">Us</span></>}
        subtitle="We'd love to hear from you. Reach out for any queries, tours, or membership info."
        bgImage="https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      {/* Contact info cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { Icon: MapPin, title: 'Visit Us', value: 'Jubilee Hills, Hyderabad, 500033' },
              { Icon: Phone, title: 'Call Us', value: '+91 98765 43210' },
              { Icon: Mail, title: 'Email Us', value: 'info@fitspherepro.in' },
              { Icon: Clock, title: 'Working Hours', value: '5:00 AM - 11:00 PM Daily' },
            ].map(({ Icon, title, value }, i) => (
              <ScrollReveal key={title} direction="up" delay={i * 100}>
                <div className="glass rounded-2xl p-6 card-glow border border-gold-400/10 hover-lift text-center">
                  <div className="inline-flex p-3 rounded-xl glass mb-4">
                    <Icon className="h-7 w-7 text-gold-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-1">{title}</h3>
                  <p className="text-gray-400 text-sm">{value}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <ScrollReveal direction="left">
              <div className="glass rounded-3xl p-8 border border-gold-400/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl glass">
                    <MessageSquare className="h-6 w-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>
                </div>

                {sent && (
                  <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-2 animate-fade-in">
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                    <p className="text-green-400 text-sm">Message sent! We'll get back to you soon.</p>
                  </div>
                )}

                {submitError && (
                  <div className="mb-6 p-4 rounded-xl bg-crimson-400/10 border border-crimson-400/30 flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-crimson-400" />
                    <p className="text-crimson-400 text-sm">{submitError}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gradient w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal direction="right">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                <h3 className="text-xl font-bold text-white mb-6">Find Us on the Map</h3>
                <div className="rounded-2xl overflow-hidden border border-gold-400/10 h-80">
                  <iframe
                    title="FitSphere Pro Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.6!2d78.4071!3d17.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTcnMjYnNTcuMCJOIDc4wrAyMScyNS40IkU!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(0.3) invert(0.9)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Branch quick list */}
                <div className="mt-6 space-y-3">
                  {branches.map((branch) => (
                    <a
                      key={branch.id}
                      href={`/branch/${branch.id}`}
                      className="flex items-center gap-3 glass rounded-xl p-3 hover:border-gold-400/30 border border-gold-400/10 transition-all"
                    >
                      <MapPin className="h-5 w-5 text-gold-400 shrink-0" />
                      <div>
                        <p className="text-white text-sm font-medium">{branch.name}</p>
                        <p className="text-gray-400 text-xs">{branch.phone}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
