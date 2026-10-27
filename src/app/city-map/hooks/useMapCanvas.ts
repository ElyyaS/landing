'use client';
import { useEffect, useRef } from 'react';
import type { CanvasSize } from '../map.types';
export function useMapCanvas(draw: (canvas: HTMLCanvasElement, size: CanvasSize) => void) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    let frame = 0;
    let lastDpr = 0;
    const render = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      if (rect.width > 0 && rect.height > 0) drawRef.current(canvas, {width:rect.width,height:rect.height,dpr});
      lastDpr = dpr;
    };
    const schedule = () => { cancelAnimationFrame(frame); frame=requestAnimationFrame(render); };
    const observer = new ResizeObserver(schedule);
    observer.observe(parent);
    const onDprChange = () => { if ((window.devicePixelRatio || 1) !== lastDpr) schedule(); };
    window.addEventListener('resize',onDprChange);
    document.addEventListener('visibilitychange',schedule);
    schedule();
    return () => { observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',onDprChange);document.removeEventListener('visibilitychange',schedule); };
  }, []);
  return canvasRef;
}
