import GameLobby from '@/components/GameLobby';
import HeroCarousel from '@/components/HeroCarousel';
import { FAKE_WINNERS } from '@/lib/games';
import Link from 'next/link';

function WinnerTicker() {
  const line = FAKE_WINNERS.concat(FAKE_WINNERS);
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-neon/25 bg-neon/5 py-2">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-xs font-semibold text-neon/90 sm:text-sm">
        {line.map((w, i) => (
          <span key={i}>🏆 {w}</span>
        ))}
      </div>
    </div>
  );
}

function StatBar() {
  const stats = [
    ['500+', 'Games'],
    ['$2.4M', 'Jackpot'],
    ['10 min', 'Auto-credit'],
    ['24/7', 'Support'],
  ];
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(([v, l]) => (
        <div key={l} className="glass rounded-xl px-4 py-3 text-center">
          <div className="font-display text-lg font-black text-gold sm:text-xl">{v}</div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/50">{l}</div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="px-4 pt-5 sm:px-6">
      <HeroCarousel />
      <WinnerTicker />
      <StatBar />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-gradient-to-r from-gold/15 via-gold/5 to-transparent p-4 sm:p-5">
        <div>
          <h3 className="font-display text-lg font-black text-white sm:text-xl">
            New here? <span className="text-gold-gradient">Register in 30 seconds</span>
          </h3>
          <p className="mt-1 text-xs text-white/60 sm:text-sm">
            Register → Deposit → 10-min auto-credit → Play → Withdraw. Full production-style flow.
          </p>
        </div>
        <Link href="/register" className="btn-gold whitespace-nowrap">
          Create Account
        </Link>
      </div>

      <GameLobby />

      <section className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          ['⚡', 'Lightning Deposits', 'Crypto & local gateways with a realistic 10-minute settlement window.'],
          ['🔐', 'Bank-grade Security', 'Simulated 2FA-style delay on every financial transaction.'],
          ['🎁', 'VIP Rewards', 'Daily cashback, reload bonuses and a tiered loyalty club.'],
        ].map(([icon, title, body]) => (
          <div key={title} className="glass rounded-2xl p-4 transition hover:border-gold/40">
            <div className="text-2xl">{icon}</div>
            <h4 className="mt-2 font-bold text-white">{title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-white/55">{body}</p>
          </div>
        ))}
      </section>

      <footer className="mt-10 border-t border-white/10 pt-6 text-center text-[11px] leading-relaxed text-white/40">
        <p className="font-bold uppercase tracking-widest text-gold/70">TakaBondhu · Demo Environment</p>
        <p className="mt-1">
          This is an extreme-simulation presentation build. All balances, games and transactions are fake.
          18+ only. Play responsibly.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {['USDT', 'BTC', 'ETH', 'bKash', 'Nagad', 'Rocket'].map((p) => (
            <span key={p} className="rounded border border-white/15 px-2 py-1 text-[10px] font-bold text-white/50">
              {p}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
