'use client';

import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/animation/gsap';

export function useSplitText<T extends HTMLElement = HTMLElement>(options: {
  type?: 'words' | 'chars';
  stagger?: number;
  duration?: number;
  start?: string;
} = {}) {
  const ref = useRef<T>(null);
  const { type = 'words', stagger = 0.06, duration = 0.75, start = 'top 85%' } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const originalHTML = el.innerHTML;
    const text = el.textContent || '';
    const units = type === 'chars' ? text.split('') : text.split(' ');

    el.innerHTML = units
      .map(
        (unit, i) =>
          `<span class="split-unit" style="display:inline-block;overflow:hidden;vertical-align:top;${type === 'words' && i < units.length - 1 ? 'margin-right:0.25em;' : ''}">`+
          `<span class="split-inner" style="display:inline-block;transform:translateY(100%)">${unit}</span></span>`
      )
      .join('');

    const inners = el.querySelectorAll<HTMLElement>('.split-inner');

    const tween = gsap.to(inners, {
      y: 0,
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === el) st.kill();
      });
      el.innerHTML = originalHTML;
    };
  }, [type, stagger, duration, start]);

  return ref;
}
