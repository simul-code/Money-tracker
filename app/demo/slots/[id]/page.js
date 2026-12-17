'use client';

// ============================================================================
// KING777 demo SLOT — provider-style iframe game (5 reels × 3 rows)
// Layout mirrors production slot providers: themed ornate frame, smooth reel
// stops, paytable, autoplay/turbo, big-win overlay, win-row highlights.
// Parent wallet protocol: {source:'slot', type:'bet'|'win'} out,
// {source:'wallet', type:'balance'} in.
// ============================================================================
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GAMES } from '@/lib/games';

const ROW_H = 92;
const STRIP_LEN = 24;
const COPIES = 4; // strip repeated for seamless looping (96 rows)
const TURBO_MS = 520;
const NORMAL_MS = 1250;
const STAGGER = 160;
const MID = STRIP_LEN;          // initial absolute position (copy 1)
const LAND_BASE = 2 * STRIP_LEN; // landing base (copy 2): 48..71, window ≤ 73 < 96 ✓

const ACCENTS = {
  'fortune-tiger': '#ff7a1a',
  'gates-olympus': '#4da3ff',
  'sweet-bonanza': '#ff5fa2',
  'money-coming': '#ffb300',
  'super-ace': '#f5c518',
  'mega-moolah': '#2fd07a',
  aviator: '#ff3b3b',
  roulette: '#e01b3c',
  'dragon-tiger': '#ff9a1a',
  starlight: '#b06bff',
};

const PAY = {
  '7': { 3: 5, 4: 15, 5: 50 },
  BAR: { 3: 4, 4: 10, 5: 40 },
  '★': { 3: 3, 4: 8, 5: 30 },
  '♦': { 3: 2, 4: 6, 5: 20 },
  '♥': { 3: 2, 4: 6, 5: 20 },
  K: { 3: 1.5, 4: 4, 5: 15 },
  Q: { 3: 1, 4: 3, 5: 12 },
  J: { 3: 1, 4: 3, 5: 12 },
  SCATTER: { 3: 5, 4: 20, 5: 100 },
};

const SYMBOL_STYLE = {
  '7': 'font-black text-[34px] leading-none text-red-500 [text-shadow:0_0_8px_rgba(224,27,60,.7),0_2px_0_#7a0a1c]',
  BAR: 'font-black text-[15px] tracking-tight text-gold [text-shadow:0_1px_0_#7a5a00]',
  '★': 'text-[30px] leading-none text-gold drop-shadow-[0_0_8px_rgba(245,197,24,0.6)]',
  '♦': 'text-[30px] leading-none text-red-400',
  '♥': 'text-[30px] leading-none text-rose-500',
  K: 'font-display text-[30px] font-black text-white',
  Q: 'font-display text-[30px] font-black text-sky-300',
  J: 'font-display text-[30px] font-black text-purple-300',
  WILD: 'rounded bg-gradient-to-b from-yellow-200 via-gold to-amber-600 px-1.5 py-0.5 font-black text-[12px] tracking-wider text-black',
  SCATTER: 'rounded bg-gradient-to-b from-neon/90 to-emerald-600 px-1.5 py-0.5 font-black text-[11px] tracking-wider text-black',
};

function buildStrip() {
  const pool = [
    ...Array(3).fill('K'), ...Array(3).fill('Q'), ...Array(3).fill('J'),
    ...Array(3).fill('♥'), ...Array(3).fill('♦'), ...Array(2).fill('★'),
    ...Array(2).fill('BAR'), ...Array(2).fill('7'),
    'WILD', 'SCATTER', 'WILD',
  ];
  const strip = [];
  while (strip.length < STRIP_LEN) {
    [...pool].sort(() => Math.random() - 0.5).forEach((s) => {
      if (strip.length < STRIP_LEN) strip.push(s);
    });
  }
  return strip;
}

function evaluate(matrix, bet) {
  let win = 0;
  const cells = new Set();
  for (let r = 0; r < 3; r++) {
    const row = matrix.map((m) => m[r]);
    const sym = row[0] === 'WILD' ? row.find((s) => s !== 'WILD') || 'WILD' : row[0];
    if (sym === 'SCATTER') continue;
    let count = 0;
    for (let i = 0; i < 5; i++) {
      if (row[i] === sym || row[i] === 'WILD') count++;
      else break;
    }
    const mult = PAY[sym]?.[count];
    if (count >= 3 && mult) {
      win += bet * mult;
      for (let i = 0; i < count; i++) cells.add(`${i}-${r}`);
    }
  }
  const scatters = matrix.flat().filter((s) => s === 'SCATTER').length;
  if (scatters >= 3) {
    win += bet * (PAY.SCATTER[Math.min(scatters, 5)] || 5);
    matrix.forEach((col, i) => col.forEach((s, r) => { if (s === 'SCATTER') cells.add(`${i}-${r}`); }));
  }
  return { win: Math.round(win * 100) / 100, cells };
}

