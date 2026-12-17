'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const SLIDES = [
  {
    src: '/banners/hero1.jpg',
    kicker: 'নতুন অফার',
    title: 'প্রথম ডিপোজিটে ১২৮% বোনাস',
    sub: 'ডিপোজিট করুন — ১০ মিনিটের নিরাপত্তা পরীক্ষার পর ব্যালান্সে স্বয়ংক্রিয়ভাবে যোগ হবে।',
    cta: '/register',
    ctaLabel: 'নিবন্ধন করুন',
  },
  {
    src: '/banners/hero2.jpg',
    kicker: 'মেগা জ্যাকপট',
    title: '৳২৪,৮০,৯১৫ চলমান জ্যাকপট',
    sub: '৫০০+ স্লট গেম, লাইভ ক্যাসিনো এবং ক্র্যাশ গেমস — একটি প্ল্যাটফর্মে।',
    cta: '/',
    ctaLabel: 'এখনই খেলুন',
  },
  {
    src: '/banners/promo.jpg',
    kicker: 'ভিআইপি ক্লাব',
    title: 'সাপ্তাহিক বেতন ৳১,২৯,৯৯৯ পর্যন্ত',
    sub: 'প্রতিটি স্পিনে পয়েন্ট সংগ্রহ করুন — ব্রোঞ্জ থেকে ডায়মন্ড পর্যন্ত উৎকর্ষ করুন।',
    cta: '/promotions',
    ctaLabel: 'সকল অফার',
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-xl border border-gold/25 shadow-gold">
      <div className="relative h-[220px] sm:h-[300px] md:h-[360px]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <Image src={slide.src} alt="" fill priority={i === 0} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center gap-2.5 p-5 sm:p-9 md:max-w-[58%]">
              <span className="chip w-fit">{slide.kicker}</span>
              <h2 className="font-display text-2xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                {slide.title}
              </h2>
              <p className="max-w-lg text-xs leading-relaxed text-white/75 sm:text-sm">{slide.sub}</p>
              <Link
                href={slide.cta}
                className="btn-gold mt-1 w-fit animate-pulseGlow text-sm sm:text-base"
              >
                {slide.ctaLabel}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            aria-label={`স্লাইড ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-7 bg-gold shadow-gold' : 'w-2 bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>
    </section>
  );
}
