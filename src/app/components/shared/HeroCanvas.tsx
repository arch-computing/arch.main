import { useEffect, useRef } from "react";

interface NodePoint {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
  isAccent: boolean;
}

/**
 * Featherweight 2D HTML5 Canvas architectural flow field for the Homepage Hero.
 * Zero WebGL/Three.js overhead; automatically pauses when scrolled outside the viewport.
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
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];

    const buildNodes = () => {
      const count = width < 640 ? 22 : 40;
      nodes = Array.from({ length: count }, (_, idx) => {
        const bx = ((idx * 137.508) % 100) / 100 * width;
        const by = (((idx * 73.13 + 19) % 100) / 100) * height;
        return {
          bx,
          by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          r: idx % 5 === 0 ? 2.4 : 1.5,
          phase: idx * 0.65,
          speed: 0.00055 + (idx % 4) * 0.00014,
          isAccent: idx % 4 === 0,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(drawFrame);

      const t = pausedRef.current ? startTime : now;
      ctx.clearRect(0, 0, width, height);

      // Keep dead center clearest so display headline reads cleanly
      const centerX = width * 0.5;
      const centerY = height * 0.44;
      const maxLinkDist = width < 640 ? 120 : 165;

      for (const n of nodes) {
        const targetX = n.bx + Math.sin(t * n.speed + n.phase) * 24;
        const targetY = n.by + Math.cos(t * n.speed * 0.9 + n.phase) * 18;

        // Subtle pointer repulsion near cursor
        let repulseX = 0;
        let repulseY = 0;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 140) {
            const force = ((140 - dist) / 140) * 18;
            repulseX = (dx / dist) * force;
            repulseY = (dy / dist) * force;
          }
        }

        n.x += (targetX + repulseX - n.x) * 0.065;
        n.y += (targetY + repulseY - n.y) * 0.065;
      }

      // Delicate architectural connecting arcs
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxLinkDist) {
            const midDist = Math.hypot((a.x + b.x) * 0.5 - centerX, (a.y + b.y) * 0.5 - centerY);
            const centerFade = Math.min(1, Math.max(0.2, midDist / (width * 0.34)));
            const alpha = (1 - d / maxLinkDist) * 0.14 * centerFade;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isAccent || b.isAccent
                ? `rgba(205, 94, 51, ${alpha.toFixed(3)})`
                : `rgba(18, 19, 23, ${(alpha * 0.72).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw crisp constellation nodes
      for (const n of nodes) {
        const dCenter = Math.hypot(n.x - centerX, n.y - centerY);
        const fade = Math.min(1, Math.max(0.24, dCenter / (width * 0.32)));
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent
          ? `rgba(205, 94, 51, ${(0.42 * fade).toFixed(3)})`
          : `rgba(18, 19, 23, ${(0.22 * fade).toFixed(3)})`;
        ctx.fill();
      }
    };

    const startLoop = () => {
      if (isVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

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
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    startLoop();

    return () => {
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
