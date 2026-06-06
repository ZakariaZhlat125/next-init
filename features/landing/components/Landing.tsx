'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from './HeroSection';
import { CapabilitiesGrid } from './CapabilitiesGrid';
import { GlobalDeployment } from './GlobalDeployment';

gsap.registerPlugin(ScrollTrigger);

export function Landing() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = Array.from(containerRef.current?.children || []);
    
    sections.forEach((section: Element, index: number) => {
      gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.2,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col items-center w-full">
      <HeroSection />
      <CapabilitiesGrid />
      <GlobalDeployment />
    </div>
  );
}
