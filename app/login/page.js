'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import { IconLock, IconUser } from '@/components/Icons';

export default function LoginPage() {
  const mounted = useMounted();
  const router = useRouter();
  const login = useStore((s) => s.login);
  const session = useStore((s) => s.session);
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (mounted && session) {
    router.replace('/wallet');
  }

  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = login(identity, password);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    toast.success('স্বাগতম! আপনি সফলভাবে লগইন করেছেন।');
    router.push('/wallet');
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-8">
      <form onSubmit={submit} className="glass-gold w-full max-w-md animate-slideUp rounded-xl p-6 sm:p-8">
        <div className="mb-6 text-center">
          <p className="text-3xl">
            <span className="logo-type">KING</span>
            <span className="logo-seven">777</span>
          </p>
          <h1 className="mt-2 font-display text-xl font-black uppercase tracking-wide text-white">
            লগইন <span className="text-gold-gradient">অ্যাকাউন্ট</span>
          </h1>
          <p className="mt-1 text-sm text-white/55">আপনার ইউজারনেম বা মোবাইল নম্বর দিয়ে প্রবেশ করুন</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-crimson/50 bg-crimson/10 px-3 py-2 text-sm font-semibold text-crimson-light">
            {error}
          </div>
        )}

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">ইউজারনেম / মোবাইল নম্বর</label>
        <div className="relative mb-4">
          <IconUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            className="input-dark !pl-10"
            value={identity}
            onChange={(e) => setIdentity(e.target.value)}
            placeholder="ইউজারনেম বা ০১XXXXXXXXX"
            autoComplete="username"
            required
          />
        </div>

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">পাসওয়ার্ড</label>
        <div className="relative mb-5">
          <IconLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            className="input-dark !pl-10"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </div>

        <button className="btn-red w-full" disabled={busy || !mounted}>
          {busy ? 'প্রবেশ করা হচ্ছে…' : 'লগইন'}
        </button>

        <div className="mt-4 flex items-center justify-between text-sm text-white/55">
          <Link href="/register" className="font-bold text-gold hover:underline">
            নতুন অ্যাকাউন্ট?
          </Link>
          <button
            type="button"
            onClick={() => toast('পাসওয়ার্ড রিসেট ডেমোতে অনুপলব্ধ', { icon: null })}
            className="text-white/45 hover:text-white"
          >
            পাসওয়ার্ড ভুলে গেছেন?
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] text-white/35">ডেমো সিমুলেশন — সব তথ্য শুধু আপনার ব্রাউজারে সংরক্ষিত</p>
      </form>
    </div>
  );
}
