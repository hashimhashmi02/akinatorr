import CrystalBall from '../components/CrystalBall';

export default function WelcomeScreen({ onPlay, stats }) {
  return (
    <section className="absolute inset-0 flex items-center justify-center animate-slide-up" aria-label="Welcome">
      <div className="flex flex-col items-center text-center px-6 max-w-[520px] w-full">
        <CrystalBall />

        <h1 className="mb-4">
          <span className="block font-display text-[clamp(2.2rem,8vw,3.5rem)] font-black text-gradient-title animate-gradient-shift bg-[length:200%_200%]">
            Akinator
          </span>
          <span className="block font-display text-[clamp(0.9rem,3vw,1.2rem)] text-slate-400 tracking-[4px] uppercase mt-1">
            The Web Genie
          </span>
        </h1>

        <p className="text-slate-400 text-lg leading-relaxed mb-9 max-w-[380px]">
          Think of a real or fictional character.<br />
          I will try to guess who it is.
        </p>

        <button
          onClick={onPlay}
          className="btn-glow relative inline-flex items-center gap-2 px-8 py-4 rounded-full
            bg-gradient-to-br from-mystic-500 to-mystic-600 text-white font-semibold text-lg
            shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_6px_30px_rgba(124,58,237,0.6)]
            hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
        >
          <span>✨</span>
          <span>Play</span>
        </button>

        {stats.totalGames > 0 && (
          <p className="mt-8 text-sm text-slate-500">
            🎮 {stats.totalGames} games played · 🏆 {stats.wins} correct guesses
          </p>
        )}
      </div>
    </section>
  );
}
