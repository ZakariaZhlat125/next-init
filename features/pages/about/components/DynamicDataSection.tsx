'use client';

import { useEffect, useRef, useState } from 'react';

export function DynamicDataSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const [stat1, setStat1] = useState(0);
  const [stat3, setStat3] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp1: number | null = null;
    const step1 = (timestamp: number) => {
      if (!startTimestamp1) startTimestamp1 = timestamp;
      const progress = Math.min((timestamp - startTimestamp1) / 2000, 1);
      setStat1(Math.floor(progress * 128));
      if (progress < 1) {
        window.requestAnimationFrame(step1);
      }
    };
    window.requestAnimationFrame(step1);

    let startTimestamp3: number | null = null;
    const step3 = (timestamp: number) => {
      if (!startTimestamp3) startTimestamp3 = timestamp;
      const progress = Math.min((timestamp - startTimestamp3) / 2000, 1);
      setStat3(Math.floor(progress * 14));
      if (progress < 1) {
        window.requestAnimationFrame(step3);
      }
    };
    window.requestAnimationFrame(step3);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="px-margin py-xl bg-surface-container-lowest/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-container/30 to-transparent"></div>
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-xl">
        <div className="text-center">
          <div className="font-display-lg text-display-lg text-primary-container mb-xs">{stat1}</div>
          <div className="font-label-caps text-label-caps opacity-60">NODES_ONLINE</div>
        </div>
        <div className="text-center">
          <div className="font-display-lg text-display-lg text-primary-container mb-xs">0.04</div>
          <div className="font-label-caps text-label-caps opacity-60">AVG_LATENCY_MS</div>
        </div>
        <div className="text-center">
          <div className="font-display-lg text-display-lg text-primary-container mb-xs">{stat3}k</div>
          <div className="font-label-caps text-label-caps opacity-60">TPS_PEAK</div>
        </div>
        <div className="text-center">
          <div className="font-display-lg text-display-lg text-primary-container mb-xs">∞</div>
          <div className="font-label-caps text-label-caps opacity-60">SCALABILITY</div>
        </div>
      </div>
    </section>
  );
}
