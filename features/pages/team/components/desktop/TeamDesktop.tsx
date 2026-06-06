'use client';

import { HeroSection } from '../HeroSection';
import { OperativesGrid } from '../OperativesGrid';
import { BentoStatsSection } from '../BentoStatsSection';
import { JoinGridCTA } from '../JoinGridCTA';

export function TeamDesktop() {
  return (
    <main className="pt-32 pb-xl px-margin max-w-screen-2xl mx-auto">
      <HeroSection />
      <OperativesGrid />
      <BentoStatsSection />
      <JoinGridCTA />
    </main>
  );
}
