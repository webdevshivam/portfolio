"use client";

import type { CSSProperties, PropsWithChildren } from "react";
import { useMemo, useRef, useState } from "react";

type BorderGlowProps = PropsWithChildren<{
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  className?: string;
}>;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function BorderGlow({
  children,
  edgeSensitivity = 30,
  glowColor = "40 80 80",
  backgroundColor = "#120F17",
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1,
  coneSpread = 25,
  animated = false,
  colors = ["#c084fc", "#f472b6", "#38bdf8"],
  className = "",
}: BorderGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glowState, setGlowState] = useState({
    x: 50,
    y: 50,
    strength: 0,
  });

  const gradientPalette = useMemo(() => colors.join(", "), [colors]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const edgeDistance = Math.min(x, y, rect.width - x, rect.height - y);
    const strength = clamp(1 - edgeDistance / edgeSensitivity, 0, 1);

    setGlowState({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      strength,
    });
  };

  const handlePointerLeave = () => {
    setGlowState((state) => ({ ...state, strength: 0 }));
  };

  const overlayStyle = {
    "--glow-x": `${glowState.x}%`,
    "--glow-y": `${glowState.y}%`,
    "--glow-strength": `${glowState.strength * glowIntensity}`,
    "--glow-radius": `${glowRadius * 2.4}px`,
    "--glow-color": glowColor,
    "--cone-spread": `${coneSpread}deg`,
    "--border-bg": backgroundColor,
    "--gradient-colors": gradientPalette,
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden p-px ${className}`}
      style={{
        borderRadius,
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
      }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          animated ? "animate-[spin_12s_linear_infinite]" : ""
        }`}
        style={{
          ...overlayStyle,
          borderRadius,
          background: `conic-gradient(from calc(180deg - var(--cone-spread)) at var(--glow-x) var(--glow-y), transparent 0deg, ${gradientPalette}, transparent 300deg)`,
          filter: "saturate(1.2)",
          opacity: glowState.strength > 0 ? 0.95 : 0.42,
          transition:
            "opacity 220ms ease, transform 220ms ease, filter 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          ...overlayStyle,
          borderRadius,
          background: `radial-gradient(circle at var(--glow-x) var(--glow-y), rgba(var(--glow-color), calc(0.34 * var(--glow-strength))) 0, rgba(var(--glow-color), calc(0.16 * var(--glow-strength))) 18%, transparent 52%)`,
          filter: `blur(var(--glow-radius))`,
          opacity: glowState.strength,
          transition: "opacity 180ms ease",
        }}
      />
      <div
        className="absolute inset-px"
        style={{
          borderRadius: Math.max(borderRadius - 1, 0),
          background: backgroundColor,
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.05), 0 22px 70px rgba(0,0,0,0.28)",
        }}
      />
      <div
        className="relative z-10 h-full"
        style={{ borderRadius: Math.max(borderRadius - 1, 0) }}
      >
        {children}
      </div>
    </div>
  );
}
