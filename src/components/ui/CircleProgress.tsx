"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

interface CircleProgressProps {
    value: number;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
}

export function CircleProgress({
  value,
  size = 120,
  stroke = 10,
  label,
  className,
}: CircleProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useMotionValue(reduce ? value : 0);
  const dashOffset = useTransform(
    progress,
    (latest) => circumference * (1 - Math.min(Math.max(latest, 0), 100) / 100),
  );
  const display = useTransform(progress, (latest) =>
    String(Math.round(latest)),
  );

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(progress, value, {
      duration: 1.6,
      ease: [0.21, 0.47, 0.32, 0.98],
    });
    return controls.stop;
  }, [inView, reduce, value, progress]);

  const ratio = value / 100;
  const stopColor = ratio >= 0.9 ? "#10b981" : ratio >= 0.5 ? "#8b5cf6" : "#f59e0b";

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ? `${label}: ${value} из 100` : `${value} из 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stopColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: dashOffset }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <motion.text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-slate-900"
          style={{ fontSize: size * 0.3, fontWeight: 600 }}
        >
          {display}
        </motion.text>
      </svg>
    </div>
  );
}
