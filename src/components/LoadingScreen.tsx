import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export function LoadingScreen({
  onComplete,
  durationMs = 6000,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const countDuration = Math.max(1000, durationMs - 600);
    const fadeStart = durationMs - 450;
    const startTime = performance.now();
    let rafId = 0;
    let finished = false;
    let fading = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setIsExiting(true);
      document.body.style.overflow = previousOverflow;
      onComplete();
    };

    const tick = (now: number) => {
      if (finished) return;
      const elapsed = now - startTime;
      const rawRatio = Math.min(elapsed / countDuration, 1);
      const easedRatio = 1 - Math.pow(1 - rawRatio, 2.1);
      setProgress(Math.round(easedRatio * 100));

      if (elapsed >= fadeStart && !fading) {
        fading = true;
        setIsExiting(true);
      }

      if (elapsed < durationMs) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    const safetyTimer = window.setTimeout(finish, durationMs + 150);

    return () => {
      finished = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs]);

  // Square perimeter: side = 16px -> perimeter = 64
  const squarePerimeter = 64;
  const strokeOffset = squarePerimeter * (1 - progress / 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Chargement de Évasion Voyages : ${progress} %`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] text-white transition-opacity duration-450 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center px-6">
        {/* Logo ÉVASION VOYAGES au centre */}
        <div className="inline-flex items-center gap-3">
          <svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 text-[#D4AF37]"
            aria-hidden="true"
          >
            <circle
              cx="16"
              cy="16"
              r="13.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M6.5 19.5C11 16.2 18.5 14.5 26 15.2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M11 24.5C14.5 21 18.5 16.5 21.5 9.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M21 8.5L24.5 7.5L23.5 11"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xl sm:text-3xl font-semibold tracking-[0.14em] uppercase text-white whitespace-nowrap">
            ÉVASION VOYAGES
          </span>
        </div>

        {/* Petit carré doré progressif + pourcentage sur la même ligne */}
        <div className="mt-7 flex items-center justify-center gap-3.5">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="16"
              height="16"
              stroke="rgba(212, 175, 55, 0.25)"
              strokeWidth="1.5"
            />
            <rect
              x="2"
              y="2"
              width="16"
              height="16"
              stroke="#E2B94B"
              strokeWidth="1.75"
              strokeLinecap="square"
              strokeDasharray={squarePerimeter}
              strokeDashoffset={strokeOffset}
            />
          </svg>

          <span className="min-w-[3.5rem] text-right text-xs sm:text-sm font-medium tracking-[0.16em] text-[#E6D6A3] tabular-nums">
            {progress} %
          </span>
        </div>
      </div>
    </div>
  );
}
