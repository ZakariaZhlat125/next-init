'use client';

import { useRef, useEffect } from 'react';
import { gsap } from '@/lib/animation/gsap';

export function useTilt<T extends HTMLElement = HTMLDivElement>(maxAngle = 8) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const xTo = gsap.quickTo(el, 'rotateX', { duration: 0.4, ease: 'power2.out' });
    const yTo = gsap.quickTo(el, 'rotateY', { duration: 0.4, ease: 'power2.out' });

    el.style.transformStyle = 'preserve-3d';
    el.style.willChange = 'transform';

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const px = (e.clientX - cx) / (rect.width / 2);
      const py = (e.clientY - cy) / (rect.height / 2);
      yTo(px * maxAngle);
      xTo(-py * maxAngle);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      el.style.willChange = '';
      gsap.set(el, { rotateX: 0, rotateY: 0 });
    };
  }, [maxAngle]);

  return ref;
}
