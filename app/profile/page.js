'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { selectBalance, selectMyTx, selectUser, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import {
  IconBell,
  IconDeposit,
  IconLogout,
  IconPercent,
  IconTag,
  IconTrophy,
  IconUser,
  IconWallet,
} from '@/components/Icons';

const MENU = [
  { id: 'account', label: 'আমার অ্যাকাউন্ট', Icon: IconUser },
  { id: 'bets', label: 'বেটিং রেকর্ড', Icon: IconTrophy, href: '/wallet' },
  { id: 'deposit', label: 'ডিপোজিট', Icon: IconDeposit, href: '/wallet' },
  { id: 'profit', label: 'লাভ ও ক্ষতি', Icon: IconPercent, href: '/wallet' },
  { id: 'message', label: 'অভ্যন্তরীণ বার্তা', Icon: IconBell },
  { id: 'bonus', label: 'আমার বোনাস', Icon: IconTag, href: '/promotions' },
];

export default function ProfilePage() {
  const mounted = useMounted();
  const router = useRouter();
  const user = useStore(selectUser);
  const balance = useStore(selectBalance);
  const txs = useStore(selectMyTx);
  const logout = useStore((s) => s.logout);

  useEffect(() => {
    if (mounted && !user) router.replace('/login');
  }, [mounted, user, router]);

  const stats = useMemo(() => {
    const dep = txs.filter((t) => t.type === 'deposit');
    const wd = txs.filter((t) => t.type === 'withdraw');
    const totalDep = dep.reduce((a, t) => a + t.amount, 0);
    const totalWd = wd.reduce((a, t) => a + t.amount, 0);
    return { depCount: dep.length, wdCount: wd.length, totalDep, totalWd };
  }, [txs]);

  if (!mounted || !user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <div className="skeleton h-64 rounded-xl" />
      </div>
    );
  }

  const doLogout = () => {
    logout();
    toast.success('আপনি সফলভাবে সাইন আউট হয়েছেন।');
    router.push('/');
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-6 sm:px-6">
      <div className="glass-gold rounded-xl p-6 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold text-3xl font-black text-black shadow-gold-lg">
          <IconUser className="h-10 w-10 text-black" />
        </div>
        <h1 className="mt-3 font-display text-2xl font-black uppercase tracking-wide text-white">{user.username}</h1>
        <p className="text-sm text-white/55">{user.phone || 'ফোন যোগ করা হয়নি'}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <span className="chip">সদস্য: {new Date(user.createdAt).toLocaleDateString('bn-BD')}</span>
          <span className="chip">ডেমো</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            [`৳${(balance || 0).toFixed(2)}`, 'ব্যালান্স'],
            [`৳${stats.totalDep.toFixed(2)}`, 'মোট ডিপোজিট'],
            [`৳${stats.totalWd.toFixed(2)}`, 'মোট উত্তোলন'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-lg border border-white/10 bg-black/30 py-3">
              <div className="font-mono text-sm font-black text-gold">{v}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/45">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Member centre menu — mirrors tbajee's member center */}
      <div className="glass mt-4 overflow-hidden rounded-xl">
        <h2 className="border-b border-white/10 bg-black/30 px-4 py-3 text-xs font-black uppercase tracking-widest text-gold">
          সদস্য কেন্দ্র
        </h2>
        <ul>
          {MENU.map((m, i) => (
            <li key={m.id} className={i ? 'border-t border-white/5' : ''}>
              <button
                onClick={() => {
                  if (m.href) router.push(m.href);
                  else toast('এই ফিচারটি ডেমোতে শীঘ্রই আসছে', { icon: null });
                }}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm font-semibold text-white/80 transition hover:bg-gold/5 hover:text-gold"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gold">
                  <m.Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">{m.label}</span>
                <span className="text-white/30">›</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        <Link href="/wallet" className="btn-gold w-full justify-center">
          <IconWallet className="h-4 w-4" />
          ওয়ালেট খুলুন
        </Link>
        <button
          onClick={doLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-crimson/50 bg-crimson/10 px-5 py-3 font-bold text-crimson-light transition hover:bg-crimson/20"
        >
          <IconLogout className="h-4 w-4" />
          সাইন আউট
        </button>
      </div>

      <p className="mt-5 text-center text-[11px] text-white/35">
        KING777 ডেমো বিল্ড · সব তথ্য শুধু আপনার ব্রাউজারে · ১৮+
      </p>
    </div>
  );
}
