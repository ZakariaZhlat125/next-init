'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CaseStudiesDesktop } from './desktop/CaseStudiesDesktop';
import { CaseStudiesMobile } from './mobile/CaseStudiesMobile';

export function CaseStudies() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return <CaseStudiesDesktop />;
  }

  return <CaseStudiesMobile />;
}
