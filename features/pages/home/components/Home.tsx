'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { HeroDesktop } from './desktop/HeroDesktop';
import { CapabilitiesDesktop } from './desktop/CapabilitiesDesktop';
import { GlobalNodesDesktop } from './desktop/GlobalNodesDesktop';
import { HeroMobile } from './mobile/HeroMobile';
import { StatsMobile } from './mobile/StatsMobile';
import { CapabilitiesMobile } from './mobile/CapabilitiesMobile';

export function Home() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return (
      <main className="flex-1 flex flex-col items-center">
        <HeroDesktop />
        <CapabilitiesDesktop />
        <GlobalNodesDesktop />
      </main>
    );
  }

  return (
    <main className="flex-grow pt-xl mt-md max-w-7xl mx-auto w-full">
      <HeroMobile />
      <StatsMobile />
      <CapabilitiesMobile />
    </main>
  );
}
