"use client";

import type { BeforeAfterPair } from "@/lib/before-after";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Drag-to-compare before/after. A full-size invisible range input drives the
 * split, so it works with mouse, touch and keyboard (arrow keys) alike. The
 * first time it scrolls into view the handle sweeps once to show it moves.
 */
function BeforeAfterSlider({ pair }: { pair: BeforeAfterPair }) {
  const [split, setSplit] = useState(50);
  const [touched, setTouched] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const element = frame.current;
    if (!element || touched || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        // 50 → 22 → 78 → 50 over ~1.8 s, eased.
        const keys = [50, 22, 78, 50];
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1800, 1);
          const seg = Math.min(Math.floor(t * 3), 2);
          const local = t * 3 - seg;
          const eased = local < 0.5 ? 2 * local * local : 1 - (-2 * local + 2) ** 2 / 2;
          setSplit(keys[seg] + (keys[seg + 1] - keys[seg]) * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [touched]);

  return (
    <figure className="ba-figure">
      <div ref={frame} className="ba-frame" style={{ ["--split" as string]: `${split}%` }}>
        <Image
          src={pair.after}
          alt={pair.afterAlt}
          fill
          sizes="(max-width: 960px) 100vw, 960px"
          className="ba-img"
        />
        <div className="ba-before" aria-hidden="true">
          <Image
            src={pair.before}
            alt=""
            fill
            sizes="(max-width: 960px) 100vw, 960px"
            className="ba-img"
          />
        </div>
        <span className="ba-chip ba-chip-before">Before</span>
        <span className="ba-chip ba-chip-after">After</span>
        <div className="ba-handle" aria-hidden="true">
          <span>
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </span>
        </div>
        <label htmlFor={id} className="sr-only">
          Drag to compare before and after: {pair.label}
        </label>
        <input
          id={id}
          className="ba-range"
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split}
          onChange={(event) => {
            setTouched(true);
            setSplit(Number(event.target.value));
          }}
          onPointerDown={() => setTouched(true)}
          aria-valuetext={`${Math.round(split)}% before`}
        />
      </div>
      <figcaption>
        <span>{pair.caption}</span>
        <em>Example repair</em>
      </figcaption>
    </figure>
  );
}

/**
 * "See the difference" block for the landers: a heading plus tabbed
 * before/after sliders, opening on the lander's own service.
 */
export function BeforeAfterSection({
  pairs,
  firstId,
  heading = "Wrecked in hours. Restored like it never happened.",
  sub = "Drag the slider to see what our crews leave behind: dry, clean, rebuilt and painted, ready to live in again.",
}: {
  pairs: BeforeAfterPair[];
  firstId?: string;
  heading?: string;
  sub?: string;
}) {
  const ordered = firstId
    ? [...pairs.filter((p) => p.id === firstId), ...pairs.filter((p) => p.id !== firstId)]
    : pairs;
  const [active, setActive] = useState(0);
  const pair = ordered[active];
  if (!pair) return null;

  return (
    <section className="ba-section" aria-labelledby="ba-heading">
      <div className="ba-section-inner">
        <p className="ba-eyebrow">See the difference</p>
        <h2 id="ba-heading">{heading}</h2>
        <p className="ba-sub">{sub}</p>
        <div className="ba-gallery">
          <div className="ba-tabs" role="tablist" aria-label="Repair examples">
            {ordered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                onClick={() => setActive(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          {/* key remounts the slider so a new tab starts centred and sweeps again. */}
          <BeforeAfterSlider key={pair.id} pair={pair} />
        </div>
      </div>
    </section>
  );
}
