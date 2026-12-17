'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from './store';

// Runs the 10-minute auto-credit watcher: checks every second whether any
// pending transaction has reached its completesAt timestamp, finalises it and
// fires the production-style push notification.
export function useTxTicker() {
  useEffect(() => {
    const run = () => {
      const finished = useStore.getState().processDue();
      finished.forEach((tx) => {
        if (tx.type === 'deposit') {
          toast.success('Deposit Successful! Your balance has been updated.', {
            id: 'dep-' + tx.id,
            duration: 6000,
            icon: '💰',
          });
        } else {
          toast.success('Your withdrawal has been processed successfully.', {
            id: 'wd-' + tx.id,
            duration: 6000,
            icon: '✅',
          });
        }
      });
    };
    run();
    const id = setInterval(run, 1000);
    return () => clearInterval(id);
  }, []);
}

// True only after mount — used to avoid SSR/client hydration mismatches on
// pages that read persisted auth state.
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

// Live remaining time (ms) until completesAt, ticking once per second.
export function useCountdown(completesAt) {
  const [remaining, setRemaining] = useState(() => Math.max(0, (completesAt || 0) - Date.now()));
  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, (completesAt || 0) - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [completesAt]);
  return remaining;
}

export function formatMs(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}
