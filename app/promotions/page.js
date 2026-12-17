'use client';

import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';

const OFFERS = [
  {
    icon: '🎁',
    title: 'Welcome Bonus 100%',
    body: 'First deposit matched up to $500. Credited with your deposit after the 10-minute settlement window.',
    tag: 'New players',
  },
  {
    icon: '🔄',
    title: 'Daily Reload 50%',
    body: 'Top up every day and get a 50% reload bonus up to $200 credited instantly to your bonus wallet.',
    tag: 'Daily',
  },
  {
    icon: '💸',
    title: 'Weekly Cashback 15%',
    body: 'Get back 15% of your weekly net losses every Monday — no wagering requirements.',
    tag: 'VIP',
  },
  {
    icon: '🎰',
    title: 'Free Spins Friday',
    body: 'Deposit $25+ on Friday and receive 50 free spins on Fortune Tiger.',
    tag: 'Weekend',
  },
  {
    icon: '👑',
    title: 'VIP Loyalty Club',
    body: 'Earn points on every spin. Bronze → Silver → Gold → Diamond with escalating perks.',
    tag: 'Loyalty',
  },
  {
    icon: '🤝',
    title: 'Refer a Friend $20',
    body: 'Share your referral code — both of you get $20 once your friend deposits.',
    tag: 'Referral',
  },
];

export default function PromotionsPage() {
  const claim = (title) => toast.success(`“${title}” claimed (demo) — enjoy!`, { icon: '🎉' });

  return (
    <div className="px-4 pt-5 sm:px-6">
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-gold/30 shadow-gold">
        <Image src="/banners/promo.jpg" alt="Promotions" width={1200} height={400} className="h-44 w-full object-cover sm:h-56" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center gap-2 p-6">
          <span className="chip w-fit">Promotions</span>
          <h1 className="font-display text-2xl font-black text-white sm:text-4xl">
            Rewards that <span className="text-gold-gradient">never sleep</span>
          </h1>
          <p className="max-w-md text-xs text-white/70 sm:text-sm">
            Bonuses, cashback and a tiered VIP club — the full production promo engine.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((o) => (
          <div key={o.title} className="glass group flex flex-col rounded-2xl p-4 transition hover:border-gold/50 hover:shadow-gold">
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl transition group-hover:scale-110">{o.icon}</span>
              <span className="chip">{o.tag}</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-black text-white">{o.title}</h3>
            <p className="mt-1 flex-1 text-xs leading-relaxed text-white/55">{o.body}</p>
            <button onClick={() => claim(o.title)} className="btn-gold mt-4 w-full !py-2.5 text-sm">
              Claim Bonus
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/wallet" className="text-sm font-bold text-gold hover:underline">
          Go to Wallet to deposit →
        </Link>
      </div>
    </div>
  );
}
