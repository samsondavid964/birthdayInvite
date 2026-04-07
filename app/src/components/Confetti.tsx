"use client";

import { useEffect, useRef } from "react";

export default function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ["#2563EB", "#60A5FA", "#3B82F6", "#FFFFFF", "#93C5FD"];
      const pieces = Array.from({ length: 100 }, () => ({
        x: canvas.width / 2 + (Math.random() - 0.5) * 260,
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 18,
        vy: -(Math.random() * 16 + 5),
        w: 5 + Math.random() * 7,
        h: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 14,
        gravity: 0.28 + Math.random() * 0.15,
        opacity: 1,
      }));

      let frame = 0;
      function animate() {
        frame++;
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        let alive = false;

        for (const p of pieces) {
          p.x += p.vx;
          p.vy += p.gravity;
          p.y += p.vy;
          p.rot += p.rotV;
          p.vx *= 0.99;
          if (frame > 50) p.opacity -= 0.012;
          if (p.opacity <= 0) continue;
          alive = true;

          ctx!.save();
          ctx!.translate(p.x, p.y);
          ctx!.rotate((p.rot * Math.PI) / 180);
          ctx!.globalAlpha = Math.max(0, p.opacity);
          ctx!.fillStyle = p.color;
          ctx!.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx!.restore();
        }

        if (alive) requestAnimationFrame(animate);
        else ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      }
      animate();
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  return <canvas ref={canvasRef} id="confetti-canvas" />;
}
