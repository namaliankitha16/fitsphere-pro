import { Link } from 'react-router-dom';
import { Star, Award, Briefcase, Clock, ArrowRight, Calendar } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { trainers as fallbackTrainers } from '../data/content';
import { useContent } from '../api/hooks';

export default function Trainers() {
  const { data: trainers } = useContent('trainers', 'trainers', fallbackTrainers);
  return (
    <div>
      <PageHero
        badge="Our Experts"
        title={<>Certified <span className="text-gradient-gold">Trainers</span></>}
        subtitle="Learn from Hyderabad's most experienced and certified fitness professionals."
        bgImage="https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, i) => (
              <ScrollReveal key={trainer.name} direction="up" delay={(i % 3) * 120}>
                <div className="glass rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-full flex flex-col">
                  {/* Image */}
                  <div className="img-zoom relative h-80">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 glass-strong px-3 py-1.5 rounded-full flex items-center gap-1.5">
                      <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
                      <span className="text-sm font-bold text-white">{trainer.rating}</span>
                      <span className="text-gray-400 text-xs">({trainer.reviews})</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink-950 to-transparent">
                      <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                      <p className="text-gold-400 text-sm">{trainer.role}</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="space-y-3 mb-6 flex-1">
                      <div className="flex items-center gap-3 text-gray-300 text-sm">
                        <Clock className="h-4 w-4 text-gold-400 shrink-0" />
                        <span><strong className="text-white">{trainer.experience}</strong> of experience</span>
                      </div>
                      <div className="flex items-start gap-3 text-gray-300 text-sm">
                        <Briefcase className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium mb-1">{trainer.specialization}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 text-gray-300 text-sm">
                        <Award className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Certifications:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {trainer.certifications.map((cert: string) => (
                              <span key={cert} className="px-2 py-0.5 rounded-full glass text-gold-400 text-xs">
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/register"
                      className="btn-gradient w-full py-3 rounded-full text-white font-semibold text-sm inline-flex items-center justify-center gap-2 group"
                    >
                      <Calendar className="h-4 w-4" />
                      Book a Session
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
