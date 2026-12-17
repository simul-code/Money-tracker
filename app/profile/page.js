'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { selectBalance, selectMyTx, selectUser, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';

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
        <div className="skeleton h-64 rounded-2xl" />
      </div>
    );
  }

  const doLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    router.push('/');
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-6 sm:px-6">
      <div className="glass-gold rounded-2xl p-6 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold text-3xl font-black text-black shadow-gold-lg">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <h1 className="mt-3 font-display text-2xl font-black text-white">{user.username}</h1>
        <p className="text-sm text-white/55">{user.phone || 'No phone added'}</p>
        <div className="mt-3 flex justify-center gap-2">
          <span className="chip">Member since {new Date(user.createdAt).toLocaleDateString()}</span>
          <span className="chip">Demo</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            [`$${(balance || 0).toFixed(2)}`, 'Balance'],
            [`$${stats.totalDep.toFixed(2)}`, 'Deposited'],
            [`$${stats.totalWd.toFixed(2)}`, 'Withdrawn'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl border border-white/10 bg-black/30 py-3">
              <div className="font-mono text-sm font-black text-gold">{v}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/45">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass mt-4 rounded-2xl p-4">
        <h2 className="mb-3 text-xs font-black uppercase tracking-widest text-gold/80">Account Activity</h2>
        <ul className="flex flex-col gap-2 text-sm">
          <li className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-white/60">Deposit requests</span>
            <span className="font-bold text-white">{stats.depCount}</span>
          </li>
          <li className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-white/60">Withdrawal requests</span>
            <span className="font-bold text-white">{stats.wdCount}</span>
          </li>
          <li className="flex justify-between">
            <span className="text-white/60">Referral code</span>
            <span className="font-bold text-gold">{user.referral || '—'}</span>
          </li>
        </ul>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        <Link href="/wallet" className="btn-gold w-full">Open Wallet</Link>
        <Link href="/promotions" className="btn-ghost w-full">My Bonuses</Link>
        <button onClick={doLogout} className="w-full rounded-xl border border-danger/50 bg-danger/10 px-5 py-3 font-bold text-danger transition hover:bg-danger/20">
          Logout
        </button>
      </div>

      <p className="mt-5 text-center text-[11px] text-white/35">
        TakaBondhu demo build · all funds simulated · 18+ only
      </p>
    </div>
  );
}
