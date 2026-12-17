'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';

export default function LoginPage() {
  const mounted = useMounted();
  const router = useRouter();
  const login = useStore((s) => s.login);
  const session = useStore((s) => s.session);
  const [username, setUsername] = useState('');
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
    const res = login(username, password);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    toast.success('Welcome back! Logged in successfully.');
    router.push('/wallet');
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-8">
      <form onSubmit={submit} className="glass-gold w-full max-w-md animate-slideUp rounded-2xl p-6 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-gold-light to-gold text-2xl font-black text-black shadow-gold">
            ₮
          </div>
          <h1 className="font-display text-2xl font-black">
            <span className="text-gold-gradient">Welcome</span> Back
          </h1>
          <p className="mt-1 text-sm text-white/55">Login to your TakaBondhu account</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-danger/50 bg-danger/10 px-3 py-2 text-sm font-semibold text-danger">
            {error}
          </div>
        )}

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Username</label>
        <input
          className="input-dark mb-4"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="your_username"
          autoComplete="username"
          required
        />

        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Password</label>
        <input
          className="input-dark mb-5"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />

        <button className="btn-gold w-full" disabled={busy || !mounted}>
          {busy ? 'Signing in…' : 'Login'}
        </button>

        <p className="mt-4 text-center text-sm text-white/55">
          No account?{' '}
          <Link href="/register" className="font-bold text-gold hover:underline">
            Register now
          </Link>
        </p>
      </form>
    </div>
  );
}
