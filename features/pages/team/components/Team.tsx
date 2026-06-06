'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { TeamDesktop } from './desktop/TeamDesktop';
import { TeamMobile } from './mobile/TeamMobile';

export function Team() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return <TeamDesktop />;
  }

  return <TeamMobile />;
}
