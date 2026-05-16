export default function ThinkingScreen() {
  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Thinking">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-8">
          {/* Orb */}
          <div className="thinking-orb relative z-10 w-[120px] h-[120px] rounded-full border-2 border-mystic-400/30 flex items-center justify-center animate-pulse-scale-fast">
            <span className="text-5xl drop-shadow-[0_0_20px_rgba(124,58,237,0.6)]">🧞</span>
          </div>
          {/* Ripple waves */}
          <div className="absolute inset-[-20px] z-0">
            {[0, 0.5, 1].map((delay, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-mystic-400/30 animate-ripple"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        </div>
        <p className="font-display text-xl text-mystic-300 animate-pulse-opacity">
          I think I know who it is...
        </p>
      </div>
    </section>
  );
}
