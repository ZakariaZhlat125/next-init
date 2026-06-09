'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/animation/gsap';

interface RevealOptions {
  y?: number;
  x?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  selector?: string;
}

export function useReveal<T extends HTMLElement = HTMLElement>(options: RevealOptions = {}) {
  const containerRef = useRef<T>(null);

  const {
    y = 40,
    x = 0,
    opacity = 0,
    duration = 0.8,
    stagger = 0.12,
    delay = 0,
    start = 'top 85%',
    selector,
  } = options;

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !containerRef.current) return;

      const targets = selector
        ? containerRef.current.querySelectorAll(selector)
        : [containerRef.current];

      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y, x, opacity },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: containerRef, dependencies: [] }
  );

  return containerRef;
}
