'use client';

import { HeroSection } from '../HeroSection';
import { FeaturedCaseStudy } from '../FeaturedCaseStudy';
import { BentoGridDeployments } from '../BentoGridDeployments';
import { TerminalSection } from '../TerminalSection';

export function CaseStudiesDesktop() {
  return (
    <main className="pt-[120px] pb-xl px-margin max-w-screen-2xl mx-auto">
      <HeroSection />
      <FeaturedCaseStudy />
      <BentoGridDeployments />
      <TerminalSection />
    </main>
  );
}
