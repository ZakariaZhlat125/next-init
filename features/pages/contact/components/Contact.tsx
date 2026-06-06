'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ContactDesktop } from './desktop/ContactDesktop';
import { ContactMobile } from './mobile/ContactMobile';

export function Contact() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return <ContactDesktop />;
  }

  return <ContactMobile />;
}
