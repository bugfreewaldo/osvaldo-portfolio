"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** vertical travel in px */
  y?: number;
  /** initial delay in ms */
  delay?: number;
  /** if set, reveal the direct children one by one, this many ms apart */
  staggerMs?: number;
  duration?: number;
  /** animate every time it enters the viewport (default: once) */
  repeat?: boolean;
};

/**
 * Scroll reveal driven by CSS transitions (see "Scroll reveal" in globals.css),
 * so the browser animates opacity and translate without per-frame JavaScript.
 *
 * Fail-visible: the hidden state only applies while <html> has the `js` class,
 * which the inline script in layout.tsx removes again if the app never hydrates.
 * Under prefers-reduced-motion nothing is hidden or moved.
 *
 * In stagger mode each child is observed on its own, so cards further down a
 * long grid still animate when they scroll into view (not only the first row).
 */
export default function Reveal({ children, className, y = 24, delay = 0, staggerMs, duration = 800, repeat = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets: HTMLElement[] = staggerMs ? (Array.from(root.children) as HTMLElement[]) : [root];
    const timers = new Map<HTMLElement, number>();

    const show = (node: HTMLElement, wait: number) => {
      node.style.setProperty("--rv-delay", `${wait}ms`);
      node.setAttribute("data-revealed", "");
      // Once the transition is over, hand the element back to its own styles
      // (hover transitions and so on).
      timers.set(
        node,
        window.setTimeout(() => node.setAttribute("data-reveal-done", ""), wait + duration + 60)
      );
    };

    const hide = (node: HTMLElement) => {
      const t = timers.get(node);
      if (t) window.clearTimeout(t);
      node.removeAttribute("data-revealed");
      node.removeAttribute("data-reveal-done");
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      targets.forEach((node) => {
        node.setAttribute("data-revealed", "");
        node.setAttribute("data-reveal-done", "");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            show(node, delay + (staggerMs ? staggerMs * order++ : 0));
            if (!repeat) io.unobserve(node);
          } else if (repeat) {
            hide(node);
          }
        }
      },
      // Fire as soon as any part is on screen: a margin here would leave a short
      // block at the very bottom of a page hidden forever.
      { threshold: 0 }
    );
    targets.forEach((node) => io.observe(node));

    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [delay, staggerMs, duration, repeat]);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={staggerMs ? "stagger" : "self"}
      style={{ "--reveal-y": `${y}px`, "--reveal-d": `${duration}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
