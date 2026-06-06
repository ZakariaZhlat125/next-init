'use client';

import { HeroSection } from '../HeroSection';
import { FeaturedCaseStudy } from '../FeaturedCaseStudy';
import { BentoGridDeployments } from '../BentoGridDeployments';
import { TerminalSection } from '../TerminalSection';

export function CaseStudiesMobile() {
  return (
    <main className="pt-[100px] pb-xl px-gutter max-w-7xl mx-auto">
      <HeroSection />
      <FeaturedCaseStudy />
      <BentoGridDeployments />
      <TerminalSection />
    </main>
  );
}
