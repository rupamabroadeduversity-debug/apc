"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({
  value,
  suffix = "",
}: {
  value: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const numericValue = Number.parseInt(value, 10);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 24, stiffness: 90 });
  const display = useTransform(springValue, (latest) => `${Math.round(latest)}${suffix}`);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (inView && Number.isFinite(numericValue)) {
      motionValue.set(numericValue);
    }
  }, [inView, motionValue, numericValue]);

  if (!Number.isFinite(numericValue)) {
    return <span>{value}{suffix}</span>;
  }

  return <motion.span ref={ref}>{display}</motion.span>;
}
