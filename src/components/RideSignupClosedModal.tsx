'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui';

interface RideSignupClosedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RideSignupClosedModal({ isOpen, onClose }: RideSignupClosedModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll, manage focus, and ESC key when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const originalStyle = window.document.body.style.overflow;
    const originalPaddingRight = window.document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Focus the close button when the modal opens
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalStyle;
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = originalPaddingRight;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-closed-title"
        aria-describedby="signup-closed-body"
        className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-border-light">
          <h3
            id="signup-closed-title"
            className="text-heading-xl font-semibold text-text-primary"
          >
            Rides Signup Closed
          </h3>
        </div>

        {/* Body */}
        <div className="p-6">
          <p
            id="signup-closed-body"
            className="text-body-md text-text-secondary"
          >
            I&apos;m sorry, at this time we cannot accept any new signups for Rides To the Polls.
          </p>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border-light flex justify-end">
          <Button ref={closeBtnRef} variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
