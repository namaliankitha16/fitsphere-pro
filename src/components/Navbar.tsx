import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, Dumbbell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Membership', path: '/membership' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Trainers', path: '/trainers' },
  { name: 'Classes', path: '/classes' },
  { name: 'BMI Calculator', path: '/bmi' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-2xl py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Dumbbell className="h-8 w-8 text-gold-400 group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 animate-pulse-glow rounded-full opacity-50" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold text-gradient-gold tracking-wide">FitSphere Pro</span>
            <span className="text-[10px] text-crimson-400 tracking-[0.2em] uppercase">Hyderabad</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group ${
                location.pathname === link.path
                  ? 'text-gold-400'
                  : 'text-gray-300 hover:text-gold-400'
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold-400 transition-all duration-300 ${
                  location.pathname === link.path ? 'w-2/3' : 'w-0 group-hover:w-2/3'
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full glass hover:text-gold-400 transition-all duration-300 hover:scale-110"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link
            to="/register"
            className="hidden sm:inline-flex btn-gradient px-5 py-2 rounded-full text-sm font-semibold text-white"
          >
            Join Now
          </Link>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg glass"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass-strong mx-4 mt-3 rounded-2xl p-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                location.pathname === link.path
                  ? 'bg-gold-400/20 text-gold-400'
                  : 'text-gray-300 hover:bg-ink-700'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/register"
            className="btn-gradient px-4 py-3 rounded-lg text-sm font-semibold text-white text-center mt-2"
          >
            Join Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
