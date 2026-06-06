'use client';

import { HeroSection } from '../HeroSection';
import { ServiceBentoGrid } from '../ServiceBentoGrid';
import { SecondaryFeatures } from '../SecondaryFeatures';

export function ServicesMobile() {
  return (
    <main className="pt-[100px] pb-xl px-gutter max-w-7xl mx-auto">
      <HeroSection />
      <ServiceBentoGrid />
      <SecondaryFeatures />
    </main>
  );
}
