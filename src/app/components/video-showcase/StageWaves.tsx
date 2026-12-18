import { useEffect, useRef } from "react";

/**
 * Arch Computing signature silk-wave field, tuned for the dark ink media stage.
 *
 * Same 18-strand dotted/solid filament family as the homepage hero so the
 * stage reads as part of one system — but here every strand is gently drawn
 * toward a horizontal "thread line" through the logo (focus), so the waves
 * pass THROUGH the mark like silk through a loom instead of floating behind it.
 *
 * - `focus` 1  → strands gather around the vertical centre (logo scene)
 * - `focus` 0  → strands relax to a full-height field (product scenes)
 * - 2D canvas only, viewport-gated rAF, DPR-capped.
 */
export function StageWaves({
  focus,
  intensity,
  active,
  reduceMotion,
}: {
  focus: number;
  intensity: number;
  active: boolean;
  reduceMotion: boolean | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startRef = useRef<(() => void) | null>(null);
  const focusRef = useRef(focus);
  const intensityRef = useRef(intensity);
  const activeRef = useRef(active);
  focusRef.current = focus;
  intensityRef.current = intensity;
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let smoothFocus = focusRef.current;
    let smoothIntensity = intensityRef.current;

    const STRANDS = 18;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.floor(r.width));
      height = Math.max(320, Math.floor(r.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const t0 = performance.now();

    const frame = (now: number) => {
      raf = 0;
      if (!visible || !activeRef.current) return;
      raf = window.requestAnimationFrame(frame);

      const t = reduceMotion ? t0 + 4000 : now;
      smoothFocus += (focusRef.current - smoothFocus) * 0.045;
      smoothIntensity += (intensityRef.current - smoothIntensity) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "rgba(255, 214, 170, 0.02)");
      grad.addColorStop(0.2, "rgba(255, 196, 142, 0.9)");
      grad.addColorStop(0.5, "rgba(240, 150, 92, 0.95)");
      grad.addColorStop(0.8, "rgba(205, 94, 51, 0.85)");
      grad.addColorStop(1, "rgba(205, 94, 51, 0.02)");

      const stepX = width < 640 ? 20 : 16;
      const centreY = height * 0.46;

      for (let i = 0; i < STRANDS; i++) {
        const spread = (i - (STRANDS - 1) / 2) / ((STRANDS - 1) / 2); // -1..1
        const freeY = height * (0.14 + (i / (STRANDS - 1)) * 0.72);
        const focusedY = centreY + spread * height * 0.17;
        const baseY = freeY + (focusedY - freeY) * smoothFocus;

        const amp = Math.min(58, 16 + i * 3.4) * (1 - smoothFocus * 0.25);
        const speed = 0.00026 + i * 0.000016;
        const phase = t * speed + i * 28;
        const dotted = i % 2 === 1;
        const baseAlpha = Math.max(0.2, Math.min(0.8, 0.3 + Math.sin((i / 17) * Math.PI) * 0.5));

        ctx.beginPath();
        for (let px = -stepX; px <= width + stepX * 2; px += stepX) {
          // Strands pinch toward the logo column so the mark sits ON the silk
          const nx = (px - width / 2) / (width / 2);
          const pinch = 1 - smoothFocus * 0.55 * Math.exp(-nx * nx * 5.5);
          const py =
            baseY +
            Math.sin((px + phase * 58) / 118) * amp * pinch +
            Math.cos((px - phase * 34 + i * 28) / 210) * 16 * pinch +
            Math.sin(t * 0.0004 + i * 0.4) * 6;
          if (px === -stepX) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        if (!dotted && i % 4 === 0) {
          ctx.save();
          ctx.strokeStyle = "rgba(255, 170, 110, 0.2)";
          ctx.lineWidth = 6;
          ctx.lineCap = "round";
          ctx.globalAlpha = baseAlpha * 0.7 * smoothIntensity;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = i % 3 === 0 ? 1.9 : 1.3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = baseAlpha * smoothIntensity;
        ctx.setLineDash(dotted ? [1.6, 12] : []);
        ctx.stroke();
        ctx.restore();
      }
    };

    const start = () => {
      if (visible && activeRef.current && raf === 0) raf = window.requestAnimationFrame(frame);
    };
    startRef.current = start;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener("resize", resize);
    start();

    return () => {
      startRef.current = null;
      if (raf) window.cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (active) startRef.current?.();
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
    />
  );
}
