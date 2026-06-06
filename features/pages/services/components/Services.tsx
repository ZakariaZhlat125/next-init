'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ServicesDesktop } from './desktop/ServicesDesktop';
import { ServicesMobile } from './mobile/ServicesMobile';

export function Services() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return <ServicesDesktop />;
  }

  return <ServicesMobile />;
}
