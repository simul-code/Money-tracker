'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { selectUser, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';

export default function Header() {
  const mounted = useMounted();
  const user = useStore(selectUser);
  const logout = useStore((s) => s.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-gold-light to-gold text-lg font-black text-black shadow-gold transition group-hover:shadow-gold-lg">
            ₮
          </span>
          <span className="font-display text-xl font-black tracking-wide">
            <span className="text-gold-gradient">Taka</span>
            <span className="text-white">Bondhu</span>
          </span>
          <span className="hidden rounded bg-danger/20 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-danger sm:inline">
            Demo
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/5 hover:text-gold">Home</Link>
          <Link href="/promotions" className="rounded-lg px-3 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/5 hover:text-gold">Promotions</Link>
          <Link href="/wallet" className="rounded-lg px-3 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/5 hover:text-gold">Wallet</Link>
        </nav>

        <div className="flex items-center gap-2">
          {mounted && user ? (
            <>
              <Link
                href="/wallet"
                className="hidden rounded-lg border border-gold/40 bg-gold/10 px-3 py-1.5 text-sm font-bold text-gold sm:block"
              >
                ${Number(user.balance || 0).toFixed(2)}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white/80 transition hover:border-danger/60 hover:text-danger"
              >
                Logout
              </button>
            </>
          ) : (
            mounted && (
              <>
                <Link href="/login" className="btn-ghost !px-4 !py-2 text-sm">
                  Login
                </Link>
                <Link href="/register" className="btn-gold !px-4 !py-2 text-sm">
                  Register
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
