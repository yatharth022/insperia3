import { useEffect, useState } from "react";

function computeTimeLeft(targetDate) {
  const diff = targetDate.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div
      className="flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5"
      aria-label="Event Countdown"
    >
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
          <div className="relative group">
            {/* Subtle outer emerald-gold halo */}
            <div
              className="absolute -inset-[1px] rounded-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(155deg, rgba(197, 164, 90, 0.55) 0%, rgba(0, 184, 148, 0.25) 55%, rgba(6, 61, 50, 0.5) 100%)",
              }}
            />

            <div className="relative flex flex-col items-center justify-center w-[64px] h-[74px] sm:w-[82px] sm:h-[92px] md:w-[96px] md:h-[106px] rounded-xl bg-[#050707]/90 backdrop-blur-md px-2">
              {/* Architectural corner ticks */}
              <span className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-[#C5A45A]/60" />
              <span className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#C5A45A]/60" />

              <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tabular-nums text-white tracking-wide leading-none">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#C5A45A] font-medium">
                {unit.label}
              </span>
            </div>
          </div>

          {idx < units.length - 1 && (
            <span className="hidden xs:inline-block font-display text-lg sm:text-2xl text-[#C5A45A]/55 select-none">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
