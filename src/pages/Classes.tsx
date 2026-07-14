import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, BarChart3, User, Calendar, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { classes as fallbackClasses } from '../data/content';
import { useContent } from '../api/hooks';

const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const difficultyColors: Record<string, string> = {
  Beginner: 'text-green-400 bg-green-400/10',
  Intermediate: 'text-yellow-400 bg-yellow-400/10',
  Advanced: 'text-crimson-400 bg-crimson-400/10',
};

export default function Classes() {
  const [filter, setFilter] = useState('All');
  const { data: classes } = useContent('classes', 'classes', fallbackClasses);
  const filtered = filter === 'All' ? classes : classes.filter((c) => c.day === filter);

  return (
    <div>
      <PageHero
        badge="Class Schedule"
        title={<>Fitness <span className="text-gradient-crimson">Classes</span></>}
        subtitle="From yoga to HIIT, boxing to Zumba — find your perfect class."
        bgImage="https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      {/* Filter */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setFilter(day)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === day
                    ? 'btn-gradient text-white'
                    : 'glass text-gray-300 hover:text-gold-400 border border-gold-400/10'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Class cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cls, i) => (
              <ScrollReveal key={`${cls.name}-${cls.day}-${i}`} direction="up" delay={(i % 3) * 100}>
                <div className="glass rounded-2xl overflow-hidden card-glow border border-gold-400/10 hover-lift h-full flex flex-col">
                  <div className="img-zoom relative h-48">
                    <img src={cls.image} alt={cls.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 to-transparent" />
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[cls.difficulty]}`}>
                      {cls.difficulty}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2">{cls.name}</h3>
                    <p className="text-gray-400 text-sm mb-4 flex-1">{cls.description}</p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <Calendar className="h-4 w-4 text-gold-400" />
                        <span>{cls.day} at {cls.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <Clock className="h-4 w-4 text-gold-400" />
                        <span>{cls.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <User className="h-4 w-4 text-gold-400" />
                        <span>{cls.trainer}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <BarChart3 className="h-4 w-4 text-gold-400" />
                        <span>{cls.difficulty} level</span>
                      </div>
                    </div>
                    <Link
                      to="/register"
                      className="btn-gradient w-full py-2.5 rounded-full text-white font-semibold text-sm inline-flex items-center justify-center gap-2 group"
                    >
                      Book Class
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-10">No classes on this day.</p>
          )}
        </div>
      </section>

      {/* Weekly schedule table */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-ink-900/50 to-transparent">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            badge="Full Schedule"
            title={<>Weekly <span className="text-gradient-gold">Schedule</span></>}
            subtitle="All classes at a glance."
          />
          <ScrollReveal direction="up">
            <div className="glass rounded-2xl overflow-hidden border border-gold-400/10">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gold-400/20">
                      <th className="text-left p-4 text-gold-400 font-semibold text-sm uppercase">Class</th>
                      <th className="p-4 text-gold-400 font-semibold text-sm uppercase">Day</th>
                      <th className="p-4 text-gold-400 font-semibold text-sm uppercase">Time</th>
                      <th className="p-4 text-gold-400 font-semibold text-sm uppercase hidden md:table-cell">Duration</th>
                      <th className="p-4 text-gold-400 font-semibold text-sm uppercase hidden md:table-cell">Trainer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map((cls, i) => (
                      <tr key={i} className={`border-b border-gold-400/5 ${i % 2 === 0 ? 'bg-ink-900/30' : ''}`}>
                        <td className="p-4 text-white font-medium text-sm">{cls.name}</td>
                        <td className="p-4 text-center text-gray-300 text-sm">{cls.day}</td>
                        <td className="p-4 text-center text-gold-400 text-sm font-semibold">{cls.time}</td>
                        <td className="p-4 text-center text-gray-300 text-sm hidden md:table-cell">{cls.duration}</td>
                        <td className="p-4 text-center text-gray-300 text-sm hidden md:table-cell">{cls.trainer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
