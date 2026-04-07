"use client";

import { useEffect, useRef } from "react";

export default function Particles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    for (let i = 0; i < 35; i++) {
      const p = document.createElement("div");
      const size = 2 + Math.random() * 3;
      Object.assign(p.style, {
        position: "absolute",
        width: `${size}px`,
        height: `${size}px`,
        background: "#3b82f6",
        borderRadius: "50%",
        opacity: "0",
        left: `${Math.random() * 100}%`,
        animation: `floatUp ${8 + Math.random() * 14}s linear ${Math.random() * 10}s infinite`,
      });
      container.appendChild(p);
    }
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
}
