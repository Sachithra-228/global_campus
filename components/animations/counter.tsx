"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type CounterProps = {
  value: string;
  duration?: number;
  className?: string;
};

function parseValue(value: string) {
  const numericPart = value.match(/[\d,.]+/)?.[0] ?? "0";
  const target = Number(numericPart.replace(/,/g, ""));
  const prefix = value.slice(0, value.indexOf(numericPart));
  const suffix = value.slice(value.indexOf(numericPart) + numericPart.length);
  const leadingZero = /^0\d/.test(numericPart);

  return { target, prefix, suffix, leadingZero };
}

export function Counter({ value, duration = 1300, className = "" }: CounterProps) {
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLParagraphElement | null>(null);
  const parsed = useMemo(() => parseValue(value), [value]);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) {
      return;
    }

    let raf = 0;
    let start: number | null = null;

    const tick = (timestamp: number) => {
      if (!start) {
        start = timestamp;
      }

      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(parsed.target * eased));

      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [duration, parsed.target, started]);

  const renderedValue = parsed.leadingZero
    ? String(current).padStart(2, "0")
    : current.toLocaleString();

  return (
    <p ref={ref} className={className}>
      {parsed.prefix}
      {renderedValue}
      {parsed.suffix}
    </p>
  );
}
