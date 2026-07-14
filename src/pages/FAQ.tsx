import { useState } from 'react';
import { ChevronRight, Search, HelpCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { faqs as fallbackFaqs } from '../data/content';
import { useContent } from '../api/hooks';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');
  const { data: faqs } = useContent('faqs', 'faqs', fallbackFaqs.map(f => ({ ...f, question: f.q, answer: f.a })));

  const filtered = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHero
        badge="FAQ"
        title={<>Frequently Asked <span className="text-gradient-gold">Questions</span></>}
        subtitle="Everything you need to know about FitSphere Pro. Can't find an answer? Contact us."
        bgImage="https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Search */}
          <ScrollReveal direction="up">
            <div className="relative mb-10">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search FAQ"
                className="w-full pl-12 pr-4 py-3.5 rounded-full glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
              />
            </div>
          </ScrollReveal>

          {/* Accordion */}
          <div className="space-y-4">
            {filtered.map((faq, i) => (
              <ScrollReveal key={i} direction="up" delay={(i % 5) * 60}>
                <div className="glass rounded-xl border border-gold-400/10 overflow-hidden card-glow">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-ink-900/30 transition-colors"
                  >
                    <span className="text-white font-semibold text-sm flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-gold-400 shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronRight
                      className={`h-5 w-5 text-gold-400 shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-90' : ''}`}
                    />
                  </button>
                  <div className={`accordion-content ${openIndex === i ? 'open' : ''}`}>
                    <p className="px-5 pb-5 pl-13 text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-10">No questions match your search.</p>
          )}

          {/* Still have questions */}
          <ScrollReveal direction="up">
            <div className="mt-12 glass-strong rounded-2xl p-8 text-center border border-gold-400/20">
              <h3 className="text-xl font-bold text-white mb-2">Still Have Questions?</h3>
              <p className="text-gray-400 text-sm mb-4">Our team is here to help you 24/7.</p>
              <a
                href="/contact"
                className="btn-gradient px-6 py-3 rounded-full text-white font-semibold inline-block"
              >
                Contact Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
