"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";

export function useReveal<T extends HTMLElement>(ref?: React.RefObject<T | null>) {
  const fallbackRef = useRef<T>(null);
  const activeRef = ref || fallbackRef;
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const current = activeRef.current;
    if (!current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.12 }
    );
    observer.observe(current);
    return () => observer.unobserve(current);
  }, [activeRef]);
  return { activeRef, isVisible };
}
