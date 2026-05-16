export default function QuestionScreen({ question, step, progress, isProcessing, onAnswer, onBack, canGoBack }) {
  const answerButtons = [
    { id: 0, label: 'Yes',          emoji: '👍', style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/25 hover:border-emerald-400' },
    { id: 1, label: 'No',           emoji: '👎', style: 'bg-red-500/10 text-red-400 border-red-500/25 hover:bg-red-500/25 hover:border-red-400' },
    { id: 2, label: "Don't know",   emoji: '🤷', style: 'col-span-2 bg-slate-500/10 text-slate-400 border-slate-500/20 hover:bg-slate-500/20 hover:border-slate-400' },
    { id: 3, label: 'Probably',     emoji: '🤔', style: 'bg-amber-500/10 text-amber-400 border-amber-500/25 hover:bg-amber-500/25 hover:border-amber-400' },
    { id: 4, label: 'Probably not', emoji: '😕', style: 'bg-mystic-500/10 text-mystic-300 border-mystic-500/25 hover:bg-mystic-500/25 hover:border-mystic-300' },
  ];

  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Question">
      <div className="flex flex-col items-center text-center px-6 max-w-[520px] w-full">

        {/* Header: Counter + Progress */}
        <div className="w-full max-w-[440px] mb-6">
          <div className="flex items-baseline justify-center gap-0.5 mb-3 font-display">
            <span className="text-xl font-bold text-mystic-300">{step + 1}</span>
            <span className="text-slate-500 text-sm">/</span>
            <span className="text-slate-500 text-sm">80</span>
          </div>
          <div className="relative w-full h-1.5 bg-slate-500/10 rounded-full overflow-hidden">
            <div
              className="progress-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        {/* Genie mini */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-4xl animate-float drop-shadow-[0_0_10px_rgba(124,58,237,0.4)]">🧞</span>
          {isProcessing && (
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-mystic-400 animate-bounce-dot"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Question card */}
        <div className="card-gradient-border relative bg-navy-800/70 backdrop-blur-xl border border-mystic-400/15 rounded-3xl px-6 py-7 mb-7 w-full max-w-[440px] shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
          <p className="text-lg font-medium leading-relaxed text-slate-100 animate-slide-up" key={question}>
            {question}
          </p>
        </div>

        {/* Answer buttons */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-[440px] mb-4">
          {answerButtons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => onAnswer(btn.id)}
              disabled={isProcessing}
              className={`flex items-center justify-center gap-2 py-3.5 px-3 rounded-2xl font-semibold text-[0.92rem]
                backdrop-blur-lg border transition-all duration-300 active:scale-95
                disabled:opacity-40 disabled:cursor-not-allowed
                ${btn.style}`}
            >
              <span className="text-lg">{btn.emoji}</span> {btn.label}
            </button>
          ))}
        </div>

        {/* Back button */}
        <button
          onClick={onBack}
          disabled={!canGoBack || isProcessing}
          className="text-slate-500 hover:text-slate-200 text-sm py-2 px-5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Back
        </button>
      </div>
    </section>
  );
}
