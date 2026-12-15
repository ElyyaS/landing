"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type {
  ReactNode,
  PointerEvent,
  KeyboardEvent,
  TransitionEvent,
} from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface SystemsIntroductionsSliderProps {
  children: ReactNode;
  activeIndex: number;
  onChange: (index: number) => void;
  labels?: string[];
  ariaLabel?: string;
}

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 55;
const SWIPE_DIRECTION_RATIO = 1.3;

export function SystemsIntroductionsSlider({
  children,
  activeIndex,
  onChange,
  labels = [],
  ariaLabel = "اسلایدر",
}: SystemsIntroductionsSliderProps) {
  const slides = useMemo(() => Children.toArray(children), [children]);
  const total = slides.length;

  const startPoint = useRef<{ x: number; y: number } | null>(null);

  const pendingReset = useRef(false);
  const resetFrame = useRef<number | null>(null);

  const autoplayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextSlideRef = useRef<() => void>(() => {});

  const normalizedActiveIndex =
    total > 0 ? ((activeIndex % total) + total) % total : 0;

  const [visualIndex, setVisualIndex] = useState(normalizedActiveIndex + 1);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  const extendedSlides = useMemo(() => {
    if (total <= 1) return slides;

    return [slides[total - 1], ...slides, slides[0]];
  }, [slides, total]);

  // Normalize slide indexes.
  const normalizeIndex = useCallback(
    (index: number) => {
      if (total === 0) return 0;

      return ((index % total) + total) % total;
    },
    [total],
  );

  // Clear pending animation frame.
  const clearResetFrame = useCallback(() => {
    if (resetFrame.current !== null) {
      cancelAnimationFrame(resetFrame.current);
      resetFrame.current = null;
    }
  }, []);

  // Clear autoplay timer.
  const clearAutoplayTimer = useCallback(() => {
    if (autoplayTimer.current !== null) {
      clearTimeout(autoplayTimer.current);
      autoplayTimer.current = null;
    }
  }, []);

  // Restart autoplay delay after user interaction.
  const restartAutoplay = useCallback(() => {
    clearAutoplayTimer();
  }, [clearAutoplayTimer]);

  // Reset cloned slide to its real position without animation.
  const resetTransition = useCallback(
    (targetIndex: number) => {
      clearResetFrame();

      pendingReset.current = true;

      setTransitionEnabled(false);
      setVisualIndex(targetIndex);

      resetFrame.current = requestAnimationFrame(() => {
        resetFrame.current = requestAnimationFrame(() => {
          pendingReset.current = false;
          setTransitionEnabled(true);
          resetFrame.current = null;
        });
      });
    },
    [clearResetFrame],
  );

  // Navigate to a specific slide.
  const goToSlide = useCallback(
    (index: number) => {
      const nextIndex = normalizeIndex(index);

      if (nextIndex === normalizedActiveIndex) {
        restartAutoplay();
        return;
      }

      clearResetFrame();
      pendingReset.current = false;

      restartAutoplay();

      setTransitionEnabled(true);
      setVisualIndex(nextIndex + 1);

      onChange(nextIndex);
    },
    [
      normalizeIndex,
      normalizedActiveIndex,
      onChange,
      clearResetFrame,
      restartAutoplay,
    ],
  );

  // Navigate forward.
  const handleNext = useCallback(() => {
    if (total <= 1) return;

    const nextIndex = normalizeIndex(normalizedActiveIndex + 1);

    clearResetFrame();
    restartAutoplay();

    if (normalizedActiveIndex === total - 1) {
      pendingReset.current = true;

      setTransitionEnabled(true);
      setVisualIndex(total + 1);
    } else {
      pendingReset.current = false;

      setTransitionEnabled(true);
      setVisualIndex(normalizedActiveIndex + 2);
    }

    onChange(nextIndex);
  }, [
    total,
    normalizeIndex,
    normalizedActiveIndex,
    onChange,
    clearResetFrame,
    restartAutoplay,
  ]);

  // Navigate backward.
  const handlePrevious = useCallback(() => {
    if (total <= 1) return;

    const nextIndex = normalizeIndex(normalizedActiveIndex - 1);

    clearResetFrame();
    restartAutoplay();

    if (normalizedActiveIndex === 0) {
      pendingReset.current = true;

      setTransitionEnabled(true);
      setVisualIndex(0);
    } else {
      pendingReset.current = false;

      setTransitionEnabled(true);
      setVisualIndex(normalizedActiveIndex);
    }

    onChange(nextIndex);
  }, [
    total,
    normalizeIndex,
    normalizedActiveIndex,
    onChange,
    clearResetFrame,
    restartAutoplay,
  ]);

  // Keep latest navigation callback for autoplay.
  useEffect(() => {
    nextSlideRef.current = handleNext;
  }, [handleNext]);

  // Synchronize external activeIndex changes.
  useEffect(() => {
    if (total <= 1 || pendingReset.current) return;

    setVisualIndex(normalizedActiveIndex + 1);

    restartAutoplay();
  }, [normalizedActiveIndex, total, restartAutoplay]);

  // Autoplay with a single resettable timeout.
  useEffect(() => {
    if (total <= 1 || isPaused || !isDocumentVisible) {
      clearAutoplayTimer();
      return;
    }

    autoplayTimer.current = setTimeout(() => {
      autoplayTimer.current = null;
      nextSlideRef.current();
    }, AUTOPLAY_DELAY);

    return clearAutoplayTimer;
  }, [
    total,
    isPaused,
    isDocumentVisible,
    normalizedActiveIndex,
    clearAutoplayTimer,
  ]);

  // Pause autoplay when browser tab is hidden.
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden);
    };

    handleVisibilityChange();

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Cleanup timers and animation frames.
  useEffect(() => {
    return () => {
      clearAutoplayTimer();
      clearResetFrame();
    };
  }, [clearAutoplayTimer, clearResetFrame]);

  // Handle infinite loop reset after transition.
  const handleTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>, index: number) => {
      if (
        event.target !== event.currentTarget ||
        event.propertyName !== "transform" ||
        index !== visualIndex
      ) {
        return;
      }

      if (visualIndex === total + 1) {
        resetTransition(1);
      } else if (visualIndex === 0) {
        resetTransition(total);
      }
    },
    [visualIndex, total, resetTransition],
  );

  // Start dragging
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);

    startPoint.current = {
      x: event.clientX,
      y: event.clientY,
    };

    setIsDragging(true);
    setDragOffset(0);
  };

  // Follow finger movement
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!startPoint.current) return;

    const deltaX = event.clientX - startPoint.current.x;
    const deltaY = event.clientY - startPoint.current.y;

    if (Math.abs(deltaY) > Math.abs(deltaX) * SWIPE_DIRECTION_RATIO) {
      return;
    }

    setDragOffset(deltaX);
  };

  // Finish dragging
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!startPoint.current) return;

    const deltaX = event.clientX - startPoint.current.x;
    const deltaY = event.clientY - startPoint.current.y;

    startPoint.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD ||
      Math.abs(deltaX) < Math.abs(deltaY) * SWIPE_DIRECTION_RATIO
    ) {
      return;
    }

    // Match navigation with the finger movement.
    if (deltaX < 0) {
      handlePrevious();
    } else {
      handleNext();
    }
  };

  // Keyboard navigation.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleNext();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      handlePrevious();
    }
  };

  if (total === 0) return null;

  return (
    <div
      className="SystemsIntroductionsSlider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        className="slider-viewport"
        dir="rtl"
        tabIndex={0}
        role="region"
        aria-roledescription="اسلایدر"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerMove={handlePointerMove}
        onPointerCancel={() => {
          startPoint.current = null;
          setIsDragging(false);
          setDragOffset(0);
        }}
      >
        <div
          className={`slider-track ${
            transitionEnabled && !isDragging ? "" : "is-no-transition"
          }`}
        >
          {extendedSlides.map((slide, index) => (
            <div
              key={index}
              className="slider-slide"
              style={{
                transform: `translate3d(calc(${(visualIndex - index) * 100}% + ${dragOffset}px), 0, 0)`,
              }}
              onTransitionEnd={(event) => handleTransitionEnd(event, index)}
              aria-hidden={index !== visualIndex}
              inert={index !== visualIndex}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="slider-controls" dir="rtl">
        <button
          type="button"
          className="slider-arrow"
          onClick={handlePrevious}
          aria-label="اسلاید قبلی"
          disabled={total <= 1}
        >
          <ChevronRight size={21} aria-hidden="true" />
        </button>

        <div
          className="slider-pagination"
          role="group"
          aria-label="انتخاب اسلاید"
        >
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`slider-dot ${
                normalizedActiveIndex === index ? "is-active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`نمایش ${labels[index] ?? `اسلاید ${index + 1}`}`}
              aria-current={
                normalizedActiveIndex === index ? "true" : undefined
              }
            />
          ))}
        </div>

        <button
          type="button"
          className="slider-arrow"
          onClick={handleNext}
          aria-label="اسلاید بعدی"
          disabled={total <= 1}
        >
          <ChevronLeft size={21} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
