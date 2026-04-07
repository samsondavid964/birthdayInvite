"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const [diff, setDiff] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date("2026-04-11T14:00:00+01:00").getTime();
    const update = () => setDiff(target - Date.now());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (diff === null) return null;

  if (diff <= 0) {
    return (
      <div className="flex gap-4 justify-center mt-8 animate-[fadeSlideUp_0.8s_ease-out_1s_both]">
        {["LET'S", "GO", "!", "!"].map((t, i) => (
          <div key={i} className="text-center">
            <div className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-blue-light leading-none">
              {t}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff / 3600000) % 24);
  const min = Math.floor((diff / 60000) % 60);
  const sec = Math.floor((diff / 1000) % 60);

  const units = [
    { val: days, label: "Days" },
    { val: hrs, label: "Hrs" },
    { val: min, label: "Min" },
    { val: sec, label: "Sec" },
  ];

  return (
    <div className="flex gap-5 justify-center mt-8 animate-[fadeSlideUp_0.8s_ease-out_1s_both]">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[var(--color-blue-light)] leading-none">
            {String(u.val).padStart(2, "0")}
          </div>
          <div className="text-[0.65rem] text-[var(--color-gray)] uppercase tracking-widest mt-1">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
