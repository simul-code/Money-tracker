'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '@/lib/games';
import { IconClose } from './Icons';

// First-visit announcement popup — both reference sites show a bonus window
// on load; this reproduces that behaviour (once per session).
export default function AnnouncementModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('k777_announced')) setOpen(true);
  }, []);

  const close = () => {
    sessionStorage.setItem('k777_announced', '1');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={close}>
      <div
        className="glass-gold w-full max-w-md animate-slideUp overflow-hidden rounded-2xl shadow-gold-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-28 overflow-hidden">
          <img src="/banners/hero1.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <button
            onClick={close}
            aria-label="বন্ধ করুন"
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-crimson"
          >
            <IconClose className="h-4 w-4" />
          </button>
          <p className="absolute bottom-2 left-4 font-display text-xl font-black tracking-wide">
            <span className="logo-type">KING</span>
            <span className="logo-seven">777</span>
            <span className="ml-2 text-sm font-bold text-gold">বিশেষ ঘোষণা</span>
          </p>
        </div>

        <div className="p-5">
          <ul className="flex flex-col gap-2.5">
            {ANNOUNCEMENTS.slice(0, 5).map((a) => (
              <li key={a} className="flex items-start gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-sm leading-relaxed text-white/85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex gap-2">
            <Link href="/register" onClick={close} className="btn-red flex-1 justify-center">
              এখনই নিবন্ধন করুন
            </Link>
            <button onClick={close} className="btn-ghost flex-1 justify-center">
              পরে দেখব
            </button>
          </div>
          <p className="mt-3 text-center text-[10px] uppercase tracking-widest text-white/35">
            ডেমো সিমুলেশন · ১৮+ · শর্তাবলী প্রযোজ্য
          </p>
        </div>
      </div>
    </div>
  );
}
