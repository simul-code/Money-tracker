'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { useTxTicker } from '@/lib/hooks';
import Header from './Header';
import BottomNav from './BottomNav';

// Client shell: hydrates the persisted store, starts the 10-minute
// transaction watcher and renders the app chrome (header + bottom nav).
export default function AppShell({ children }) {
  const [ready, setReady] = useState(false);
  useTxTicker();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await useStore.persist.rehydrate();
      } catch {
        /* ignore storage errors */
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-gold/25 border-t-gold" />
        <p className="text-sm tracking-widest text-gold/80">TAKABONDHU</p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col pb-24 md:pb-10">
      <Header />
      <main className="flex-1">{children}</main>
      <BottomNav />
    </div>
  );
}
