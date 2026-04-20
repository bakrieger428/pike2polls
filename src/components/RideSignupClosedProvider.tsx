'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  Suspense,
} from 'react';
import { useSearchParams } from 'next/navigation';
import { RideSignupClosedModal } from './RideSignupClosedModal';

interface RideSignupClosedContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const RideSignupClosedContext = createContext<RideSignupClosedContextValue>({
  isOpen: false,
  open: () => {
    throw new Error('useRideSignupClosed must be used within RideSignupClosedProvider');
  },
  close: () => {
    throw new Error('useRideSignupClosed must be used within RideSignupClosedProvider');
  },
});

export function useRideSignupClosed(): RideSignupClosedContextValue {
  return useContext(RideSignupClosedContext);
}

interface RidesClosedQueryWatcherProps {
  onOpen: () => void;
}

function RidesClosedQueryWatcher({ onOpen }: RidesClosedQueryWatcherProps) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('ridesClosed') === '1') {
      onOpen();
    }
  }, [searchParams, onOpen]);

  return null;
}

interface RideSignupClosedProviderProps {
  children: React.ReactNode;
}

export function RideSignupClosedProvider({ children }: RideSignupClosedProviderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <RideSignupClosedContext.Provider value={{ isOpen, open, close }}>
      <Suspense fallback={null}>
        <RidesClosedQueryWatcher onOpen={open} />
      </Suspense>
      {children}
      <RideSignupClosedModal isOpen={isOpen} onClose={close} />
    </RideSignupClosedContext.Provider>
  );
}
