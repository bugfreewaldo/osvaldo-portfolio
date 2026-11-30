"use client";

import { useEffect, useState } from "react";

/**
 * Terminal line that types each phrase, pauses, deletes it and moves on.
 * The first phrase is server-rendered in full, and stays put under
 * prefers-reduced-motion. Screen readers get the first phrase only.
 */
export default function TypedLine({ phrases, className }: { phrases: string[]; className?: string }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let pos = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      if (deleting) {
        pos -= 1;
        setText(phrases[index].slice(0, pos));
        if (pos === 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
          timer = window.setTimeout(tick, 320);
        } else {
          timer = window.setTimeout(tick, 16);
        }
      } else {
        pos += 1;
        setText(phrases[index].slice(0, pos));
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
    <p className={className} aria-label={phrases[0]}>
      <span aria-hidden="true">
        <span className="text-zinc-600 dark:text-zinc-400">&gt; </span>
        {text}
        <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-zinc-400 dark:bg-zinc-500" />
      </span>
    </p>
  );
}
