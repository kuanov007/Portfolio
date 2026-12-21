import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export function CursorSpotlight() {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    const el = layerRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let hasMoved = false;

    const paint = () => {
      rafId = null;
      el.style.setProperty('--mx', `${targetX}px`);
      el.style.setProperty('--my', `${targetY}px`);
      if (!hasMoved) {
        hasMoved = true;
        el.style.opacity = '1';
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(paint);
      }
    };

    const handlePointerLeave = () => {
      el.style.opacity = '0';
      hasMoved = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="cursor-spotlight pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-500"
    />
  );
}
