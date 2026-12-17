'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { selectUser, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import { HEADER_NAV, QUICK_ACTIONS } from '@/lib/games';
import { useUI } from '@/lib/ui';
import {
  IconBell,
  IconCrown,
  IconDeposit,
  IconFlagBD,
  IconGift,
  IconHeadset,
  IconPercent,
  IconTrophy,
  IconWithdraw,
} from './Icons';

const QUICK_ICONS = {
  deposit: IconDeposit,
  withdraw: IconWithdraw,
  offer: IconGift,
  reward: IconTrophy,
  rebate: IconPercent,
};

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 bg-gradient-to-b from-gold-light/30 to-gold/10 text-gold shadow-gold transition group-hover:shadow-gold-lg">
        <IconCrown className="h-5 w-5" />
      </span>
      <span className="text-2xl leading-none sm:text-3xl">
        <span className="logo-type">KING</span>
        <span className="logo-seven">777</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const mounted = useMounted();
  const user = useStore(selectUser);
  const logout = useStore((s) => s.logout);
  const setHomeCat = useUI((s) => s.setHomeCat);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    toast.success('আপনি সফলভাবে সাইন আউট হয়েছেন।');
    router.push('/');
  };

  const goCat = (cat, e) => {
    e.preventDefault();
    setHomeCat(cat || 'popular');
    if (cat === null) {
      toast('শীঘ্রই আসছে', { icon: null });
      return;
    }
    router.push('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-black/85 backdrop-blur-xl">
      {/* Quick action bar — mirrors takabet / tbajee utility row */}
      <div className="hidden border-b border-white/5 bg-gradient-to-r from-crimson-dark/40 via-black/40 to-gold/10 md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-1">
            {QUICK_ACTIONS.map((q) => {
              const Icon = QUICK_ICONS[q.id];
              return (
                <Link
                  key={q.id}
                  href={q.href}
                  className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-bold text-white/75 transition hover:bg-white/10 hover:text-gold"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {q.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-white/60">
            <button
              onClick={() => toast('লাইভ চ্যাট ডেমো — এখন অনুপলব্ধ', { icon: null })}
              className="flex items-center gap-1.5 transition hover:text-gold"
            >
              <IconHeadset className="h-4 w-4" />
              গ্রাহক সেবা
            </button>
            <span className="flex items-center gap-1.5">
              <IconFlagBD className="h-4 w-4 rounded-full" />
              বাংলা
            </span>
            <span className="flex items-center gap-1">
              <IconBell className="h-4 w-4" />
              নোটিশ
            </span>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {HEADER_NAV.map((n) => (
            <Link
              key={n.id}
              href="/"
              onClick={(e) => goCat(n.cat, e)}
              className={`rounded-lg px-3 py-2 text-sm font-bold transition hover:bg-white/5 ${
                n.cat === null ? 'text-white/60' : 'text-white/80 hover:text-gold'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {mounted && user ? (
            <>
              <Link
                href="/wallet"
                className="flex items-center gap-1.5 rounded-lg border border-gold/50 bg-gold/10 px-3 py-1.5 text-sm font-black text-gold transition hover:bg-gold/20"
              >
                ৳{Number(user.balance || 0).toFixed(2)}
              </Link>
              <button
                onClick={handleLogout}
                className="hidden rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-bold text-white/80 transition hover:border-crimson/60 hover:text-crimson-light sm:block"
              >
                সাইন আউট
              </button>
            </>
          ) : (
            mounted && (
              <>
                <Link href="/login" className="btn-ghost !px-4 !py-2 text-sm">
                  লগইন
                </Link>
                <Link href="/register" className="btn-red !px-4 !py-2 text-sm">
                  নিবন্ধন করুন
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
