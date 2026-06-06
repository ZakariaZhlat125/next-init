'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { SolutionsDesktop } from './desktop/SolutionsDesktop';
import { SolutionsMobile } from './mobile/SolutionsMobile';

export function Solutions() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return <SolutionsDesktop />;
  }

  return <SolutionsMobile />;
}
