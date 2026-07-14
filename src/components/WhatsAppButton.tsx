import { useState } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat popup */}
      <div
        className={`fixed bottom-24 right-6 z-[900] transition-all duration-400 ${
          open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <div className="glass-strong rounded-2xl p-4 w-72 shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-green-500/20">
                <MessageCircle className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">FitSphere Pro</p>
                <p className="text-xs text-green-400">Online now</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="h-4 w-4 text-gray-400 hover:text-white" />
            </button>
          </div>
          <div className="glass rounded-xl p-3 mb-3">
            <p className="text-sm text-gray-200">
              Hi! 👋 Welcome to FitSphere Pro. How can we help you achieve your fitness goals today?
            </p>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-full text-sm font-semibold transition-all"
          >
            <Phone className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open WhatsApp chat"
        className="fixed bottom-6 left-6 z-[900] p-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse-glow"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </>
  );
}
