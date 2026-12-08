"use client";

import { useEffect, useState } from "react";

export interface TypeSegment {
  text: string;
  className?: string;
}

interface TypewriterProps {
  segments: TypeSegment[];
  /** Delay before typing starts, in milliseconds. */
  delay?: number;
}

// Long titles type faster so every header finishes in roughly the same time.
const targetDurationMs = 1500;
const maxMsPerChar = 60;

/**
 * Visual typing effect. It is `aria-hidden`: the parent must render the full
 * text for assistive tech and crawlers (e.g. an `sr-only` copy).
 * Untyped characters stay in the layout (transparent) so nothing reflows.
 */
export function Typewriter({ segments, delay = 150 }: TypewriterProps) {
  const total = segments.reduce((sum, segment) => sum + segment.text.length, 0);
  const msPerChar = Math.min(maxMsPerChar, targetDurationMs / Math.max(total, 1));
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let startTime: number | undefined;

    const tick = (now: number) => {
      startTime ??= now + delay;
      const next = reduceMotion
        ? total
        : Math.max(0, Math.min(total, Math.floor((now - startTime) / msPerChar)));
      setTyped(next);
      if (next < total) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total, msPerChar, delay]);

  const offsets: number[] = [];
  let offset = 0;
  for (const segment of segments) {
    offsets.push(offset);
    offset += segment.text.length;
  }
  const isDone = typed >= total;

  return (
    <span aria-hidden="true">
      {segments.map((segment, index) => {
        const start = offsets[index];
        const visibleLength = Math.max(0, Math.min(segment.text.length, typed - start));
        const isCaretSegment = isDone
          ? index === segments.length - 1
          : typed >= start && typed < start + segment.text.length;

        return (
          <span key={index}>
            {visibleLength > 0 && (
              <span className={segment.className}>{segment.text.slice(0, visibleLength)}</span>
            )}
            {isCaretSegment && (
              <span className="relative inline-block w-0">
                <span className="animate-caret absolute -bottom-[0.1em] left-[0.06em] h-[0.95em] w-[0.07em] min-w-0.5 rounded-full bg-accent" />
              </span>
            )}
            <span className="opacity-0">{segment.text.slice(visibleLength)}</span>
          </span>
        );
      })}
    </span>
  );
}
