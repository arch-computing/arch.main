import { useEffect, useRef } from "react";

interface WaveStrand {
  index: number;
  baseYRatio: number;
  amplitude: number;
  offset: number;
  speed: number;
  width: number;
  alpha: number;
  dotted: boolean;
}

/**
 * Improved viewport-gated 2D Canvas version of Arch Computing's signature
 * 18-strand warm golden-peach silk wave field (4b96ff5 design lineage).
 * - Smooth organic multi-harmonic wave curves sweeping edge to edge
 * - Soft luminous glow underlay + crisp silk core stroke (alternating delicate dashed filaments)
 * - Gentle damped cursor breeze deflection on pointer move
 * - Zero WebGL overhead; cancels requestAnimationFrame whenever scrolled off-screen
 */
export function HeroCanvas({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let lastFrameTime = 0;
    let cachedGrad: CanvasGradient | null = null;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const strands: WaveStrand[] = Array.from({ length: 18 }, (_, idx) => ({
      index: idx,
      baseYRatio: 0.14 + (idx / 17) * 0.72,
      amplitude: Math.min(72, 18 + idx * 4.2),
      offset: idx * 28,
      speed: 0.00028 + idx * 0.000018,
      width: idx % 3 === 0 ? 1.75 : 1.3,
      alpha: Math.max(0.24, Math.min(0.84, 0.32 + Math.sin((idx / 17) * Math.PI) * 0.52)),
      dotted: idx % 2 === 1,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(440, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.06)");
      grad.addColorStop(0.22, "rgba(255, 204, 154, 0.88)");
      grad.addColorStop(0.5, "rgba(236, 154, 96, 0.82)");
      grad.addColorStop(0.78, "rgba(205, 94, 51, 0.56)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0.06)");
      cachedGrad = grad;
    };

    resize();

    const startTime = performance.now();

    const renderOnce = (now: number) => {
      const t = pausedRef.current ? startTime : now;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
      }

      const grad = cachedGrad || "rgba(236, 154, 96, 0.7)";

      const stepX = width < 640 ? 22 : 18;
      const startX = -stepX;
      const endX = width + stepX * 2;

      for (const s of strands) {
        const baseY = height * s.baseYRatio;
        const phase = t * s.speed + s.offset;
        const driftY = Math.sin(t * 0.00042 + s.index * 0.4) * 7;

        ctx.beginPath();
        let first = true;

        for (let px = startX; px <= endX; px += stepX) {
          let py =
            baseY +
            driftY +
            Math.sin((px + phase * 58) / 118) * s.amplitude +
            Math.cos((px - phase * 34 + s.offset) / 210) * 20;

          // Subtle damped cursor breeze deflection
          if (pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              const influence = (1 - dist / 170) * 16;
              py += (dy >= 0 ? 1 : -1) * influence;
            }
          }

          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else {
            ctx.lineTo(px, py);
          }
        }

        // Soft glowing peach halo under-stroke on primary solid ribbons
        if (!s.dotted && s.index % 4 === 0) {
          ctx.save();
          ctx.setLineDash([]);
          ctx.strokeStyle = "rgba(255, 194, 140, 0.22)";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.globalAlpha = s.alpha * 0.7;
          ctx.stroke();
          ctx.restore();
        }

        // Core crisp silk/dotted filament stroke
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = s.alpha;
        if (s.dotted) {
          ctx.setLineDash([1.8, 13]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawFrame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(drawFrame);
      const minInterval = width < 640 ? 45 : 32;
      if (now - lastFrameTime < minInterval) return;
      lastFrameTime = now;
      renderOnce(now);
    };

    const initTimer = window.setTimeout(() => {
      if (isVisible) renderOnce(startTime);
    }, 800);

    let loopReady = false;
    const startLoop = () => {
      if (loopReady && isVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };
    const delayTimer = window.setTimeout(() => {
      loopReady = true;
      startLoop();
    }, 2200);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onPointerMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.tx = e.clientX - rect.left;
        pointer.ty = e.clientY - rect.top;
        if (!pointer.active) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    startLoop();

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(delayTimer);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
    />
  );
}
