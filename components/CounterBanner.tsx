"use client";

import { useEffect, useState } from "react";

export default function CounterBanner({ count }: { count: number }) {
  const target = count;
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    let frame: number;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 shadow-lg shadow-cyan-500/10 sm:text-base">
      <span>👥</span>
      <span>
        이미{" "}
        <span className="font-extrabold text-cyan-300">
          {displayed.toLocaleString()}명
        </span>
        의 동료들이 자신의 부캐를 확인했어요!
      </span>
    </div>
  );
}
