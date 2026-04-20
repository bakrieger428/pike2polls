'use client';

import { useRideSignupClosed } from '@/components/RideSignupClosedProvider';

export function FooterSignupTrigger() {
  const { open } = useRideSignupClosed();
  return (
    <button
      type="button"
      onClick={open}
      className="text-body-md text-text-secondary hover:text-primary-600 focus-visible:outline-focus-ring focus-visible:outline-offset-2 rounded text-left bg-transparent p-0"
      aria-label="View rides signup status"
    >
      Sign Up
    </button>
  );
}
