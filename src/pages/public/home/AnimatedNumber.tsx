import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useScrollReveal } from './motion';

export function AnimatedNumber({
  target,
  prefix = '',
  suffix = '',
  duration = 1400,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [animatedCount, setAnimatedCount] = useState(0);
  const { ref, isInView } = useScrollReveal(0.45);
  const reduceMotion = useReducedMotion();
  const count = reduceMotion ? target : animatedCount;

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const start = performance.now();
    let frame = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedCount(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target, duration, reduceMotion]);

  return (
    <span ref={ref} className="mono-num tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
