export default function DefeatScreen({ onPlayAgain }) {
  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Defeat">
      <div className="flex flex-col items-center text-center px-6 max-w-[520px] w-full">

        <div className="mb-5">
          <span className="text-7xl block">😔</span>
        </div>

        <h2 className="font-display text-[clamp(1.6rem,5vw,2.2rem)] text-red-400 mb-3">
          You beat me!
        </h2>
        <p className="text-slate-400 mb-8">
          I couldn't figure out your character this time.
        </p>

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
