'use client';

import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { OFFERS } from '@/lib/games';
import { IconPercent, IconTrophy } from '@/components/Icons';

const COMMISSION_ROWS = [
  ['প্রথম ডিপোজিট বোনাস', '১২৮%', 'নতুন সদস্য'],
  ['দ্বিতীয় ডিপোজিট বোনাস', '৬৯%', 'ধারাবাহিক'],
  ['তৃতীয় ডিপোজিট বোনাস', '৩৯%', 'ধারাবাহিক'],
  ['স্লট তাৎক্ষণিক ক্যাশব্যাক', '৩%', 'সবার জন্য'],
  ['বেট কমিশন', '০.৭৯%', 'প্রতি বেটে'],
  ['ডিপোজিট কমিশন', '০.৮৮%', 'প্রতি ডিপোজিটে'],
  ['রেফারেল বোনাস (প্রতি আমন্ত্রণ)', '৳৩০৯', 'আজীবন'],
  ['ভিআইপি সাপ্তাহিক বেতন', '৳১,২৯,৯৯৯', 'ভিআইপি সদস্য'],
];

export default function PromotionsPage() {
  const claim = (title) => toast.success(`“${title}” দাবি সফল (ডেমো)।`, { duration: 4000 });

  return (
    <div className="px-4 pt-5 sm:px-6">
      <div className="relative mb-6 overflow-hidden rounded-xl border border-gold/30 shadow-gold">
        <Image
          src="/banners/promo.jpg"
          alt="প্রমোশন"
          width={1200}
          height={400}
          className="h-44 w-full object-cover sm:h-56"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center gap-2 p-6">
          <span className="chip w-fit">প্রমোশন</span>
          <h1 className="font-display text-2xl font-black uppercase text-white sm:text-4xl">
            সবসময় চলমান <span className="text-gold-gradient">অফার</span>
          </h1>
          <p className="max-w-md text-xs text-white/70 sm:text-sm">
            বোনাস, ক্যাশব্যাক এবং ধাপে ধাপে ভিআইপি ক্লাব — পূর্ণ প্রোডাকশন প্রোমো ইঞ্জিন।
          </p>
        </div>
      </div>

      {/* Featured offer cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS.map((o) => (
          <div key={o.id} className="group overflow-hidden rounded-xl border border-white/10 bg-panel transition hover:border-gold/50 hover:shadow-gold">
            <div className="relative h-32 overflow-hidden">
              <Image
                src={o.img}
                alt={o.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <span className="absolute left-3 top-3 chip">{o.tag}</span>
            </div>
            <div className="p-4">
              <h3 className="font-display text-lg font-black uppercase tracking-wide text-white">{o.title}</h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/55">{o.body}</p>
              <button onClick={() => claim(o.title)} className="btn-gold mt-4 w-full !py-2 text-sm">
                বোনাস দাবি করুন
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Commission table — like takabet's 4-type commission banner */}
      <div className="glass mt-8 overflow-hidden rounded-xl">
        <div className="flex items-center gap-2 border-b border-gold/25 bg-gradient-to-r from-gold/15 to-transparent px-4 py-3">
          <IconPercent className="h-5 w-5 text-gold" />
          <h2 className="font-display text-lg font-black uppercase tracking-wide text-white">
            কমিশন ও বোনাস টেবিল
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/45">
                <th className="px-4 py-3">ধরন</th>
                <th className="px-4 py-3">হার / পরিমাণ</th>
                <th className="px-4 py-3">শর্ত</th>
              </tr>
            </thead>
            <tbody>
              {COMMISSION_ROWS.map(([name, rate, condition], i) => (
                <tr key={name} className={`border-b border-white/5 transition hover:bg-gold/5 ${i % 2 ? 'bg-black/20' : ''}`}>
                  <td className="px-4 py-3 font-semibold text-white/85">{name}</td>
                  <td className="px-4 py-3 font-display text-base font-black text-gold">{rate}</td>
                  <td className="px-4 py-3 text-white/50">{condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIP salary highlight */}
      <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-gold/40 bg-gradient-to-r from-crimson-dark/40 via-gold/10 to-transparent p-6 text-center sm:flex-row sm:text-left">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-gold/10 text-gold shadow-gold">
          <IconTrophy className="h-7 w-7" />
        </span>
        <div className="flex-1">
          <h3 className="font-display text-xl font-black uppercase text-white">
            ভিআইপি সাপ্তাহিক বেতন <span className="text-gold-gradient">৳১,২৯,৯৯৯</span> পর্যন্ত
          </h3>
          <p className="mt-1 text-xs text-white/60 sm:text-sm">
            আজীবন মেয়াদ — প্রতি সপ্তাহে সদস্য কোডে স্বয়ংক্রিয়ভাবে পেমেন্ট। ভিআইপি স্তর উন্নত করতে স্পিন চালিয়ে যান।
          </p>
        </div>
        <Link href="/register" className="btn-red shrink-0">
          সদস্য হোন
        </Link>
      </div>

      <p className="mt-6 text-center text-[11px] text-white/40">
        সব বোনাস ও কমিশন ডেমো সিমুলেশনের অংশ — প্রকৃত অর্থ নয়।
      </p>
    </div>
  );
}
