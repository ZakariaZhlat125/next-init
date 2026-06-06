'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { HeroAboutDesktop } from './desktop/HeroAboutDesktop';
import { MissionPanelDesktop } from './desktop/MissionPanelDesktop';
import { VisionTimelineDesktop } from './desktop/VisionTimelineDesktop';
import { DynamicStatsDesktop } from './desktop/DynamicStatsDesktop';
import { HeroAboutMobile } from './mobile/HeroAboutMobile';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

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

  if (isDesktop) {
    return (
      <main ref={containerRef} className="pt-xl min-h-screen">
        <HeroAboutDesktop />
        <MissionPanelDesktop />
        <VisionTimelineDesktop />
        <DynamicStatsDesktop />
      </main>
    );
  }

  return (
    <main ref={containerRef} className="flex-1 p-gutter max-w-7xl mx-auto w-full pt-[80px]">
      <HeroAboutMobile />
    </main>
  );
}
