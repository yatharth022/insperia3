export const AmbientBackdrop = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep royal emerald ambient bloom */}
      <div
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[110vw] h-[75vh] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(6, 61, 50, 0.45) 0%, rgba(2, 37, 31, 0.2) 45%, transparent 72%)",
        }}
      />

      {/* Subtle architectural perspective pillars */}
      <div
        className="hidden md:block absolute inset-y-0 left-[6%] w-px opacity-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(197, 164, 90, 0.45) 30%, rgba(0, 184, 148, 0.35) 70%, transparent)",
        }}
      />
      <div
        className="hidden md:block absolute inset-y-0 right-[6%] w-px opacity-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(197, 164, 90, 0.45) 30%, rgba(0, 184, 148, 0.35) 70%, transparent)",
        }}
      />

      {/* Multiverse layers: cosmic light, reality cracks, rising embers */}
      <div className="absolute inset-0 multiverse-glow" />
      <svg className="absolute inset-0 w-full h-full multiverse-cracks" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <path d="M0 120 L70 170 L55 215 L130 260 M70 170 L120 150" stroke="#00B894" />
        <path d="M400 430 L325 470 L345 520 L270 590 M325 470 L290 440" stroke="#7C3AED" />
        <path d="M30 800 L80 710 L65 670 L110 620" stroke="#C5A45A" />
      </svg>
      <div className="absolute inset-0 multiverse-embers" />

      {/* Subtle dot grain */}
      <div className="absolute inset-0 cinematic-grain opacity-30" />
    </div>
  );
};
