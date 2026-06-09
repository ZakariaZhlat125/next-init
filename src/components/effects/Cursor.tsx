'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/animation/gsap';

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    document.documentElement.classList.add('cursor-none');

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.5, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1 });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1 });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onEnterHover = () => {
      gsap.to(cursor, { scale: 2.2, duration: 0.3, ease: 'power2.out' });
      gsap.to(dot, { scale: 0, duration: 0.2 });
    };

    const onLeaveHover = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3, ease: 'power2.out' });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove);

    const hoverTargets = document.querySelectorAll<HTMLElement>('[data-cursor="hover"], a, button');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', onEnterHover);
      el.addEventListener('mouseleave', onLeaveHover);
    });

    const observer = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>('[data-cursor="hover"]:not([data-cursor-bound])').forEach((el) => {
        el.setAttribute('data-cursor-bound', '');
        el.addEventListener('mouseenter', onEnterHover);
        el.addEventListener('mouseleave', onLeaveHover);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.classList.remove('cursor-none');
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60 pointer-events-none z-[9999] mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
