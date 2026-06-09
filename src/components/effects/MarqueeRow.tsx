'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/animation/gsap';

interface MarqueeRowProps {
  items: React.ReactNode[];
  speed?: number;
  direction?: 'ltr' | 'rtl';
}

export function MarqueeRow({ items, speed = 40, direction = 'ltr' }: MarqueeRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const totalWidth = track.scrollWidth / 2;
    const dur = totalWidth / speed;

    const from = direction === 'rtl' ? -totalWidth : 0;
    const to = direction === 'rtl' ? 0 : -totalWidth;

    gsap.set(track, { x: from });

    tweenRef.current = gsap.to(track, {
      x: to,
      duration: dur,
      ease: 'none',
      repeat: -1,
    });

    const pause = () => tweenRef.current?.pause();
    const play = () => tweenRef.current?.play();

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', play);

    return () => {
      tweenRef.current?.kill();
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', play);
    };
  }, [speed, direction]);

  const doubled = [...items, ...items];

  return (
    <div className="marquee-mask overflow-hidden relative">
      <div ref={trackRef} className="flex items-center gap-xl whitespace-nowrap will-change-transform">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex-shrink-0 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
