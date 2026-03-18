"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export function useCarousel(length, interval = 4000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % length);
  }, [length]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + length) % length);
  }, [length]);

  const goTo = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  useEffect(() => {
    if (isPaused || length <= 1) return;

    timerRef.current = setInterval(next, interval);
    return () => clearInterval(timerRef.current);
  }, [isPaused, next, interval, length]);

  return { currentIndex, next, prev, goTo, pause, resume, isPaused };
}
