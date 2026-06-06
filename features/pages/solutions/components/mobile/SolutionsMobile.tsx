'use client';

import { HeroSection } from '../HeroSection';
import { BentoGridSolutions } from '../BentoGridSolutions';
import { DashboardSection } from '../DashboardSection';
import { CTASection } from '../CTASection';

export function SolutionsMobile() {
  return (
    <main className="pt-[100px] pb-xl px-gutter max-w-7xl mx-auto">
      <HeroSection />
      <BentoGridSolutions />
      <DashboardSection />
      <CTASection />
    </main>
  );
}
