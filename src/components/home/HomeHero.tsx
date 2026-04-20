'use client';

import { HeroSection } from '@/components/HeroSection';
import { useRideSignupClosed } from '@/components/RideSignupClosedProvider';

export function HomeHero() {
  const { open } = useRideSignupClosed();
  return <HeroSection onPrimaryClick={open} />;
}
