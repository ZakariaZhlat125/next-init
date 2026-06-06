'use client';

import { HeroSection } from '../HeroSection';
import { OperativesGrid } from '../OperativesGrid';
import { BentoStatsSection } from '../BentoStatsSection';
import { JoinGridCTA } from '../JoinGridCTA';

export function TeamMobile() {
  return (
    <main className="pt-[100px] pb-xl px-gutter max-w-7xl mx-auto">
      <HeroSection />
      <OperativesGrid />
      <BentoStatsSection />
      <JoinGridCTA />
    </main>
  );
}
