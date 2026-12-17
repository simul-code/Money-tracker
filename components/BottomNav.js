'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMounted } from '@/lib/hooks';

const ITEMS = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/promotions', label: 'Promotions', icon: '🎁' },
  { href: '/wallet', label: 'Wallet', icon: '👛' },
  { href: '/profile', label: 'Profile', icon: '👤' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const mounted = useMounted();
  if (!mounted) return null;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-black/85 backdrop-blur-xl md:inset-x-auto md:bottom-4 md:left-1/2 md:w-[440px] md:-translate-x-1/2 md:rounded-2xl md:border md:shadow-gold">
      <ul className="mx-auto flex max-w-lg items-stretch justify-around">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-2 py-2.5 text-[11px] font-semibold transition md:rounded-2xl ${
                  active ? 'text-gold' : 'text-white/55 hover:text-white'
                }`}
              >
                <span className={`text-xl transition ${active ? 'scale-110 drop-shadow-[0_0_8px_rgba(245,197,24,0.7)]' : ''}`}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
