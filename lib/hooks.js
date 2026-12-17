'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from './store';

// The 10-minute auto-credit watcher: checks every second whether any pending
// transaction reached its completesAt timestamp, finalises it and fires the
// production-style notification (no emoji — text only).
export function useTxTicker() {
  useEffect(() => {
    const run = () => {
      const finished = useStore.getState().processDue();
      finished.forEach((tx) => {
        if (tx.type === 'deposit') {
          toast.success('ডিপোজিট সফল! আপনার ব্যালান্স আপডেট হয়েছে।', {
            id: 'dep-' + tx.id,
            duration: 6000,
          });
        } else {
          toast.success('আপনার উত্তোলন সফলভাবে সম্পন্ন হয়েছে।', {
            id: 'wd-' + tx.id,
            duration: 6000,
          });
        }
      });
    };
    run();
    const id = setInterval(run, 1000);
    return () => clearInterval(id);
  }, []);
}

// True only after mount — avoids SSR/client hydration mismatches.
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

export const taka = (n) => '৳' + Number(n || 0).toFixed(2);
