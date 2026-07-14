import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, CheckCircle2, AlertCircle, ArrowRight, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { branches as fallbackBranches, membershipPlans as fallbackPlans } from '../data/content';
import { useContent, submitRegistration } from '../api/hooks';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  branch: string;
  plan: string;
  goal: string;
  timing: string;
  medical: string;
  message: string;
}

const initialForm: FormData = {
  fullName: '', email: '', phone: '', age: '', gender: '', branch: '',
  plan: '', goal: '', timing: '', medical: '', message: '',
};

export default function Register() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { data: branches } = useContent('branches', 'branches', fallbackBranches);
  const { data: membershipPlans } = useContent('plans', 'membership_plans', fallbackPlans);

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Required';
    else if (!/^\+?[\d\s-]{10,15}$/.test(form.phone)) e.phone = 'Invalid phone';
    if (!form.age) e.age = 'Required';
    else if (parseInt(form.age) < 12 || parseInt(form.age) > 100) e.age = 'Age must be 12-100';
    if (!form.gender) e.gender = 'Required';
    if (!form.branch) e.branch = 'Required';
    if (!form.plan) e.plan = 'Required';
    if (!form.goal) e.goal = 'Required';
    if (!form.timing) e.timing = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitting(true);
      try {
        await submitRegistration({
          full_name: form.fullName,
          email: form.email,
          phone: form.phone,
          age: form.age ? parseInt(form.age) : null,
          gender: form.gender || null,
          branch: form.branch || null,
          plan: form.plan || null,
          goal: form.goal || null,
          timing: form.timing || null,
          medical: form.medical || null,
          message: form.message || null,
        });
        setSubmitted(true);
      } catch {
        setErrors({ fullName: 'Failed to submit. Please try again.' });
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  if (submitted) {
    return (
      <div>
        <PageHero
          badge="Registration"
          title={<>Registration <span className="text-gradient-gold">Complete</span></>}
          bgImage="https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1920"
        />
        <section className="py-20 px-4">
          <ScrollReveal direction="scale">
            <div className="max-w-2xl mx-auto glass-strong rounded-3xl p-10 text-center border border-gold-400/20">
              <div className="inline-flex p-5 rounded-full bg-green-500/20 mb-6">
                <CheckCircle2 className="h-16 w-16 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Welcome to FitSphere Pro!</h2>
              <p className="text-gray-400 text-lg mb-2">
                Thank you, <span className="text-gold-400 font-semibold">{form.fullName}</span>!
              </p>
              <p className="text-gray-400 mb-8">
                Your registration for the <span className="text-gold-400">{form.plan}</span> plan at our{' '}
                <span className="text-gold-400">{form.branch}</span> branch has been received.
                Our team will contact you within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/payment" className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2 group">
                  Proceed to Payment
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/" className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center">
                  Back to Home
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    );
  }

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all ${
      errors[field] ? 'border-crimson-400/50' : 'border-gold-400/10'
    }`;

  return (
    <div>
      <PageHero
        badge="Join Now"
        title={<>Membership <span className="text-gradient-gold">Registration</span></>}
        subtitle="Fill out the form below to start your fitness journey with FitSphere Pro."
        bgImage="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <ScrollReveal direction="up">
          <div className="max-w-3xl mx-auto glass rounded-3xl p-8 md:p-10 border border-gold-400/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl glass">
                <UserCheck className="h-6 w-6 text-gold-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Registration Form</h2>
                <p className="text-gray-400 text-sm">All fields marked with * are required</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className={inputClass('fullName')}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.fullName}</p>}
              </div>

              {/* Email + Phone */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={inputClass('email')}
                    placeholder="you@email.com"
                  />
                  {errors.email && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email}</p>}
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={inputClass('phone')}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone}</p>}
                </div>
              </div>

              {/* Age + Gender */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Age *</label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    className={inputClass('age')}
                    placeholder="e.g. 25"
                  />
                  {errors.age && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.age}</p>}
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Gender *</label>
                  <select
                    value={form.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className={inputClass('gender')}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.gender}</p>}
                </div>
              </div>

              {/* Branch + Plan */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Preferred Branch *</label>
                  <select
                    value={form.branch}
                    onChange={(e) => handleChange('branch', e.target.value)}
                    className={inputClass('branch')}
                  >
                    <option value="">Select branch</option>
                    {branches.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  {errors.branch && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.branch}</p>}
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Membership Plan *</label>
                  <select
                    value={form.plan}
                    onChange={(e) => handleChange('plan', e.target.value)}
                    className={inputClass('plan')}
                  >
                    <option value="">Select plan</option>
                    {membershipPlans.map((p) => (
                      <option key={p.name} value={p.name}>{p.name} - ₹{p.price}/mo</option>
                    ))}
                  </select>
                  {errors.plan && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.plan}</p>}
                </div>
              </div>

              {/* Goal + Timing */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Fitness Goal *</label>
                  <select
                    value={form.goal}
                    onChange={(e) => handleChange('goal', e.target.value)}
                    className={inputClass('goal')}
                  >
                    <option value="">Select goal</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="General Fitness">General Fitness</option>
                    <option value="Strength Training">Strength Training</option>
                    <option value="Endurance">Endurance</option>
                    <option value="Flexibility">Flexibility</option>
                  </select>
                  {errors.goal && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.goal}</p>}
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Preferred Timing *</label>
                  <select
                    value={form.timing}
                    onChange={(e) => handleChange('timing', e.target.value)}
                    className={inputClass('timing')}
                  >
                    <option value="">Select timing</option>
                    <option value="Early Morning (5-8 AM)">Early Morning (5-8 AM)</option>
                    <option value="Morning (8-11 AM)">Morning (8-11 AM)</option>
                    <option value="Afternoon (11 AM-4 PM)">Afternoon (11 AM-4 PM)</option>
                    <option value="Evening (4-8 PM)">Evening (4-8 PM)</option>
                    <option value="Night (8-11 PM)">Night (8-11 PM)</option>
                  </select>
                  {errors.timing && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.timing}</p>}
                </div>
              </div>

              {/* Medical */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Medical Conditions (if any)</label>
                <input
                  type="text"
                  value={form.medical}
                  onChange={(e) => handleChange('medical', e.target.value)}
                  className={inputClass('medical')}
                  placeholder="e.g. Asthma, Diabetes, None"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Additional Message</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className={`${inputClass('message')} resize-none`}
                  placeholder="Anything else you'd like us to know?"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gradient w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 group disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Submit Registration
                  </>
                )}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
