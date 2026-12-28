"use client";

import React, { ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SnowSparklesBackgroundProps
  extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
}

type Snowflake = {
  x: number;
  y: number;
  radius: number;
  fallSpeed: number;
  swayAmplitude: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
  sparkle: boolean;
};

function createSnowflake(width: number, height: number): Snowflake {
  const radius = 0.6 + Math.random() * 1.7;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    fallSpeed: 9 + radius * 8 + Math.random() * 8,
    swayAmplitude: 5 + Math.random() * 13,
    swaySpeed: 0.25 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.35 + Math.random() * 0.6,
    sparkle: Math.random() < 0.045,
  };
}

// A lightweight canvas version of Aceternity Sparkles, tuned to feel like
// fine snow drifting down over Jelzy's misty Carrd-style winter background.
export function SnowSparklesBackground({
  className,
  children,
  ...props
}: SnowSparklesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let width = window.innerWidth;
    let height = window.innerHeight;
    let snowflakes: Snowflake[] = [];
    let animationFrame = 0;
    let previousTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.round(
        Math.min(130, Math.max(55, (width * height) / 16000))
      );
      snowflakes = Array.from({ length: count }, () =>
        createSnowflake(width, height)
      );
    };

    const draw = (time: number) => {
      const elapsed = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      const isDark = document.documentElement.classList.contains("dark");
      context.clearRect(0, 0, width, height);

      for (const flake of snowflakes) {
        if (!reducedMotion.matches) {
          flake.y += flake.fallSpeed * elapsed;
          flake.phase += flake.swaySpeed * elapsed;

          if (flake.y > height + 8) {
            flake.y = -8;
            flake.x = Math.random() * width;
          }
        }

        const x = flake.x + Math.sin(flake.phase) * flake.swayAmplitude;
        const alpha = flake.opacity * (isDark ? 0.92 : 0.72);

        context.beginPath();
        context.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = isDark
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(248, 251, 255, ${alpha})`;
        context.fill();

        if (flake.sparkle) {
          const sparkleSize = 4 + flake.radius * 2;
          const sparkleAlpha = alpha * (0.45 + 0.3 * Math.sin(time / 700 + flake.phase));
          context.beginPath();
          context.moveTo(x - sparkleSize, flake.y);
          context.lineTo(x + sparkleSize, flake.y);
          context.moveTo(x, flake.y - sparkleSize);
          context.lineTo(x, flake.y + sparkleSize);
          context.strokeStyle = `rgba(255, 255, 255, ${sparkleAlpha})`;
          context.lineWidth = 1;
          context.stroke();
        }
      }

      if (!reducedMotion.matches && !document.hidden) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const start = () => {
      window.cancelAnimationFrame(animationFrame);
      previousTime = performance.now();
      animationFrame = window.requestAnimationFrame(draw);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotion.addEventListener("change", start);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-start text-foreground transition-colors",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden [background-image:var(--winter-canvas)]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 [background-image:var(--diamond-pattern)]" />
        <div className="absolute -bottom-40 -right-24 h-[34rem] w-[42rem] rounded-full bg-white/35 blur-3xl dark:bg-[#dcebff]/12" />
        <div className="absolute -bottom-56 left-[8%] h-[28rem] w-[36rem] rounded-full bg-white/25 blur-3xl dark:bg-white/8" />
        <div className="absolute -right-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-[#ffd9a0]/35 blur-3xl dark:bg-[#ffd9a0]/16" />
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>
      <div className="relative z-10 flex w-full flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}
