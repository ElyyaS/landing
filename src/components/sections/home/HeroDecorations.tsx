"use client";

import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { ThemeImage } from "@/components/common/theme/ThemeImage";

type PointerPosition = {
  x: number;
  y: number;
};

export function HeroDecorations() {
  const diamondRef = useRef<HTMLSpanElement>(null);
  const medallionRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);
  const animateRef = useRef<() => void>(() => {});
  const targetRef = useRef<PointerPosition>({ x: 0, y: 0 });
  const currentRef = useRef<PointerPosition>({ x: 0, y: 0 });

  const animate = useCallback(() => {
    frameRef.current = null;

    const target = targetRef.current;
    const current = currentRef.current;

    current.x += (target.x - current.x) * 0.12;
    current.y += (target.y - current.y) * 0.12;

    diamondRef.current?.style.setProperty(
      "--hero-pointer-x",
      `${current.x * 10}px`,
    );
    diamondRef.current?.style.setProperty(
      "--hero-pointer-y",
      `${current.y * 8}px`,
    );
    medallionRef.current?.style.setProperty(
      "--hero-pointer-x",
      `${current.x * 15}px`,
    );
    medallionRef.current?.style.setProperty(
      "--hero-pointer-y",
      `${current.y * 12}px`,
    );

    if (
      Math.abs(target.x - current.x) > 0.01 ||
      Math.abs(target.y - current.y) > 0.01
    ) {
      frameRef.current = window.requestAnimationFrame(() => {
        animateRef.current();
      });
    }
  }, []);

  const scheduleAnimation = useCallback(() => {
    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(animate);
    }
  }, [animate]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse") return;

      const bounds = event.currentTarget.getBoundingClientRect();
      targetRef.current = {
        x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
      };
      scheduleAnimation();
    },
    [scheduleAnimation],
  );

  const resetPointer = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    scheduleAnimation();
  }, [scheduleAnimation]);

  useEffect(() => {
    animateRef.current = animate;

    return () => {
      animateRef.current = () => {};

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [animate]);

  return (
    <>
      <div className="home-hero-atmosphere" aria-hidden="true">
        <span className="home-hero-orbit home-hero-orbit--outer" />
        <span className="home-hero-orbit home-hero-orbit--inner" />

        <span
          ref={diamondRef}
          className="home-hero-element home-hero-element--diamond"
        >
          <span className="home-hero-element-entry">
            <ThemeImage
              lightSrc="/hero/element-diamond-light.webp"
              darkSrc="/hero/element-diamond-dark.webp"
              alt=""
              fill
              loading="eager"
              fetchPriority="low"
              sizes="(max-width: 767px) 24vw, 12vw"
              className="pointer-events-none object-contain"
            />
          </span>
        </span>

        <span
          ref={medallionRef}
          className="home-hero-element home-hero-element--medallion"
        >
          <span className="home-hero-element-entry">
            <ThemeImage
              lightSrc="/hero/element-medallion-light.webp"
              darkSrc="/hero/element-medallion-dark.webp"
              alt=""
              fill
              loading="eager"
              fetchPriority="low"
              sizes="(max-width: 767px) 22vw, 11vw"
              className="pointer-events-none object-contain"
            />
          </span>
        </span>
      </div>

      <div
        className="home-hero-parallax-zone"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      />
    </>
  );
}
