"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Light to dense: a cell's strength picks one of these; denser characters read as brighter. */
const RAMP = " .·:-=+x*#%@";
/** Wide enough for any screen: the field is centred and the frame's mask hides what's outside. */
const COLS = 230;
const CELL_W = 9;
const CELL_H = 16;
const FPS = 20;

/**
 * One frame of the signal: rings of characters travelling outward from a point, as text lines.
 * `cy` is the source's row. Pure, so the server draws the first frame into the page and the
 * browser animates the same text.
 */
export function fieldFrame(rows: number, cy: number, t: number): string {
  const cx = COLS / 2;
  const lines: string[] = [];
  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < COLS; x++) {
      // Cells are taller than wide: squash x so the rings come out round, then flatten them into wide ellipses.
      const dx = ((x - cx) * CELL_W) / CELL_H / 2.1;
      const dy = y - cy;
      const r = Math.hypot(dx, dy);
      // Travelling rings, with a slower second wave so the pattern never quite repeats.
      const ring = 0.5 + 0.5 * Math.sin(r * 0.9 - t * 1.6);
      const swell = 0.5 + 0.5 * Math.sin(r * 0.23 - t * 0.55 + Math.sin(x * 0.07) * 0.6);
      // Quiet right at the logo, strongest just around it, fading to nothing far away.
      const near = Math.min(1, Math.max(0, (r - 2.2) / 3));
      const far = Math.exp(-r / 15);
      // Below the logo the field gives way to the headline.
      const below = y > cy ? Math.max(0, 1 - (y - cy) / 5) : 1;
      const v = ring * swell * near * far * below;
      line += v < 0.05 ? " " : (RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length * 1.15))] ?? " ");
    }
    lines.push(line);
  }
  return lines.join("\n");
}

/**
 * The hero's signal, in the brand colour, behind the content. The server draws the first frame,
 * so it's there at once (and without JavaScript); the browser then moves it. It pauses off-screen
 * and in background tabs, and stands still for people who ask for less motion.
 */
export function CharacterField({
  height,
  originY,
  className,
}: {
  /** px: how tall the field is. */
  height: number;
  /** px from the top: where the rings start (the logo's centre). */
  originY: number;
  className?: string;
}) {
  const preRef = useRef<HTMLPreElement>(null);
  const rows = Math.ceil(height / CELL_H);
  const cy = originY / CELL_H;

  useEffect(() => {
    const pre = preRef.current;
    if (!pre || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    let visible = true;
    const start = performance.now();
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden || time - last < 1000 / FPS) return;
      last = time;
      pre.textContent = fieldFrame(rows, cy, (time - start) / 1000);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(pre);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [rows, cy]);

  return (
    <div
      aria-hidden="true"
      style={{ height }}
      className={cn(
        "pointer-events-none overflow-hidden select-none [mask-image:radial-gradient(ellipse_62%_80%_at_50%_42%,black_40%,transparent_100%)]",
        className,
      )}
    >
      <pre
        ref={preRef}
        style={{ fontSize: 12, lineHeight: `${CELL_H}px`, letterSpacing: CELL_W - 7.2 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 font-mono text-primary/45 sm:text-primary/70"
      >
        {fieldFrame(rows, cy, 0)}
      </pre>
    </div>
  );
}
