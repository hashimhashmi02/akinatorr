export default function CrystalBall() {
  return (
    <div className="relative mb-8">
      {/* Outer sphere */}
      <div className="crystal-ball-outer relative w-40 h-40 rounded-full border-2 border-mystic-400/30 flex items-center justify-center overflow-hidden animate-float">
        {/* Inner sphere */}
        <div className="crystal-ball-inner w-[130px] h-[130px] rounded-full flex items-center justify-center">
          <span className="text-6xl animate-pulse-scale drop-shadow-[0_0_20px_rgba(124,58,237,0.6)]">
            🧞
          </span>
        </div>
        {/* Shine */}
        <div className="crystal-ball-shine absolute top-[15%] left-[25%] w-[30px] h-[30px] rounded-full" />
      </div>

      {/* Base */}
      <div className="w-20 h-4 mx-auto -mt-1 bg-gradient-to-b from-[#2d1b69] to-[#1a0f40] rounded-b-[40px] border border-mystic-400/20 border-t-0" />

      {/* Glow */}
      <div className="crystal-ball-glow absolute -bottom-5 left-1/2 -translate-x-1/2 w-[180px] h-[40px] blur-[10px]" />
    </div>
  );
}
