'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import { IconCheck, IconLock, IconPhone, IconUser } from '@/components/Icons';

export default function RegisterPage() {
  const mounted = useMounted();
  const router = useRouter();
  const register = useStore((s) => s.register);
  const session = useStore((s) => s.session);
  const [form, setForm] = useState({ username: '', phone: '', password: '', confirm: '', referral: '' });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (mounted && session) {
    router.replace('/');
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('পাসওয়ার্ড দুটি মিলছে না।');
      return;
    }
    if (!agree) {
      setError('শর্তাবলী ও ১৮+ নীতিতে সম্মতি দিন।');
      return;
    }
    setBusy(true);
    const res = register(form);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    toast.success('অ্যাকাউন্ট তৈরি হয়েছে! KING777-এ স্বাগতম।');
    router.push('/wallet');
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-8">
      <form onSubmit={submit} className="glass-gold w-full max-w-md animate-slideUp rounded-xl p-6 sm:p-8">
        <div className="mb-5 text-center">
          <p className="text-3xl">
            <span className="logo-type">KING</span>
            <span className="logo-seven">777</span>
          </p>
          <h1 className="mt-2 font-display text-xl font-black uppercase tracking-wide text-white">
            নিবন্ধন <span className="text-gold-gradient">করুন</span>
          </h1>
          <p className="mt-1 text-sm text-white/55">৩০ সেকেন্ডে অ্যাকাউন্ট খুলে ডিপোজিট করুন</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-crimson/50 bg-crimson/10 px-3 py-2 text-sm font-semibold text-crimson-light">
            {error}
          </div>
        )}

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">ইউজারনেম *</label>
        <div className="relative mb-3">
          <IconUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input className="input-dark !pl-10" value={form.username} onChange={set('username')} placeholder="কমপক্ষে ৩ অক্ষর" required />
        </div>

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">মোবাইল নম্বর *</label>
        <div className="relative mb-3">
          <IconPhone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input className="input-dark !pl-10" value={form.phone} onChange={set('phone')} placeholder="০১XXXXXXXXX" required />
        </div>

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">পাসওয়ার্ড *</label>
        <div className="relative mb-3">
          <IconLock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input className="input-dark !pl-10" type="password" value={form.password} onChange={set('password')} placeholder="কমপক্ষে ৪ অক্ষর" required />
        </div>

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">কনফার্ম পাসওয়ার্ড *</label>
        <input className="input-dark mb-3" type="password" value={form.confirm} onChange={set('confirm')} placeholder="আবার লিখুন" required />

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">রেফারেল কোড</label>
        <input className="input-dark mb-4" value={form.referral} onChange={set('referral')} placeholder="ঐচ্ছিক" />

        <button
          type="button"
          onClick={() => setAgree((a) => !a)}
          className="mb-4 flex w-full items-start gap-2.5 rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-left text-xs leading-relaxed text-white/65 transition hover:border-gold/40"
        >
          <span
            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
              agree ? 'border-gold bg-gold text-black' : 'border-white/30'
            }`}
          >
            {agree && <IconCheck className="h-3 w-3" />}
          </span>
          আমার বয়স ১৮+ এবং আমি শর্তাবলী, গোপনীয়তা নীতি ও দায়িত্বশীল গেমিং নীতিতে সম্মত।
        </button>

        <button className="btn-red w-full" disabled={busy || !mounted}>
          {busy ? 'তৈরি হচ্ছে…' : 'নিবন্ধন করুন'}
        </button>

        <p className="mt-4 text-center text-sm text-white/55">
          ইতিমধ্যে সদস্য?{' '}
          <Link href="/login" className="font-bold text-gold hover:underline">
            লগইন করুন
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] text-white/35">ডেমো সিমুলেশন — সব তথ্য শুধু আপনার ব্রাউজারে সংরক্ষিত</p>
      </form>
    </div>
  );
}
