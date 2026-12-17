import Link from 'next/link';
import GameLobby from '@/components/GameLobby';
import HeroCarousel from '@/components/HeroCarousel';
import { ANNOUNCEMENTS, FAKE_WINNERS } from '@/lib/games';
import { IconCheck, IconShield } from '@/components/Icons';

function WinnerTicker() {
  const line = FAKE_WINNERS.concat(FAKE_WINNERS);
  return (
    <div className="mt-3 overflow-hidden rounded-lg border border-neon/25 bg-neon/5 py-2">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-xs font-semibold text-neon/90 sm:text-sm">
        {line.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}

function OfferMarquee() {
  const line = ANNOUNCEMENTS.concat(ANNOUNCEMENTS);
  return (
    <div className="mt-3 overflow-hidden rounded-lg border border-gold/25 bg-gradient-to-r from-crimson-dark/30 via-gold/5 to-transparent py-2">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-xs font-bold text-gold/95 sm:text-sm">
        {line.map((a, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rotate-45 bg-crimson-light" />
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatBar() {
  const stats = [
    ['৫০০+', 'গেম'],
    ['৳২.৪কোটি', 'জ্যাকপট'],
    ['১০ মিনিট', 'অটো-ক্রেডিট'],
    ['২৪/৭', 'সাপোর্ট'],
  ];
  return (
    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {stats.map(([v, l]) => (
        <div key={l} className="glass rounded-lg px-4 py-3 text-center">
          <div className="font-display text-lg font-black text-gold sm:text-xl">{v}</div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/50">{l}</div>
        </div>
      ))}
    </div>
  );
}

function Providers() {
  const list = ['PG', 'PP', 'JILI', 'EVO', 'MG', 'JDB', 'FC', 'SPRIBE'];
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <span className="mr-2 text-xs font-black uppercase tracking-widest text-white/40">প্রোভাইডার</span>
      {list.map((p) => (
        <span
          key={p}
          className="rounded-md border border-white/15 bg-black/40 px-3 py-1.5 font-display text-sm font-black tracking-wider text-white/55 transition hover:border-gold/60 hover:text-gold"
        >
          {p}
        </span>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-gold/20 bg-black/50 px-4 pt-8 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl">
            <span className="logo-type">KING</span>
            <span className="logo-seven">777</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/50">
            KING777 প্রিমিয়াম অনলাইন এন্টারটেইনমেন্ট প্ল্যাটফর্মের একটি ডেমো সিমুলেশন। এখানকার সব ব্যালান্স,
            বোনাস ও লেনদেন সম্পূর্ণ ভান।
          </p>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-black text-white/60">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-danger text-[10px] font-black text-crimson-light">
              18+
            </span>
            দায়িত্বশীল গেমিং
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-black uppercase tracking-widest text-gold">সাহায্য কেন্দ্র</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/55">
            <li><Link href="/promotions" className="hover:text-gold">সাধারণ শর্তাবলী</Link></li>
            <li><Link href="/wallet" className="hover:text-gold">ডিপোজিট/উত্তোলন নির্দেশনা</Link></li>
            <li><Link href="/promotions" className="hover:text-gold">বোনাস নীতিমালা</Link></li>
            <li><Link href="/profile" className="hover:text-gold">আমার অ্যাকাউন্ট</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-black uppercase tracking-widest text-gold">খেলা সমূহ</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/55">
            <li><Link href="/" className="hover:text-gold">স্লট গেম</Link></li>
            <li><Link href="/" className="hover:text-gold">লাইভ ক্যাসিনো</Link></li>
            <li><Link href="/" className="hover:text-gold">ক্র্যাশ গেম</Link></li>
            <li><Link href="/promotions" className="hover:text-gold">জ্যাকপট</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-black uppercase tracking-widest text-gold">পেমেন্ট পার্টনার</h4>
          <div className="flex flex-wrap gap-2">
            {['bKash', 'Nagad', 'Rocket', 'Upay', 'USDT', 'Bank'].map((p) => (
              <span key={p} className="rounded border border-white/15 px-2 py-1 text-[10px] font-bold text-white/55">
                {p}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/40">
            <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
            লাইসেন্সড অপারেটর কর্তৃক নিয়ন্ত্রিত (ডেমো) — সর্বোচ্চ নিরাপত্তা ও গোপনীয়তা নিশ্চিত।
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-[11px] text-white/35">
        © 2026 KING777 Demo. সব অধিকার সংরক্ষিত। এটি একটি সিমুলেশন প্রজেক্ট — প্রকৃত অর্থ লেনদেন নয়।
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="px-4 pt-4 sm:px-6">
      <HeroCarousel />
      <OfferMarquee />
      <WinnerTicker />
      <StatBar />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-gradient-to-r from-crimson-dark/40 via-gold/5 to-transparent p-4 sm:p-5">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-black text-white sm:text-xl">
            <IconCheck className="h-5 w-5 text-neon" />
            নতুন? <span className="text-gold-gradient">৩০ সেকেন্ডে নিবন্ধন</span>
          </h3>
          <p className="mt-1 text-xs text-white/60 sm:text-sm">
            নিবন্ধন → ডিপোজিট → ১০ মিনিট অটো-ক্রেডিট → খেলুন → উত্তোলন। পূর্ণ প্রোডাকশন-স্টাইল ফ্লো।
          </p>
        </div>
        <Link href="/register" className="btn-red whitespace-nowrap">
          অ্যাকাউন্ট খুলুন
        </Link>
      </div>

      <GameLobby />
      <Providers />
      <Footer />
    </div>
  );
}
