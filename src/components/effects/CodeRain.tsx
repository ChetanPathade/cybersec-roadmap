"use client";

import { useEffect, useRef } from "react";

/** Hex glyphs: reads as raw data scrolling past. */
const GLYPHS = "0123456789ABCDEF";
const CELL = 16; // px per glyph, both column width and row height
const FRAME_MS = 50; // about 20 fps: smooth enough, and light on laptop batteries
const FADE = 0.11; // how quickly trails fade each frame (higher = shorter trails)

const randomGlyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

interface Column {
  position: number; // current row, fractional
  speed: number; // rows per frame
  lastRow: number;
}

/**
 * Columns of hex digits falling down a canvas behind the hero.
 *
 * - Decorative only: hidden from screen readers and never captures the pointer.
 * - Respects prefers-reduced-motion by drawing a single still frame.
 * - Stops animating when off-screen or in a background tab.
 * - Colours come from the --rain / --rain-head CSS tokens, so it follows the theme.
 */
export function CodeRain({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let columns: Column[] = [];
    let colours = readColours();
    let frame = 0;
    let lastTick = 0;
    let onScreen = true;

    function readColours() {
      const style = getComputedStyle(document.documentElement);
      const token = (name: string) => style.getPropertyValue(name).trim();
      return {
        trail: `hsl(${token("--rain")})`,
        head: `hsl(${token("--rain-head")})`,
        font: `${CELL - 2}px ${token("--font-mono") || "ui-monospace"}, ui-monospace, monospace`,
      };
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);

      const rows = Math.ceil(height / CELL);
      columns = Array.from({ length: Math.ceil(width / CELL) }, () => ({
        // Staggered starts, some already mid-screen, so the rain is there on first paint
        // and columns never fall in a single sheet.
        position: Math.random() * rows * 1.2 - rows * 0.4,
        speed: 0.35 + Math.random() * 0.65,
        lastRow: -1,
      }));

      if (reducedMotion.matches) drawStill();
    }

    function drawStill() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.font = colours.font;
      ctx!.fillStyle = colours.trail;
      const rows = Math.ceil(height / CELL);
      columns.forEach((_, i) => {
        if (Math.random() < 0.45) return;
        const end = (Math.random() * rows) | 0;
        const length = 4 + ((Math.random() * 12) | 0);
        for (let k = 0; k < length; k++) {
          ctx!.globalAlpha = 1 - k / length;
          ctx!.fillText(randomGlyph(), i * CELL, (end - k) * CELL);
        }
      });
      ctx!.globalAlpha = 1;
    }

    function step() {
      // Fade what is already drawn toward transparent, leaving trails.
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = `rgba(0, 0, 0, ${FADE})`;
      ctx!.fillRect(0, 0, width, height);
      ctx!.globalCompositeOperation = "source-over";
      ctx!.font = colours.font;

      columns.forEach((column, i) => {
        column.position += column.speed;
        const row = Math.floor(column.position);
        if (row === column.lastRow) return;
        const x = i * CELL;

        if (column.lastRow >= 0) {
          // Repaint the previous head in the trail colour.
          ctx!.clearRect(x, column.lastRow * CELL, CELL, CELL);
          ctx!.fillStyle = colours.trail;
          ctx!.fillText(randomGlyph(), x, (column.lastRow + 1) * CELL - 3);
        }
        if (row >= 0) {
          ctx!.fillStyle = colours.head;
          ctx!.fillText(randomGlyph(), x, (row + 1) * CELL - 3);
        }
        column.lastRow = row;

        // Past the bottom: restart from the top after a random pause.
        if (row * CELL > height && Math.random() > 0.96) {
          column.position = -Math.random() * 8;
          column.speed = 0.35 + Math.random() * 0.65;
          column.lastRow = -1;
        }
      });
    }

    function loop(time: number) {
      frame = requestAnimationFrame(loop);
      if (time - lastTick < FRAME_MS) return;
      lastTick = time;
      step();
    }

    function sync() {
      const shouldRun = onScreen && !document.hidden && !reducedMotion.matches;
      if (shouldRun && !frame) frame = requestAnimationFrame(loop);
      if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(canvas);

    // Follow the light/dark toggle, which changes the class on <html>.
    const themeObserver = new MutationObserver(() => {
      colours = readColours();
      if (reducedMotion.matches) drawStill();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onMotionChange = () => {
      resize();
      sync();
    };
    reducedMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", sync);

    resize();
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
