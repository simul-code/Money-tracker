'use client';

import { useParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

// Standalone demo slot machine, embedded in the game play page through an
// <iframe>. Every spin posts {type:'bet'} to the parent wallet; wins post
// {type:'win'}. The parent pushes {type:'balance'} back so we can gate spins.
const SYMBOLS = ['7️⃣', '💎', '🍀', '🔔', '👑', '⭐', '🐯', '⚡'];

function randomSymbol() {
  return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

function makeReel() {
  return Array.from({ length: 14 }, randomSymbol);
}

export default function DemoSlotPage() {
  const { id } = useParams();
  const [reels, setReels] = useState(() => [makeReel(), makeReel(), makeReel()]);
  const [spinning, setSpinning] = useState(false);
  const [bet, setBet] = useState(1);
  const [wallet, setWallet] = useState(null); // null = unknown (parent not attached)
  const [winMsg, setWinMsg] = useState(null);
  const [lastResult, setLastResult] = useState([]);
  const timersRef = useRef([]);

  const canSpin = wallet === null || wallet >= bet;

  // Listen for balance pushes from the parent wallet page.
  useEffect(() => {
    const onMessage = (e) => {
      const d = e.data;
      if (d && d.source === 'wallet' && d.type === 'balance') setWallet(d.balance);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const post = useCallback((msg) => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ source: 'slot', ...msg }, '*');
    }
  }, []);

  const spin = () => {
    if (spinning || !canSpin) return;
    setSpinning(true);
    setWinMsg(null);
    post({ type: 'bet', amount: bet });

    // Spin animation: shuffle symbols, stop reels one by one.
    const newReels = [makeReel(), makeReel(), makeReel()];
    const stops = [700, 1150, 1600];

    newReels.forEach((reel, ri) => {
      const shuffle = setInterval(() => {
        setReels((prev) => {
          const next = [...prev];
          next[ri] = [randomSymbol(), ...next[ri].slice(0, next[ri].length - 1)];
          return next;
        });
      }, 70);
      timersRef.current.push(
        setTimeout(() => {
          clearInterval(shuffle);
          setReels((prev) => {
            const next = [...prev];
            next[ri] = reel;
            return next;
          });
        }, stops[ri])
      );
    });

    timersRef.current.push(
      setTimeout(() => {
        // Result: middle row of each reel after it settles.
        const result = newReels.map((r) => r[6]);
        setLastResult(result);
        const [a, b, c] = result;
        let payout = 0;
        if (a === b && b === c) payout = bet * (a === '💎' || a === '7️⃣' ? 25 : a === '👑' ? 15 : 10);
        else if (a === b || b === c || a === c) payout = bet * 2;

        if (payout > 0) {
          setWinMsg({ text: `YOU WIN $${payout.toFixed(2)}!`, big: payout >= bet * 10 });
          post({ type: 'win', amount: payout });
        } else {
          setWinMsg({ text: 'Better luck next spin', big: false });
        }
        setSpinning(false);
      }, 1750)
    );
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gradient-to-b from-[#0b0f1d] via-black to-[#12060a] p-4">
      <div className="text-center">
        <h1 className="font-display text-2xl font-black">
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-400 to-amber-700 bg-clip-text text-transparent">
            {id ? id.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()) : 'Demo Slot'}
          </span>
        </h1>
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold/60">Demo ·3 Reels</p>
      </div>

      {/* Slot machine */}
      <div className="relative rounded-2xl border-4 border-gold/70 bg-black/70 p-4 shadow-[0_0_60px_rgba(245,197,24,0.35)]">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-yellow-200 to-gold px-4 py-0.5 text-[10px] font-black uppercase tracking-widest text-black">
          Jackpot ×25
        </div>
        <div className="flex gap-2 sm:gap-3">
          {reels.map((reel, ri) => (
            <div
              key={ri}
              className="relative h-40 w-24 overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-b from-slate-900 via-black to-slate-900 sm:h-48 sm:w-28"
            >
              <div
                className={`flex flex-col items-center justify-start transition-transform duration-100 ${
                  spinning ? 'animate-pulse' : ''
                }`}
                style={{ transform: `translateY(-${6 * 25}%)` }}
              >
                {reel.map((s, i) => (
                  <div key={i} className="flex h-16 shrink-0 items-center justify-center text-3xl sm:h-12 sm:text-4xl">
                    {s}
                  </div>
                ))}
              </div>
              {/* payline */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 border-y-2 border-danger/70 bg-danger/10" />
            </div>
          ))}
        </div>

        {winMsg && !spinning && (
          <div
            className={`absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-xs font-black uppercase tracking-wide shadow-lg ${
              winMsg.big ? 'animate-pulseGlow bg-gradient-to-r from-yellow-300 to-gold text-black' : 'bg-neon text-black'
            }`}
          >
            {winMsg.text}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/50">Bet</span>
          {[0.5, 1, 5, 10].map((b) => (
            <button
              key={b}
              onClick={() => setBet(b)}
              disabled={spinning}
              className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
                bet === b ? 'bg-gold text-black shadow-gold' : 'border border-white/20 bg-white/5 text-white/75'
              }`}
            >
              ${b}
            </button>
          ))}
        </div>

        <button
          onClick={spin}
          disabled={spinning || !canSpin}
          className={`relative h-20 w-20 rounded-full font-black uppercase tracking-wide transition sm:h-24 sm:w-24 ${
            spinning
              ? 'animate-spin bg-white/20 text-white/70'
              : canSpin
                ? 'animate-pulseGlow bg-gradient-to-b from-yellow-200 via-gold to-amber-700 text-black active:scale-95'
                : 'bg-white/10 text-white/40'
          }`}
        >
          {spinning ? '…' : 'SPIN'}
        </button>

        <p className="text-[11px] font-semibold text-white/45">
          {wallet === null
            ? 'Open inside the casino wallet for live balance'
            : canSpin
              ? `Wallet: $${wallet.toFixed(2)} · each spin posts to your wallet`
              : 'Insufficient balance — deposit first'}
        </p>
      </div>
    </div>
  );
}
