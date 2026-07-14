import { useState } from 'react';
import { Calculator, Heart, Activity, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';

interface BMIResult {
  value: number;
  category: string;
  color: string;
  bgColor: string;
  tips: string[];
}

export default function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState('');

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) {
      setError('Please enter valid height and weight.');
      setResult(null);
      return;
    }
    setError('');
    const meters = h / 100;
    const bmi = w / (meters * meters);
    const rounded = Math.round(bmi * 10) / 10;

    let category = '';
    let color = '';
    let bgColor = '';
    let tips: string[] = [];

    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-400';
      bgColor = 'from-blue-500/20 to-blue-600/10';
      tips = [
        'Increase calorie intake with nutrient-dense foods',
        'Include protein-rich foods in every meal',
        'Add strength training to build muscle mass',
        'Consult our nutrition coach for a personalized plan',
      ];
    } else if (bmi < 25) {
      category = 'Normal Weight';
      color = 'text-green-400';
      bgColor = 'from-green-500/20 to-green-600/10';
      tips = [
        'Maintain your current activity level',
        'Keep a balanced diet with plenty of vegetables',
        'Stay hydrated and get adequate sleep',
        'Continue regular exercise 3-5 times per week',
      ];
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-400';
      bgColor = 'from-yellow-500/20 to-yellow-600/10';
      tips = [
        'Aim for 150+ minutes of cardio per week',
        'Reduce processed foods and sugar intake',
        'Try our HIIT classes for efficient calorie burn',
        'Book a consultation with our nutrition coach',
      ];
    } else {
      category = 'Obese';
      color = 'text-crimson-400';
      bgColor = 'from-crimson-500/20 to-crimson-600/10';
      tips = [
        'Start with low-impact exercises like walking or swimming',
        'Focus on a calorie-controlled diet',
        'Consult a healthcare provider before starting',
        'Our personal trainers can create a safe plan for you',
      ];
    }

    setResult({ value: rounded, category, color, bgColor, tips });
  };

  const reset = () => {
    setHeight('');
    setWeight('');
    setResult(null);
    setError('');
  };

  return (
    <div>
      <PageHero
        badge="Health Tools"
        title={<>BMI <span className="text-gradient-gold">Calculator</span></>}
        subtitle="Know your Body Mass Index and get personalized health tips."
        bgImage="https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Calculator form */}
            <ScrollReveal direction="left">
              <div className="glass rounded-3xl p-8 border border-gold-400/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl glass">
                    <Calculator className="h-6 w-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Enter Your Details</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Height (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="e.g. 175"
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="e.g. 70"
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
                    />
                  </div>

                  {error && (
                    <p className="text-crimson-400 text-sm flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" /> {error}
                    </p>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={calculate}
                      className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
                    >
                      <Calculator className="h-5 w-5" />
                      Calculate BMI
                    </button>
                    <button
                      onClick={reset}
                      className="px-5 py-3 rounded-xl glass text-gray-300 hover:text-gold-400 transition-all border border-gold-400/10"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* BMI scale */}
                <div className="mt-8">
                  <p className="text-gray-400 text-xs mb-2">BMI Scale:</p>
                  <div className="flex h-3 rounded-full overflow-hidden">
                    <div className="flex-1 bg-blue-500" title="Underweight" />
                    <div className="flex-[1.5] bg-green-500" title="Normal" />
                    <div className="flex-1 bg-yellow-500" title="Overweight" />
                    <div className="flex-1 bg-crimson-500" title="Obese" />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>&lt;18.5</span>
                    <span>18.5-24.9</span>
                    <span>25-29.9</span>
                    <span>30+</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Result */}
            <ScrollReveal direction="right">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                {result ? (
                  <div className="animate-bounce-in">
                    <div className={`bg-gradient-to-br ${result.bgColor} rounded-2xl p-8 text-center mb-6`}>
                      <p className="text-gray-400 text-sm mb-2">Your BMI</p>
                      <p className={`text-6xl font-bold ${result.color}`}>{result.value}</p>
                      <p className={`text-lg font-semibold ${result.color} mt-2`}>{result.category}</p>
                    </div>

                    <div>
                      <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Heart className="h-5 w-5 text-gold-400" />
                        Health Tips
                      </h4>
                      <ul className="space-y-2">
                        {result.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center py-20">
                    <Activity className="h-16 w-16 text-gold-400/30 mb-4" />
                    <p className="text-gray-500">Enter your details to see your BMI result and personalized health tips.</p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Info cards */}
          <div className="grid sm:grid-cols-3 gap-6 mt-12">
            {[
              { Icon: TrendingUp, title: 'Track Progress', desc: 'Check your BMI regularly to monitor your fitness journey.' },
              { Icon: Heart, title: 'Stay Healthy', desc: 'BMI is a key indicator of overall health and wellness.' },
              { Icon: Activity, title: 'Take Action', desc: 'Use your results to set realistic fitness goals.' },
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
        </div>
      </section>
    </div>
  );
}
