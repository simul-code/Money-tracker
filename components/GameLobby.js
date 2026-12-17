'use client';

import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES, GAMES } from '@/lib/games';
import { useStore } from '@/lib/store';
import { useUI } from '@/lib/ui';
import { IconStar } from './Icons';

function GameCard({ game, index, fav, onFav }) {
  return (
    <div
      className="group relative animate-slideUp overflow-hidden rounded-lg border border-white/10 bg-panel transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-gold"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={game.img}
          alt={game.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-gold backdrop-blur">
          {game.provider}
        </span>

        <button
          onClick={onFav}
          aria-label="প্রিয় তালিকা"
          className={`absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 backdrop-blur transition ${
            fav ? 'text-gold' : 'text-white/60 hover:text-gold'
          }`}
        >
          <IconStar className="h-4 w-4" filled={fav} />
        </button>

        {/* Hover overlay — like tbajee'sএখন খেলুন / ফ্রি ট্রায়াল */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70 opacity-0 backdrop-blur-[1px] transition group-hover:opacity-100">
          <Link href={`/game/${game.id}`} className="btn-gold !py-1.5 text-xs">
            এখন খেলুন
          </Link>
          <Link
            href={game.cats.includes('crash') ? `/demo/crash/${game.id}` : `/demo/slots/${game.id}`}
            className="btn-ghost !border-gold/60 !px-4 !py-1.5 !text-xs !text-gold"
          >
            ফ্রি ট্রায়াল
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1 px-2 py-2">
        <Link href={`/game/${game.id}`} className="truncate text-xs font-bold text-white transition hover:text-gold sm:text-sm">
          {game.name}
        </Link>
      </div>
    </div>
  );
}

export default function GameLobby() {
  const cat = useUI((s) => s.homeCat);
  const setCat = useUI((s) => s.setHomeCat);
  const favorites = useStore((s) => s.favorites);
  const toggleFav = useStore((s) => s.toggleFav);

  const games = cat === 'fav' ? GAMES.filter((g) => favorites.includes(g.id)) : GAMES.filter((g) => g.cats.includes(cat));

  return (
    <section id="lobby" className="mt-7">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-lg font-black uppercase tracking-wide text-white sm:text-xl">
          <span className="h-5 w-1 rounded bg-gradient-to-b from-gold-light to-gold" />
          গেম <span className="text-gold-gradient">লবি</span>
        </h3>
        <span className="text-xs font-bold text-white/40">{games.length} টি গেম</span>
      </div>

      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-black transition sm:text-sm ${
              cat === c.id
                ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold'
                : 'border border-white/10 bg-white/5 text-white/65 hover:border-gold/40 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {games.length === 0 ? (
        <div className="rounded-lg border border-dashed border-white/15 bg-black/20 p-10 text-center text-sm text-white/45">
          {cat === 'fav'
            ? 'প্রিয় তালিকা খালি — কার্ডের উপরে তারকা চাপুন গেম সংরক্ষণ করতে।'
            : 'এই ক্যাটাগরিতে কোনো গেম পাওয়া যায়নি।'}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {games.map((g, i) => (
            <GameCard
              key={g.id}
              game={g}
              index={i}
              fav={favorites.includes(g.id)}
              onFav={() => toggleFav(g.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
