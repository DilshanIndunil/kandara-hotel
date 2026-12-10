"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!barRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}

/** Verbatim Journova Text Reveal: opacity 0->1, y (30/40px)->0, 900ms cubic-bezier(0.22,1,0.36,1) */
export function RevealText({
  children,
  delay = 0,
  y = 40,
  duration = 900,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const cssVars = {
    "--reveal-y": `${y}px`,
    "--reveal-dur": `${duration}ms`,
  } as React.CSSProperties;

  if (immediate) {
    return (
      <div
        className={`reveal-immediate-text ${className}`}
        style={delay > 0 ? { ...cssVars, animationDelay: `${delay}ms` } : cssVars}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`reveal-text ${visible ? "is-visible" : ""} ${className}`}
      style={delay > 0 ? { ...cssVars, transitionDelay: `${delay}ms` } : cssVars}
    >
      {children}
    </div>
  );
}

/** Verbatim Journova Media/Card Reveal: opacity 0->1, y (50/60/80px)->0, 900ms/1100ms [0.22,1,0.36,1] */
export function RevealMedia({
  children,
  delay = 0,
  y = 60,
  scale = 1,
  duration = 900,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const cssVars = {
    "--reveal-y": `${y}px`,
    "--reveal-scale": `${scale}`,
    "--reveal-dur": `${duration}ms`,
  } as React.CSSProperties;

  if (immediate) {
    return (
      <div
        className={`reveal-immediate-media ${className}`}
        style={delay > 0 ? { ...cssVars, animationDelay: `${delay}ms` } : cssVars}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`reveal-media ${visible ? "is-visible" : ""} ${className}`}
      style={delay > 0 ? { ...cssVars, transitionDelay: `${delay}ms` } : cssVars}
    >
      {children}
    </div>
  );
}

/** SSR-safe metric counter: renders final target in SSR HTML, animates 0 -> target on scroll */
export function CountUpNumber({
  target,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  const [display, setDisplay] = useState<string>(`${format(target)}${suffix}`);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1400;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(`${format(target * eased)}${suffix}`);
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(`${format(target)}${suffix}`);
            }
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const next = window.scrollY > 700;
      setVisible((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`hidden md:inline-flex fixed right-5 bottom-5 z-30 h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--linen)] text-[var(--olive)] shadow-sm transition-all duration-300 hover:bg-[var(--olive)] hover:text-[var(--white)] hover:border-[var(--olive)] cursor-pointer ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}
