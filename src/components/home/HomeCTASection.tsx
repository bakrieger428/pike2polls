'use client';

import { Container } from '@/components/layout';
import { useRideSignupClosed } from '@/components/RideSignupClosedProvider';

export function HomeCTASection() {
  const { open } = useRideSignupClosed();

  return (
    <section className="py-section bg-primary-600" aria-labelledby="cta-heading">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h2 id="cta-heading" className="text-display-lg font-bold text-white mb-6 text-balance">
            Ready to Vote? Let&apos;s Get You There.
          </h2>
          <p className="text-body-lg text-white/90 mb-8 text-balance">
            Don&apos;t let transportation stand in the way of your voice.
            Sign up today for your free ride to the polls.
          </p>
          <button
            type="button"
            onClick={open}
            className="btn bg-secondary-500 text-white px-8 py-4 text-body-lg min-h-[48px] inline-flex items-center justify-center gap-2 rounded-button font-medium transition-all duration-200 hover:bg-secondary-600 focus-visible:outline-focus-ring focus-visible:outline-offset-2"
          >
            Sign Up Now
          </button>
        </div>
      </Container>
    </section>
  );
}
