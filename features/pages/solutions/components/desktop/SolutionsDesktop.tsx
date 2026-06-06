'use client';

import { HeroSection } from '../HeroSection';
import { BentoGridSolutions } from '../BentoGridSolutions';
import { DashboardSection } from '../DashboardSection';
import { CTASection } from '../CTASection';

export function SolutionsDesktop() {
  return (
    <main className="pt-32 pb-xl px-margin max-w-screen-2xl mx-auto">
      <HeroSection />
      <BentoGridSolutions />
      <DashboardSection />
      <CTASection />
    </main>
  );
}
