"use client";

import { useEffect, useRef } from "react";

/**
 * Terminal line that types each phrase, pauses, deletes it and moves on.
 *
 * The visible text is drawn from a data attribute by CSS (`.typed::after` in
 * globals.css) instead of being a text node. That keeps the constantly
 * changing text out of the accessibility tree and stops the browser counting
 * every retyped phrase as a new "largest contentful paint". Screen readers get
 * the first phrase once. Under prefers-reduced-motion the first phrase stays.
 */
export default function TypedLine({ phrases, className }: { phrases: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let pos = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      if (deleting) {
        pos -= 1;
        node.dataset.text = phrases[index].slice(0, pos);
        if (pos === 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
          timer = window.setTimeout(tick, 320);
        } else {
          timer = window.setTimeout(tick, 16);
        }
      } else {
        pos += 1;
        node.dataset.text = phrases[index].slice(0, pos);
        if (pos === phrases[index].length) {
          deleting = true;
          timer = window.setTimeout(tick, 2400);
        } else {
          timer = window.setTimeout(tick, 30 + Math.random() * 28);
        }
      }
    };

    timer = window.setTimeout(tick, 2600);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return (
    <p className={className}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        <span className="text-zinc-400 dark:text-zinc-500">&gt; </span>
        <span ref={ref} className="typed" data-text={phrases[0]} />
        <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-zinc-400 dark:bg-zinc-500" />
      </span>
    </p>
  );
}
