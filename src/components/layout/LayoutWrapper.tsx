'use client';

import { useState } from 'react';
import { Header } from './Header';
import { useRideSignupClosed } from '@/components/RideSignupClosedProvider';

export interface LayoutWrapperProps {
  children: React.ReactNode;
}

/**
 * LayoutWrapper - Client component for interactive layout elements
 * Handles mobile menu state while keeping layout as server component
 */
export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { open } = useRideSignupClosed();

  return (
    <>
      <Header
        siteName="Pike2ThePolls"
        navItems={[
          { label: 'Home', href: '/' },
          { label: 'Volunteer', href: '/volunteer' },
          { label: 'FAQ', href: '/faq' },
          { label: 'Rides to the Polls', href: '/rides-to-polls' },
        ]}
        cta={{ label: 'Sign Up', onClick: open, ariaLabel: 'View rides signup status' }}
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />
      {children}
    </>
  );
}
