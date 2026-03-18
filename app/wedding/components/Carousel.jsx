"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCarousel } from "../hooks/useCarousel";
import { useSwipe } from "../hooks/useSwipe";

const variants = {
  enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

export default function Carousel({ images, onImageClick }) {
  const { currentIndex, next, prev, pause, resume, isPaused } = useCarousel(
    images.length
  );
  const swipeHandlers = useSwipe(next, prev);
  const directionRef = { current: 0 };

  const handleNext = () => {
    directionRef.current = 1;
    next();
  };

  const handlePrev = () => {
    directionRef.current = -1;
    prev();
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-black/5 dark:bg-white/5"
      onMouseEnter={pause}
      onMouseLeave={resume}
      {...swipeHandlers}
    >
      <div className="relative aspect-[16/10] w-full">
        <AnimatePresence initial={false} custom={directionRef.current}>
          <motion.div
            key={currentIndex}
            custom={directionRef.current}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 cursor-pointer"
            onClick={() => onImageClick?.(currentIndex)}
          >
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={currentIndex === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Chevrons */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-neutral-800/80 p-2 shadow-lg backdrop-blur-sm transition hover:bg-white dark:hover:bg-neutral-700 hidden md:block"
        aria-label="Previous image"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-neutral-800/80 p-2 shadow-lg backdrop-blur-sm transition hover:bg-white dark:hover:bg-neutral-700 hidden md:block"
        aria-label="Next image"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((_, i) => (
          <span
            key={i}
            className={`block h-2 w-2 rounded-full transition-all ${
              i === currentIndex ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Pause indicator */}
      {isPaused && (
        <div className="absolute top-3 right-3 rounded-full bg-black/40 px-2 py-1 text-xs text-white backdrop-blur-sm">
          Paused
        </div>
      )}
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
