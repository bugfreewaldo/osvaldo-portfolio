"use client";

import { useEffect, useRef } from "react";

/**
 * Counts from 0 up to the number in `value` ("17+" -> 0+ … 17+) the first time
 * it scrolls into view. The final value is what the server renders, so it is
 * what crawlers, no-JS visitors and reduced-motion visitors see.
 */
export default function CountUp({ value, duration = 1400, className }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (!node || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    let frame = 0;
    node.textContent = `${prefix}0${suffix}`;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          node.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
