import { useState } from 'react';

export default function GuessScreen({ guess, onYes, onNo }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const showFallback = !guess?.image || imgError;

  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Guess">
      <div className="flex flex-col items-center text-center px-6 max-w-[520px] w-full">

        <h2 className="font-display text-2xl text-amber-400 mb-7">
          Is this your character?
        </h2>

        {/* Character Card */}
        <div className="animate-card-reveal bg-navy-800/70 backdrop-blur-xl border border-amber-500/20 rounded-3xl overflow-hidden w-full max-w-[340px] mb-8 shadow-[0_8px_40px_rgba(245,158,11,0.15),0_8px_32px_rgba(0,0,0,0.4)]">
          {/* Image */}
          <div className="relative w-full aspect-square bg-gradient-to-br from-navy-800 to-navy-900 overflow-hidden">
            {guess?.image && !imgError && (
              <img
                src={guess.image}
                alt={guess.name || 'Character'}
                className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
              />
            )}
            {showFallback && (
              <div className="absolute inset-0 flex items-center justify-center text-7xl">
                🎭
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-5">
            <h3 className="font-display text-xl font-bold text-slate-100 mb-1.5">
              {guess?.name || 'Unknown'}
            </h3>
            {guess?.description && (
              <p className="text-sm text-slate-400 leading-relaxed">
                {guess.description}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 flex-wrap justify-center">
          <button
            onClick={onYes}
            className="btn-glow relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full
              bg-gradient-to-br from-mystic-500 to-mystic-600 text-white font-semibold
              shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_6px_30px_rgba(124,58,237,0.6)]
              hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
          >
            <span>🎉</span> Yes!
          </button>
          <button
            onClick={onNo}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
              bg-navy-800/70 text-slate-400 border border-slate-500/20
              hover:border-mystic-400 hover:text-slate-100 hover:bg-mystic-500/10
              active:scale-95 transition-all duration-300"
          >
            <span>✖</span> No, continue
          </button>
        </div>
      </div>
    </section>
  );
}
