'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const SLIDES = [
  { src: '/banners/hero1.jpg', kicker: 'Welcome Bonus', title: '100% First Deposit Bonus', sub: 'Deposit now — credited automatically after the 10-minute security check.', cta: '/register' },
  { src: '/banners/hero2.jpg', kicker: 'Mega Jackpot', title: '$2,480,915 and rising', sub: 'Spin the reels on 500+ slot games from top providers.', cta: '/' },
  { src: '/banners/promo.jpg', kicker: 'VIP Club', title: 'Daily Cashback up to 15%', sub: 'Real-feel wallet with simulated production transaction flow.', cta: '/promotions' },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-gold/20 shadow-gold">
      <div className="relative h-[240px] sm:h-[320px] md:h-[380px]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <Image src={slide.src} alt="" fill priority={i === 0} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 sm:p-10 md:max-w-[60%]">
              <span className="chip w-fit animate-pulseGlow">{slide.kicker}</span>
              <h2 className="font-display text-2xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                {slide.title}
              </h2>
              <p className="max-w-lg text-sm text-white/75 sm:text-base">{slide.sub}</p>
              <Link href={slide.cta} className="btn-gold w-fit animate-pulseGlow mt-1">
                {slide.kicker === 'Mega Jackpot' ? 'Play Now' : 'Claim Now'} →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-7 bg-gold shadow-gold' : 'w-2 bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>
    </section>
  );
}