export default function DemoSlotPage() {
  const { id } = useParams();
  const game = GAMES.find((g) => g.id === id) || {
    id, name: String(id || 'slot').replace(/-/g, ' '), provider: 'KING777', img: '/games/fortune-tiger.jpg',
  };
  const accent = ACCENTS[id] || '#f5c518';

  const [strips] = useState(() => [buildStrip(), buildStrip(), buildStrip(), buildStrip(), buildStrip()]);
  const [absPos, setAbsPos] = useState([MID, MID, MID, MID, MID]); // top visible row index
  const [spinning, setSpinning] = useState(false);
  const [winCells, setWinCells] = useState(() => new Set());
  const [winMsg, setWinMsg] = useState(0);
  const [bigWin, setBigWin] = useState(null);
  const [bet, setBet] = useState(10);
  const [turbo, setTurbo] = useState(false);
  const [sound, setSound] = useState(false);
  const [auto, setAuto] = useState(0);
  const [paytable, setPaytable] = useState(false);
  const [wallet, setWallet] = useState(null);   // null = standalone free trial
  const [localBal, setLocalBal] = useState(10000);
  const balance = wallet === null ? localBal : wallet;

  const reelRefs = useRef([]);
  const absRef = useRef([MID, MID, MID, MID, MID]);
  const audioRef = useRef(null);
  const spinningRef = useRef(false);
  const autoRef = useRef(0);

  const beep = useCallback((freq = 440, dur = 0.07, vol = 0.04) => {
    if (!sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioRef.current) audioRef.current = new Ctx();
      const ctx = audioRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = 'square';
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.start();
      o.stop(ctx.currentTime + dur);
    } catch { /* no audio */ }
  }, [sound]);

  useEffect(() => {
    const onMessage = (e) => {
      const d = e.data;
      if (d && d.source === 'wallet' && d.type === 'balance') setWallet(d.balance);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const post = useCallback((msg) => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ source: 'slot', ...msg }, '*');
    }
  }, []);

  // Neutral start position
  useEffect(() => {
    reelRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transition = 'none';
      el.style.transform = `translateY(-${MID * ROW_H}px)`;
    });
    absRef.current = [MID, MID, MID, MID, MID];
    setAbsPos([MID, MID, MID, MID, MID]);
  }, [strips]);

  const spin = useCallback(() => {
    if (spinningRef.current || balance < bet) {
      if (balance < bet) setAuto(0);
      return;
    }
    spinningRef.current = true;
    setSpinning(true);
    setWinMsg(0);
    setWinCells(new Set());
    setBigWin(null);
    post({ type: 'bet', amount: bet });
    beep(170, 0.12, 0.05);

    const starts = strips.map(() => Math.floor(Math.random() * STRIP_LEN));
    const matrix = starts.map((s, i) => [0, 1, 2].map((o) => strips[i][(s + o) % STRIP_LEN]));
    const targets = starts.map((s) => LAND_BASE + s); // 48..71

    reelRefs.current.forEach((el, i) => {
      if (!el) return;
      const cur = absRef.current[i];
      let from = cur;
      if (cur >= LAND_BASE) {          // jump back one copy, no transition
        from = cur - STRIP_LEN;
        el.style.transition = 'none';
        el.style.transform = `translateY(-${from * ROW_H}px)`;
        void el.offsetHeight;
      }
      const dur = (turbo ? TURBO_MS : NORMAL_MS) + i * STAGGER;
      el.style.transition = `transform ${dur}ms cubic-bezier(0.16, 0.84, 0.3, 1)`;
      el.style.transform = `translateY(-${targets[i] * ROW_H}px)`;
      setTimeout(() => beep(430 + i * 90, 0.05), Math.max(0, dur - 50));
    });
    absRef.current = targets;
    setAbsPos(targets);

    const total = (turbo ? TURBO_MS : NORMAL_MS) + 4 * STAGGER + 140;
    setTimeout(() => {
      const { win, cells } = evaluate(matrix, bet);
      setWinCells(cells);
      if (win > 0) {
        if (wallet === null) setLocalBal((b) => b - bet + win);
        post({ type: 'win', amount: win });
        setWinMsg(win);
        if (win >= bet * 10) setBigWin(win);
        beep(660, 0.1); setTimeout(() => beep(880, 0.1), 110); setTimeout(() => beep(1120, 0.15), 220);
      } else if (wallet === null) {
        setLocalBal((b) => b - bet);
      }
      setSpinning(false);
      spinningRef.current = false;

      // autoplay continue
      const remaining = autoRef.current;
      if (remaining > 1) {
        autoRef.current = remaining - 1;
        setAuto(remaining - 1);
        if ((wallet === null ? localBal - bet : (balance - bet)) >= 0) {
          setTimeout(() => spinRef.current?.(), turbo ? 420 : 950);
        } else {
          autoRef.current = 0;
          setAuto(0);
        }
      } else if (remaining > 0) {
        autoRef.current = 0;
        setAuto(0);
      }
    }, total);
  }, [balance, bet, beep, localBal, post, strips, turbo, wallet]);

  const spinRef = useRef(spin);
  useEffect(() => { spinRef.current = spin; }, [spin]);

  const changeBet = (d) => setBet((b) => Math.max(10, Math.min(1000, b + d)));

  const toggleAuto = () => {
    if (autoRef.current > 0) { autoRef.current = 0; setAuto(0); return; }
    autoRef.current = 10;
    setAuto(10);
    if (!spinningRef.current) spinRef.current?.();
  };

  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-y-auto bg-black">
      {/* Themed backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img src={game.img} alt="" className="h-full w-full object-cover opacity-25" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 90% at 50% 0%, ${accent}33 0%, transparent 55%), linear-gradient(180deg, #000a 0%, #000e 100%)`,
          }}
        />
      </div>

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-black/60 px-3 py-2 backdrop-blur">
        <div className="flex min-w-0 items-center gap-2">
          <img src={game.img} alt="" className="h-8 w-8 rounded-md object-cover" style={{ boxShadow: `0 0 10px ${accent}88` }} />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-black uppercase tracking-wide text-white">{game.name}</p>
            <p className="text-[9px] font-black uppercase tracking-widest" style={{ color: accent }}>
              {game.provider} · ডেমো
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setPaytable(true)} className="flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-white/5 text-xs font-black text-white/80 transition hover:border-gold hover:text-gold" title="পেটেবল">i</button>
          <button onClick={() => setSound((s) => !s)} className="flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white/80 transition hover:border-gold hover:text-gold" title="শব্দ">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              {sound ? <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" /> : <path d="M16 9l5 6M21 9l-5 6" />}
            </svg>
          </button>
          <button onClick={fullscreen} className="flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white/80 transition hover:border-gold hover:text-gold" title="ফুলস্ক্রিন">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
        </div>
      </header>

      {/* Reels */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-2 py-4">
        <div
          className="relative rounded-xl border-2 p-2"
          style={{ borderColor: accent, boxShadow: `0 0 34px ${accent}55, inset 0 0 24px #000a` }}
        >
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-white/50">৫ রিল · ৩ রো</span>
            <span className="text-[9px] font-black uppercase tracking-[0.25em]" style={{ color: accent }}>king777 studios</span>
          </div>

          <div className="flex gap-1.5 rounded-lg border border-white/15 bg-gradient-to-b from-slate-950 via-black to-slate-950 p-1.5 sm:gap-2">
            {strips.map((strip, ri) => (
              <div key={ri} className="relative h-[276px] w-[58px] overflow-hidden rounded-md border border-white/10 bg-black/60 sm:w-[84px]">
                <div
                  ref={(el) => (reelRefs.current[ri] = el)}
                  className="will-change-transform"
                  style={{ transform: `translateY(-${MID * ROW_H}px)` }}
                >
                  {[...strip, ...strip, ...strip, ...strip].map((s, i) => {
                    const row = i - absPos[ri];
                    const isWin = row >= 0 && row <= 2 && winCells.has(`${ri}-${row}`);
                    return (
                      <div
                        key={i}
                        className={`flex items-center justify-center transition-colors duration-300 ${
                          isWin ? 'bg-gold/25 ring-2 ring-inset ring-gold' : ''
                        }`}
                        style={{ height: ROW_H }}
                      >
                        <span className={SYMBOL_STYLE[s] || 'text-white'}>{s}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {winMsg > 0 && !bigWin && (
          <div
            className="mt-3 animate-slideUp rounded-full border px-5 py-1.5 font-display text-lg font-black tracking-wide"
            style={{ borderColor: accent, color: accent, boxShadow: `0 0 18px ${accent}66` }}
          >
            জয় ৳{winMsg.toFixed(2)}
          </div>
        )}
      </main>

      {/* Control bar */}
      <footer className="relative z-10 border-t border-white/15 bg-black/80 px-3 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <div className="rounded-md border border-white/10 bg-black/60 px-3 py-1">
              <p className="text-[9px] font-black uppercase tracking-widest text-white/45">ব্যালান্স</p>
              <p className="font-mono text-sm font-black text-gold">৳{balance.toFixed(2)}</p>
            </div>
            <div className="hidden rounded-md border border-white/10 bg-black/60 px-3 py-1 sm:block">
              <p className="text-[9px] font-black uppercase tracking-widest text-white/45">মোট বাজি</p>
              <p className="font-mono text-sm font-black text-white">৳{bet.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <button
              onClick={toggleAuto}
              className={`rounded-md border px-2.5 py-1.5 text-[10px] font-black uppercase transition ${
                auto > 0 ? 'border-gold bg-gold text-black' : 'border-white/25 bg-white/5 text-white/75 hover:border-gold hover:text-gold'
              }`}
            >
              {auto > 0 ? `অটো ${auto}` : 'অটো'}
            </button>
            <button
              onClick={() => setTurbo((t) => !t)}
              className={`rounded-md border px-2.5 py-1.5 text-[10px] font-black uppercase transition ${
                turbo ? 'border-gold bg-gold text-black' : 'border-white/25 bg-white/5 text-white/75 hover:border-gold hover:text-gold'
              }`}
            >
              টার্বো
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button onClick={() => changeBet(-10)} disabled={spinning || bet <= 10}
              className="h-9 w-9 rounded-full border border-white/25 bg-white/5 font-black text-white/85 transition hover:border-gold hover:text-gold disabled:opacity-30">−</button>
            <div className="rounded-md border border-gold/40 bg-gold/10 px-2 py-1 text-center">
              <p className="text-[8px] font-black uppercase tracking-widest text-gold/70">বাজি</p>
              <p className="font-mono text-xs font-black text-gold">৳{bet}</p>
            </div>
            <button onClick={() => changeBet(10)} disabled={spinning || bet >= 1000}
              className="h-9 w-9 rounded-full border border-white/25 bg-white/5 font-black text-white/85 transition hover:border-gold hover:text-gold disabled:opacity-30">+</button>
          </div>

          <button
            onClick={spin}
            disabled={spinning || balance < bet}
            className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 font-display text-[11px] font-black uppercase tracking-wider transition active:scale-95 sm:h-[72px] sm:w-[72px] ${
              spinning
                ? 'animate-spin border-white/30 bg-white/10'
                : balance < bet
                  ? 'border-white/20 bg-white/10 text-white/40'
                  : 'border-yellow-200 text-black'
            }`}
            style={!spinning && balance >= bet ? { background: `linear-gradient(180deg, #fff3c4, ${accent}, #7a4a00)`, boxShadow: `0 0 26px ${accent}aa` } : {}}
          >
            {spinning ? '' : 'স্পিন'}
          </button>

          <div className="rounded-md border border-white/10 bg-black/60 px-3 py-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-white/45">জয়</p>
            <p className="font-mono text-sm font-black" style={{ color: winMsg > 0 ? '#22ff88' : 'rgba(255,255,255,.55)' }}>
              ৳{winMsg.toFixed(2)}
            </p>
          </div>
        </div>
        <p className="mt-2 text-center text-[9px] font-bold uppercase tracking-widest text-white/35">
          ডেমো গেম · কোনো প্রকৃত অর্থ নয় · {wallet === null ? 'ফ্রি ট্রায়াল ক্রেডিট' : 'লাইভ ওয়ালেট সিঙ্ক'}
        </p>
      </footer>

      {/* BIG WIN */}
      {bigWin && (
        <div className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-black/85" onClick={() => setBigWin(null)}>
          <div className="animate-pulseGlow rounded-2xl border-4 px-10 py-8 text-center" style={{ borderColor: accent, boxShadow: `0 0 70px ${accent}` }}>
            <p className="font-display text-5xl font-black tracking-wider sm:text-7xl" style={{ color: accent }}>BIG WIN</p>
            <p className="mt-3 font-mono text-3xl font-black text-white sm:text-5xl">৳{bigWin.toFixed(2)}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/60">টাপ করে বন্ধ করুন</p>
          </div>
        </div>
      )}

      {/* Paytable */}
      {paytable && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-4" onClick={() => setPaytable(false)}>
          <div className="w-full max-w-md rounded-xl border border-gold/50 bg-panel p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-3 font-display text-lg font-black uppercase tracking-wide text-gold">পেটেবল · মাল্টিপ্লায়ার</h3>
            <ul className="flex max-h-[50vh] flex-col gap-1.5 overflow-y-auto text-sm">
              {Object.entries(PAY).map(([sym, table]) => (
                <li key={sym} className="flex items-center justify-between rounded border border-white/10 bg-black/30 px-3 py-2">
                  <span className={SYMBOL_STYLE[sym] || 'text-white'}>{sym}</span>
                  <span className="font-mono text-xs font-bold text-white/75">×3={table[3]} · ×4={table[4]} · ×5={table[5]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-white/50">
              বাঁ থেকে ডানে পরপর ৩+ মিল হলে জয় (WILD যেকোনো সিম্বলের বিকল্প)। যেকোনো জায়গায় ৩+ SCATTER = স্ক্যাটার পেমেন্ট।
            </p>
            <button onClick={() => setPaytable(false)} className="btn-gold mt-4 w-full">বন্ধ করুন</button>
          </div>
        </div>
      )}
    </div>
  );
}
