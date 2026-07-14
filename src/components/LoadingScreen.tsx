import { useEffect, useState } from 'react';
import { Dumbbell } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 400);
          return 100;
        }
        return p + 2;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink-950 transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-pulse-glow rounded-full" />
        <Dumbbell className="h-20 w-20 text-gold-400 animate-bounce-in" />
      </div>
      <h1 className="text-3xl font-bold text-gradient-gold mb-2 tracking-wider">FitSphere Pro</h1>
      <p className="text-gray-500 text-sm mb-8">Loading premium experience...</p>
      <div className="w-64 h-1.5 bg-ink-700 rounded-full overflow-hidden">
        <div
          className="h-full loading-bar rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-gold-400 text-xs mt-3 font-mono">{progress}%</p>
    </div>
  );
}
