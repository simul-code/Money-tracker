'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMounted } from '@/lib/hooks';
import { useUI } from '@/lib/ui';
import { IconHome, IconSlot, IconTag, IconUser, IconWallet } from './Icons';

const ITEMS = [
  { href: '/', label: 'হোম', Icon: IconHome, cat: 'popular' },
  { href: '/', label: 'গেম', Icon: IconSlot, cat: 'slot' },
  { href: '/promotions', label: 'প্রমোশন', Icon: IconTag },
  { href: '/wallet', label: 'মানি', Icon: IconWallet },
  { href: '/profile', label: 'সদস্য', Icon: IconUser },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const setHomeCat = useUI((s) => s.setHomeCat);
  const mounted = useMounted();
  if (!mounted) return null;

  const go = (item) => {
    if (item.cat) setHomeCat(item.cat);
    router.push(item.href);
    if (item.cat) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-black/90 backdrop-blur-xl md:inset-x-auto md:bottom-4 md:left-1/2 md:w-[480px] md:-translate-x-1/2 md:rounded-2xl md:border md:shadow-gold">
      <ul className="mx-auto flex max-w-lg items-stretch justify-around">
        {ITEMS.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/' && (item.cat === 'popular' ? useUI.getState().homeCat === 'popular' : true)
              : pathname === item.href;
          return (
            <li key={item.label} className="flex-1">
              <Link
                href={item.href}
                onClick={(e) => {
                  if (item.cat) {
                    e.preventDefault();
                    go(item);
                  }
                }}
                className={`flex flex-col items-center gap-0.5 px-2 py-2.5 text-[11px] font-bold transition md:rounded-2xl ${
                  active ? 'text-gold' : 'text-white/55 hover:text-white'
                }`}
              >
                <item.Icon className={`h-5 w-5 ${active ? 'drop-shadow-[0_0_8px_rgba(245,197,24,0.7)]' : ''}`} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
