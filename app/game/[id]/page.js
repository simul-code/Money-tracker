'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { GAMES } from '@/lib/games';
import { selectBalance, selectUser, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import { IconWallet } from '@/components/Icons';

// Full-screen game play: HUD + <iframe> demo slot. The iframe and page talk
// via postMessage so every spin debits / credits the simulated wallet live.
export default function GamePage() {
  const { id } = useParams();
  const mounted = useMounted();
  const router = useRouter();
  const game = GAMES.find((g) => g.id === id);
  const user = useStore(selectUser);
  const balance = useStore(selectBalance);
  const applyBet = useStore((s) => s.applyBet);
  const applyWin = useStore((s) => s.applyWin);
  const iframeRef = useRef(null);

  // Broadcast balance changes into the iframe so the game can gate spinning.
  useEffect(() => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ source: 'wallet', type: 'balance', balance }, '*');
    }
  }, [balance]);

  // Accept bet / win events coming from the demo game iframe.
  useEffect(() => {
    const onMessage = (e) => {
      const d = e.data;
      if (!d || d.source !== 'slot') return;
      if (d.type === 'bet') applyBet(d.amount);
      if (d.type === 'win') applyWin(d.amount);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [applyBet, applyWin]);

  useEffect(() => {
    if (mounted && !user) router.replace('/login');
  }, [mounted, user, router]);

  if (!mounted || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-white/50">গেম লোড হচ্ছে…</div>
    );
  }

  if (!game) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center gap-3 text-center">
        <p className="text-white/60">গেমটি পাওয়া যায়নি।</p>
        <button onClick={() => router.push('/')} className="btn-gold">
          লবিতে ফিরুন
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black">
      {/* Game HUD */}
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-gold/25 bg-black/90 px-3 backdrop-blur">
        <button
          onClick={() => router.push('/')}
          className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-bold text-white/85 transition hover:border-gold/60 hover:text-gold"
        >
          ← লবি
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <img src={game.img} alt="" className="h-8 w-8 rounded-lg object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-white">{game.name}</p>
            <p className="text-[10px] font-black uppercase tracking-wide text-gold/70">{game.provider}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-gold/50 bg-gold/10 px-3 py-1.5">
            <IconWallet className="h-4 w-4 text-gold" />
            <div className="text-right">
              <p className="text-[9px] font-bold uppercase tracking-wider text-gold/70">ব্যালান্স</p>
              <p className="font-mono text-sm font-black text-gold">৳{Number(balance || 0).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Provider-style demo game via iframe (crash vs slot) */}
      <iframe
        ref={iframeRef}
        src={game.cats.includes('crash') ? `/demo/crash/${game.id}` : `/demo/slots/${game.id}`}
        title={game.name}
        className="h-full w-full flex-1 border-0 bg-black"
        allow="autoplay; fullscreen"
      />

      <div className="shrink-0 border-t border-white/10 bg-black/90 px-3 py-1.5 text-center text-[10px] font-black uppercase tracking-wider text-white/40">
        ডেমো গেম · সম্ভাব্য তহবিল শুধু · প্রতিটি স্পিন ওয়ালেটে সরাসরি আপডেট হয়
      </div>
    </div>
  );
}
