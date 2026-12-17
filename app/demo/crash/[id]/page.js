'use client';

// ============================================================================
// KING777 demo CRASH — provider-style iframe game (Aviator-like rounds)
// Round loop: BETTING (5s) → FLYING (multiplier rises until crash) → CRASHED
// (3s) → next round. Posts {source:'slot', type:'bet'} on place-bet and
// {source:'slot', type:'win'} on cash-out. Parent pushes balance back.
// ============================================================================
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GAMES } from '@/lib/games';

const BETTING_MS = 5000;
const CRASHED_MS = 3000;
const TICK_MS = 50;

function nextCrashPoint() {
  // House-edge style distribution: ~45% round ends 1.00–1.50×, long tail to 100×
  const r = Math.random();
  const point = 0.985 / (1 - r);
  return Math.min(100, Math.max(1.01, Number(point.toFixed(2))));
}

export default function DemoCrashPage() {
  const { id } = useParams();
  const game = GAMES.find((g) => g.id === id) || {
    id, name: String(id || 'crash').replace(/-/g, ' '), provider: 'SPRIBE', img: '/games/aviator.jpg',
  };

  const [phase, setPhase] = useState('betting');        // betting | flying | crashed
  const [countdown, setCountdown] = useState(BETTING_MS);
  const [mult, setMult] = useState(1);
  const [crashAt, setCrashAt] = useState(2);
  const [history, setHistory] = useState([2.31, 1.12, 5.67, 1.44, 12.08, 1.05, 3.25]);
  const [bet, setBet] = useState(10);
  const [autoCash, setAutoCash] = useState('');
  const [myBet, setMyBet] = useState(null);             // amount placed this round
  const [cashed, setCashed] = useState(null);           // multiplier cashed at
  const [wallet, setWallet] = useState(null);
  const [localBal, setLocalBal] = useState(10000);
  const [players] = useState(() => 800 + Math.floor(Math.random() * 900));
  const [round, setRound] = useState(1001);
  const balance = wallet === null ? localBal : wallet;

  const phaseRef = useRef(phase);
  const multRef = useRef(1);
  const myBetRef = useRef(null);
  const autoCashRef = useRef('');
  const timerRef = useRef(null);
  const startRef = useRef(0);
  const crashRef = useRef(2);
  const roundRef = useRef(1001);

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

  const startBetting = useCallback(() => {
    setPhase('betting');
    phaseRef.current = 'betting';
    setCountdown(BETTING_MS);
    setMult(1);
    multRef.current = 1;
    setMyBet(null);
    myBetRef.current = null;
    setCashed(null);
  }, []);

  const startFlying = useCallback(() => {
    const cp = nextCrashPoint();
    crashRef.current = cp;
    setCrashAt(cp);
    setPhase('flying');
    phaseRef.current = 'flying';
    startRef.current = performance.now();
    setRound((r) => {
      roundRef.current = r + 1;
      return r + 1;
    });

    timerRef.current = setInterval(() => {
      const elapsed = performance.now() - startRef.current;
      // exponential growth: m = e^(k·t), tuned so 10× ≈ 6s
      const m = Math.exp(elapsed * 0.00038);
      if (m >= cp) {
        clearInterval(timerRef.current);
        setMult(cp);
        multRef.current = cp;
        setPhase('crashed');
        phaseRef.current = 'crashed';
        setHistory((h) => [cp, ...h].slice(0, 12));
        // auto-cashout check (if cash-out target hit before crash on same tick)
        return;
      }
      // auto cashout
      const target = parseFloat(autoCashRef.current);
      if (myBetRef.current && !cashedRef.current && target > 0 && m >= target) {
        const win = Math.round(myBetRef.current * target * 100) / 100;
        if (wallet === null) setLocalBal((b) => b + win);
        post({ type: 'win', amount: win });
        setCashed(target);
        cashedRef.current = target;
        myBetRef.current = null;
        setMyBet(null);
      }
      setMult(Number(m.toFixed(2)));
      multRef.current = m;
    }, TICK_MS);
  }, [post, wallet]);

  const cashedRef = useRef(null);

  // Phase machine: betting countdown → flying → crashed → betting …
  useEffect(() => {
    if (phase === 'betting') {
      const iv = setInterval(() => {
        setCountdown((c) => {
          if (c <= TICK_MS) {
            clearInterval(iv);
            startFlying();
            return 0;
          }
          return c - TICK_MS;
        });
      }, TICK_MS);
      return () => clearInterval(iv);
    }
    if (phase === 'crashed') {
      const t = setTimeout(() => {
        setHistory((h) => h); // already added
        startBetting();
      }, CRASHED_MS);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase, startFlying, startBetting]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const placeBet = () => {
    if (phase !== 'betting' || myBet || balance < bet) return;
    post({ type: 'bet', amount: bet });
    if (wallet === null) setLocalBal((b) => b - bet);
    setMyBet(bet);
    myBetRef.current = bet;
    cashedRef.current = null;
  };

  const cancelBet = () => {
    if (phase !== 'betting' || !myBet) return;
    if (wallet === null) setLocalBal((b) => b + myBet); // refund before round starts
    setMyBet(null);
    myBetRef.current = null;
  };

  const cashOut = () => {
    if (phase !== 'flying' || !myBet || cashedRef.current) return;
    const m = Number(multRef.current.toFixed(2));
    const win = Math.round(myBet * m * 100) / 100;
    if (wallet === null) setLocalBal((b) => b + win);
    post({ type: 'win', amount: win });
    setCashed(m);
    cashedRef.current = m;
    setMyBet(null);
    myBetRef.current = null;
  };

  // SVG curve from multiplier history of current flight — approximated by path
  const progress = Math.min(1, (Math.log(mult) / Math.log(Math.max(crashAt, 1.01))) || 0);
  const curvePts = Array.from({ length: 40 }, (_, i) => {
    const t = i / 39;
    const x = 10 + t * 380;
    const y = 210 - Math.pow(t, 1.7) * 180;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative flex min-h-screen flex-col overflow-y-auto bg-[#07060a]">
      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 bg-black/60 px-3 py-2 backdrop-blur">
        <div className="flex min-w-0 items-center gap-2">
          <img src={game.img} alt="" className="h-8 w-8 rounded-md object-cover" style={{ boxShadow: '0 0 10px #ff3b3b88' }} />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-black uppercase tracking-wide text-white">{game.name}</p>
            <p className="text-[9px] font-black uppercase tracking-widest text-crimson-light">{game.provider} · ডেমো</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-white/55">
          <span>রাউন্ড #{round}</span>
          <span className="hidden sm:inline">অনলাইন {players}</span>
        </div>
      </header>

      {/* History chips */}
      <div className="relative z-10 flex gap-1.5 overflow-x-auto border-b border-white/5 bg-black/40 px-3 py-2 no-scrollbar">
        {history.map((h, i) => (
          <span
            key={`${h}-${i}`}
            className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-black ${
              h >= 10 ? 'bg-gold/15 text-gold' : h >= 2 ? 'bg-neon/10 text-neon' : 'bg-crimson/15 text-crimson-light'
            }`}
          >
            {h.toFixed(2)}×
          </span>
        ))}
      </div>

      {/* Flight area */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6">
        {/* Big multiplier */}
        <div className="relative z-10 mb-2 text-center">
          <p
            className={`font-display text-6xl font-black tracking-tight sm:text-8xl ${
              phase === 'crashed' ? 'text-crimson' : phase === 'flying' ? 'text-neon' : 'text-white/80'
            }`}
            style={phase === 'flying' ? { textShadow: '0 0 30px rgba(34,255,136,.55)' } : {}}
          >
            {mult.toFixed(2)}×
          </p>
          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/45">
            {phase === 'betting' && `বাজি নেওয়া হচ্ছে… ${(countdown / 1000).toFixed(1)}s`}
            {phase === 'flying' && 'উড়ান চলছে — ক্যাশ আউট করুন!'}
            {phase === 'crashed' && `ক্র্যাশ! ${crashAt.toFixed(2)}×`}
          </p>
        </div>

        {/* Curve + plane */}
        <div className="relative w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0d0b14] to-black">
          <svg viewBox="0 0 400 230" className="w-full">
            <defs>
              <linearGradient id="curveG" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22ff88" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#22ff88" />
              </linearGradient>
            </defs>
            {/* grid */}
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="0" y1={40 + i * 50} x2="400" y2={40 + i * 50} stroke="#ffffff0d" strokeWidth="1" />
            ))}
            {phase !== 'betting' && (
              <>
                <polyline
                  points={curvePts}
                  fill="none"
                  stroke="url(#curveG)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 1000,
                    strokeDashoffset: 1000 - 1000 * (phase === 'crashed' ? 1 : progress),
                    transition: 'stroke-dashoffset 120ms linear',
                  }}
                />
                {/* plane at curve end */}
                <g
                  transform={`translate(${10 + (phase === 'crashed' ? 1 : progress) * 380}, ${210 - Math.pow(phase === 'crashed' ? 1 : progress, 1.7) * 180}) rotate(${-30 - progress * 35})`}
                  style={{ transition: 'transform 120ms linear' }}
                >
                  <path d="M-12 0 L10 -6 L6 0 L10 6 Z" fill={phase === 'crashed' ? '#e01b3c' : '#ff3b3b'} />
                  <circle cx="10" cy="0" r="3" fill="#fff" opacity=".8" />
                </g>
              </>
            )}
            {phase === 'betting' && (
              <text x="200" y="125" textAnchor="middle" fill="#ffffff33" fontSize="26" fontWeight="900" fontFamily="Impact, sans-serif">
                NEXT ROUND…
              </text>
            )}
          </svg>
          {phase === 'crashed' && (
            <div className="absolute inset-0 flex items-center justify-center bg-crimson/15 backdrop-blur-[1px]">
              <span className="animate-pulse rounded-lg bg-crimson px-6 py-2 font-display text-2xl font-black tracking-wider text-white shadow-crimson">
                ক্র্যাশ {crashAt.toFixed(2)}×
              </span>
            </div>
          )}
        </div>

        {/* My result banner */}
        {cashed && (
          <div className="mt-3 animate-slideUp rounded-full border border-neon/60 bg-neon/10 px-5 py-1.5 font-display text-lg font-black text-neon">
            ক্যাশ আউট {cashed.toFixed(2)}× — সফল!
          </div>
        )}
        {phase === 'crashed' && myBet && !cashed && (
          <div className="mt-3 animate-slideUp rounded-full border border-crimson/60 bg-crimson/10 px-5 py-1.5 font-display text-lg font-black text-crimson-light">
            বাজি পুড়ে গেছে
          </div>
        )}
      </main>

      {/* Control panel */}
      <footer className="relative z-10 border-t border-white/15 bg-black/80 px-3 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="rounded-md border border-white/10 bg-black/60 px-3 py-1.5">
              <p className="text-[9px] font-black uppercase tracking-widest text-white/45">ব্যালান্স</p>
              <p className="font-mono text-sm font-black text-gold">৳{balance.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setBet((b) => Math.max(10, b - 10))} disabled={phase === 'flying'}
                className="h-9 w-9 rounded-full border border-white/25 bg-white/5 font-black text-white/85 transition hover:border-gold hover:text-gold disabled:opacity-30">−</button>
              <div className="rounded-md border border-gold/40 bg-gold/10 px-2.5 py-1 text-center">
                <p className="text-[8px] font-black uppercase tracking-widest text-gold/70">বাজি</p>
                <p className="font-mono text-xs font-black text-gold">৳{bet}</p>
              </div>
              <button onClick={() => setBet((b) => Math.min(1000, b + 10))} disabled={phase === 'flying'}
                className="h-9 w-9 rounded-full border border-white/25 bg-white/5 font-black text-white/85 transition hover:border-gold hover:text-gold disabled:opacity-30">+</button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="hidden items-center gap-1 rounded-md border border-white/15 bg-black/50 px-2 py-1.5 sm:flex">
              <span className="text-[9px] font-black uppercase tracking-wider text-white/45">অটো</span>
              <input
                value={autoCash}
                onChange={(e) => { setAutoCash(e.target.value.replace(/[^\d.]/g, '')); autoCashRef.current = e.target.value.replace(/[^\d.]/g, ''); }}
                placeholder="2.00"
                className="w-14 bg-transparent font-mono text-xs font-bold text-neon outline-none"
              />
              <span className="text-[10px] font-black text-neon">×</span>
            </label>

            {/* Main action button */}
            {phase === 'betting' && !myBet && (
              <button onClick={placeBet} disabled={balance < bet}
                className="rounded-lg bg-gradient-to-b from-crimson-light to-crimson px-6 py-3 font-display text-sm font-black uppercase tracking-wide text-white shadow-crimson transition active:scale-95 disabled:opacity-40">
                বাজি ধরুন
              </button>
            )}
            {phase === 'betting' && myBet && (
              <button onClick={cancelBet}
                className="rounded-lg border border-white/25 bg-white/5 px-6 py-3 font-display text-sm font-black uppercase tracking-wide text-white/80 transition hover:border-crimson hover:text-crimson-light">
                বাতিল
              </button>
            )}
            {phase === 'flying' && myBet && !cashed && (
              <button onClick={cashOut}
                className="animate-pulseGlow rounded-lg bg-gradient-to-b from-neon to-emerald-600 px-6 py-3 font-display text-sm font-black uppercase tracking-wide text-black shadow-neon transition active:scale-95">
                ক্যাশ আউট ৳{(myBet * mult).toFixed(2)}
              </button>
            )}
            {phase === 'flying' && !myBet && (
              <span className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-xs font-bold text-white/45">
                পরের রাউন্ডে খেলুন
              </span>
            )}
            {phase === 'crashed' && (
              <span className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-xs font-bold text-white/45">
                পরবর্তী রাউন্ড…
              </span>
            )}
          </div>
        </div>
        <p className="mt-2 text-center text-[9px] font-bold uppercase tracking-widest text-white/35">
          ডেমো গেম · ক্যাশ আউট সময়মতো না হলে বাজি পুড়ে যায় · {wallet === null ? 'ফ্রি ট্রায়াল ক্রেডিট' : 'লাইভ ওয়ালেট সিঙ্ক'}
        </p>
      </footer>
    </div>
  );
}
