'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';

export default function RegisterPage() {
  const mounted = useMounted();
  const router = useRouter();
  const register = useStore((s) => s.register);
  const session = useStore((s) => s.session);
  const [form, setForm] = useState({ username: '', password: '', phone: '', referral: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (mounted && session) {
    router.replace('/');
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = register(form);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    toast.success('Account created! Welcome to TakaBondhu 🎉', { icon: '👑' });
    router.push('/wallet');
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-8">
      <form onSubmit={submit} className="glass-gold w-full max-w-md animate-slideUp rounded-2xl p-6 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-gold-light to-gold text-2xl font-black text-black shadow-gold">
            👑
          </div>
          <h1 className="font-display text-2xl font-black">
            Create <span className="text-gold-gradient">Account</span>
          </h1>
          <p className="mt-1 text-sm text-white/55">30 seconds — then deposit & play</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-danger/50 bg-danger/10 px-3 py-2 text-sm font-semibold text-danger">
            {error}
          </div>
        )}

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Username *</label>
        <input className="input-dark mb-3" value={form.username} onChange={set('username')} placeholder="min 3 characters" required />

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Password *</label>
        <input className="input-dark mb-3" type="password" value={form.password} onChange={set('password')} placeholder="min 4 characters" required />

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Phone</label>
        <input className="input-dark mb-3" value={form.phone} onChange={set('phone')} placeholder="+880 1XXXXXXXXX" />

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Referral Code</label>
        <input className="input-dark mb-5" value={form.referral} onChange={set('referral')} placeholder="Optional" />

        <button className="btn-gold w-full" disabled={busy || !mounted}>
          {busy ? 'Creating…' : 'Register & Get Started'}
        </button>

        <p className="mt-4 text-center text-sm text-white/55">
          Already a member?{' '}
          <Link href="/login" className="font-bold text-gold hover:underline">
            Login
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] text-white/35">
          Demo environment — all funds are simulated.
        </p>
      </form>
    </div>
  );
}
