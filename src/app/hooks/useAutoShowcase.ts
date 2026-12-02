import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

interface UseAutoShowcaseOptions {
  containerRef: RefObject<HTMLElement | null>;
  intervalMs?: number;
  firstDelayMs?: number;
  enabled?: boolean;
  onTick: () => void;
}

/**
 * Reliable viewport- & hover-driven auto-play controller for interactive demos,
 * production showcases, and workflow visualizers.
 *
 * - Starts automatically when scrolled into view (`IntersectionObserver`).
 * - Suspends timers cleanly when scrolled off-screen to save CPU/battery.
 * - Hovering or focusing *engages* playback rather than freezing it (fixing static-feeling previews).
 * - Only pauses when the user explicitly clicks a control or hits the Pause toggle.
 * - Keeps content cycling even if the OS has `prefers-reduced-motion` toggled on
 *   (individual components swap motion transforms for calm crossfades instead of freezing content).
 */
export function useAutoShowcase({
  containerRef,
  intervalMs = 4600,
  firstDelayMs = 1600,
  enabled = true,
  onTick,
}: UseAutoShowcaseOptions) {
  const [isInView, setIsInView] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  const hasTickedInViewRef = useRef(false);
  const manualPauseRef = useRef(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const checkRect = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      if (rect.height > 0 && visiblePx > Math.min(80, rect.height * 0.12)) {
        setIsInView(true);
      }
    };

    checkRect();

    const observer = new IntersectionObserver(
      ([entry]) => {
        const intersecting =
          entry.isIntersecting || entry.intersectionRatio >= 0.08;
        setIsInView(intersecting);
        if (!intersecting) {
          hasTickedInViewRef.current = false;
        }
      },
      { threshold: [0, 0.08, 0.2], rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    if (!enabled || !isAutoPlaying || (!isInView && !isHovered)) return;

    let intervalTimer: number | undefined;
    const delay = hasTickedInViewRef.current ? intervalMs : firstDelayMs;

    const startTimer = window.setTimeout(() => {
      hasTickedInViewRef.current = true;
      onTickRef.current();
      intervalTimer = window.setInterval(() => {
        onTickRef.current();
      }, intervalMs);
    }, delay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalTimer !== undefined) {
        window.clearInterval(intervalTimer);
      }
    };
  }, [enabled, isAutoPlaying, isInView, isHovered, intervalMs, firstDelayMs]);

  const pause = useCallback(() => {
    manualPauseRef.current = true;
    setIsAutoPlaying(false);
  }, []);

  const resume = useCallback(() => {
    manualPauseRef.current = false;
    setIsAutoPlaying(true);
  }, []);

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlaying((prev) => {
      const next = !prev;
      manualPauseRef.current = !next;
      return next;
    });
  }, []);

  const engageOnHover = useCallback(() => {
    setIsHovered(true);
    if (!manualPauseRef.current && enabled) {
      setIsAutoPlaying(true);
    }
  }, [enabled]);

  const leaveHover = useCallback(() => {
    setIsHovered(false);
  }, []);

  return {
    isInView,
    isAutoPlaying,
    isHovered,
    pause,
    resume,
    toggleAutoPlay,
    hoverHandlers: {
      onMouseEnter: engageOnHover,
      onMouseLeave: leaveHover,
    },
  };
}
