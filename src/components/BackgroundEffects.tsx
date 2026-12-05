
"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinkle: number;
};

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let animationId = 0;
    let time = 0;
    let particles: Particle[] = [];

    const pointer = { x: -1000, y: -1000, active: false };

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        220,
        Math.max(100, Math.floor((width * height) / 6500))
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: Math.random() * 3.1 + 1.5,
        alpha: Math.random() * 0.25 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
      }));
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      time += 0.025;

      // Subtle connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 145) {
            const opacity = (1 - distance / 145) * 0.2;

            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = `rgba(180, 85, 255, ${opacity})`;
            ctx!.lineWidth = 0.8;
            ctx!.stroke();
          }
        }
      }

      // Soft, floating particles
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -5) particle.x = width + 5;
        if (particle.x > width + 5) particle.x = -5;
        if (particle.y < -5) particle.y = height + 5;
        if (particle.y > height + 5) particle.y = -5;

        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const radius = 180;

          if (distance < radius && distance > 0) {
            const force = ((radius - distance) / radius) * 1.5;
            particle.x += (dx / distance) * force;
            particle.y += (dy / distance) * force;
          }
        }

        const pulse =
          0.85 + Math.sin(time + particle.twinkle) * 0.15;

        const glowRadius = particle.radius * 4;

        const glow = ctx!.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          glowRadius
        );

        glow.addColorStop(0, `rgba(190, 85, 255, ${0.2 * pulse})`);
        glow.addColorStop(0.4, `rgba(145, 50, 255, ${0.08 * pulse})`);
        glow.addColorStop(1, "rgba(120, 30, 255, 0)");

        ctx!.beginPath();
        ctx!.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
        ctx!.fillStyle = glow;
        ctx!.fill();

        ctx!.beginPath();
        ctx!.arc(
          particle.x,
          particle.y,
          particle.radius * pulse,
          0,
          Math.PI * 2
        );

        ctx!.fillStyle = `rgba(225, 185, 255, ${particle.alpha})`;
        ctx!.shadowBlur = 10;
        ctx!.shadowColor = "rgba(184, 77, 255, 0.45)";
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      if (!reducedMotion.matches) {
        animationId = requestAnimationFrame(draw);
      }
    }

    function startAnimation() {
      cancelAnimationFrame(animationId);
      draw();
    }

    resizeCanvas();
    startAnimation();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("pointerleave", handlePointerLeave);
    reducedMotion.addEventListener("change", startAnimation);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("pointerleave", handlePointerLeave);
      reducedMotion.removeEventListener("change", startAnimation);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="ambient-canvas"
      aria-hidden="true"
    />
  );
}
