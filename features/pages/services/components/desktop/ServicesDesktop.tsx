'use client';

import { HeroSection } from '../HeroSection';
import { ServiceBentoGrid } from '../ServiceBentoGrid';
import { SecondaryFeatures } from '../SecondaryFeatures';

export function ServicesDesktop() {
  return (
    <main className="pt-32 pb-xl px-margin max-w-screen-2xl mx-auto">
      <HeroSection />
      <ServiceBentoGrid />
      <SecondaryFeatures />
    </main>
  );
}
