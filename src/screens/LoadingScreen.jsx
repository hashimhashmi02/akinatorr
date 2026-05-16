export default function LoadingScreen() {
  return (
    <section className="absolute inset-0 flex items-center justify-center" aria-label="Loading">
      <div className="flex flex-col items-center text-center">
        <div className="relative w-[100px] h-[100px] mb-6">
          <div className="loader-orb absolute inset-5 rounded-full animate-pulse-scale-fast" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-mystic-400 animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-glow-cyan animate-spin-slow" />
        </div>
        <p className="text-slate-400 animate-pulse-opacity">The genie is awakening...</p>
      </div>
    </section>
  );
}
