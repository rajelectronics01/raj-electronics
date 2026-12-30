"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/Icons";
import styles from "./AutoScroller.module.css";

interface Props {
  children: ReactNode;
  label: string;
  /** Pixels per second. */
  speed?: number;
}

/**
 * A row that drifts sideways in a seamless loop. It is a real scroll container,
 * so it can also be swiped, scrolled or moved with the arrows. It rests while
 * hovered, touched, focused, off screen or paused. For visitors who have asked
 * their device for reduced motion it drifts at half speed, and Pause stops it.
 */
export default function AutoScroller({ children, label, speed = 40 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const resting = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;
    const pace = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? speed / 2 : speed;

    let frame = 0;
    let last = 0;
    let position = el.scrollLeft;
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      // The visitor (or an arrow) moved it: carry on from where they left it.
      if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft;
      if (!resting.current) {
        const half = el.scrollWidth / 2;
        position += (pace * elapsed) / 1000;
        if (position >= half) position -= half;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, speed]);

  const step = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const distance = Math.min(el.clientWidth * 0.8, 700);
    // Hop to the identical copy first so neither end is ever a dead stop.
    if (direction < 0 && el.scrollLeft < distance) el.scrollLeft += half;
    if (direction > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resting.current = true;
    el.scrollBy({ left: distance * direction, behavior: reduced ? "auto" : "smooth" });
    window.setTimeout(() => { resting.current = el.matches(":hover, :focus-within"); }, 900);
  };

  const rest = () => { resting.current = true; };
  const resume = () => { resting.current = false; };

  return (
    <div className={styles.wrap} role="region" aria-label={label}>
      <div
        ref={ref}
        className={styles.viewport}
        onPointerEnter={rest}
        onPointerLeave={resume}
        onTouchStart={rest}
        onTouchEnd={() => window.setTimeout(resume, 1500)}
        onFocus={rest}
        onBlur={resume}
      >
        <div className={styles.set}>{children}</div>
        <div className={styles.set} aria-hidden="true" inert>{children}</div>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => step(-1)} aria-label="Previous"><ChevronLeftIcon width={20} height={20} /></button>
        <button type="button" onClick={() => setPaused((p) => !p)} className={styles.pause}>{paused ? "Play" : "Pause"}</button>
        <button type="button" onClick={() => step(1)} aria-label="Next"><ChevronRightIcon width={20} height={20} /></button>
      </div>
    </div>
  );
}
