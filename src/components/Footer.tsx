import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  Dumbbell,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send,
  CheckCircle2,
} from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Membership', path: '/membership' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Trainers', path: '/trainers' },
  { name: 'Classes', path: '/classes' },
];

const moreLinks = [
  { name: 'BMI Calculator', path: '/bmi' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
  { name: 'Register', path: '/register' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-ink-950 border-t border-gold-400/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="h-8 w-8 text-gold-400" />
              <div>
                <span className="text-lg font-bold text-gradient-gold">FitSphere Pro</span>
                <p className="text-[10px] text-crimson-400 tracking-[0.2em] uppercase">Hyderabad</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Hyderabad's most premium fitness destination. Transform your body, elevate your mind,
              and join a community of achievers.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="p-2 rounded-full glass hover:text-gold-400 hover:scale-110 transition-all duration-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-gold-400 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More links */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2">
              {moreLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-gold-400 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-gold-400 font-semibold mb-4 text-sm uppercase tracking-wider">Stay Connected</h3>
            <ul className="space-y-3 mb-4">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4 text-gold-400 mt-0.5 shrink-0" />
                <span>Jubilee Hills, Hyderabad, Telangana 500033</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                <span>info@fitspherepro.in</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Clock className="h-4 w-4 text-gold-400 shrink-0" />
                <span>5:00 AM - 11:00 PM Daily</span>
              </li>
            </ul>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                aria-label="Newsletter email"
                className="w-full pr-12 pl-4 py-2.5 rounded-full glass text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-full btn-gold"
              >
                {subscribed ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-gold-400 text-xs mt-2 animate-fade-in">Subscribed! Thank you.</p>
            )}
          </div>
        </div>

        <div className="border-t border-gold-400/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} FitSphere Pro. All rights reserved. Built with passion in Hyderabad.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <Link to="/payment" className="hover:text-gold-400 transition-colors">Payment</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
