import { useEffect } from 'react';

function createConfetti() {
  const colors = ['#f59e0b', '#10b981', '#7c3aed', '#06b6d4', '#ef4444', '#ec4899'];
  for (let i = 0; i < 50; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; width:${Math.random() * 10 + 5}px; height:${Math.random() * 10 + 5}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}vw; top:-20px;
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      pointer-events:none; z-index:50;
      animation:confetti-fall ${Math.random() * 2 + 2}s linear forwards;
      animation-delay:${Math.random() * 0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

export default function VictoryScreen({ guess, step, stats, onPlayAgain }) {
  useEffect(() => { createConfetti(); }, []);

  const winRate = stats.totalGames > 0
    ? `${Math.round((stats.wins / stats.totalGames) * 100)}%`
    : '0%';

  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Victory">
      <div className="flex flex-col items-center text-center px-6 max-w-[520px] w-full">

        <div className="mb-5 animate-bounce-in">
          <span className="text-7xl block drop-shadow-[0_0_30px_rgba(245,158,11,0.5)] animate-float">
            🧞‍♂️
          </span>
        </div>

        <h2 className="font-display text-[clamp(1.8rem,6vw,2.5rem)] font-black text-gradient-victory mb-2">
          I guessed it!
        </h2>
        <p className="text-lg text-slate-400 mb-8">
          {guess?.name || 'Your character'}
        </p>

        {/* Stats */}
        <div className="flex gap-4 mb-9 flex-wrap justify-center">
          {[
            { value: step + 1, label: 'Questions' },
            { value: stats.totalGames, label: 'Games Played' },
            { value: winRate, label: 'Win Rate' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-navy-800/70 backdrop-blur-lg border border-mystic-400/15 rounded-2xl px-6 py-4 min-w-[100px]"
            >
              <span className="block font-display text-2xl font-bold text-mystic-300">
                {stat.value}
              </span>
              <span className="block text-xs text-slate-500 uppercase tracking-wider mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={onPlayAgain}
          className="btn-glow relative inline-flex items-center gap-2 px-8 py-4 rounded-full
            bg-gradient-to-br from-mystic-500 to-mystic-600 text-white font-semibold text-lg
            shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_6px_30px_rgba(124,58,237,0.6)]
            hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
        >
          <span>🔄</span> Play Again
        </button>
      </div>
    </section>
  );
}
