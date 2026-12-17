'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, GAMES } from '@/lib/games';

function GameCard({ game, index }) {
  return (
    <Link
      href={`/game/${game.id}`}
      className="group relative animate-slideUp overflow-hidden rounded-xl border border-white/10 bg-panel transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${game.gradient}`}>
        <span className="text-6xl drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)] transition duration-300 group-hover:scale-125 group-hover:-rotate-6">
          {game.emoji}
        </span>
        <span className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white/80 backdrop-blur">
          {game.provider}
        </span>
        {game.cats.includes('new') && (
          <span className="absolute right-2 top-2 rounded-md bg-neon px-1.5 py-0.5 text-[9px] font-black uppercase text-black">
            New
          </span>
        )}
        {game.cats.includes('jackpot') && (
          <span className="absolute bottom-2 left-2 rounded-md bg-danger px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
            Jackpot
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-[2px] transition group-hover:opacity-100">
          <span className="btn-gold !py-2 !text-sm">▶ Play</span>
        </div>
      </div>
      <div className="flex items-center justify-between px-3 py-2.5">
        <span className="truncate text-sm font-bold text-white">{game.name}</span>
        <span className="text-[11px] font-semibold text-gold/90">4.9★</span>
      </div>
    </Link>
  );
}

export default function GameLobby() {
  const [cat, setCat] = useState('popular');
  const games = GAMES.filter((g) => g.cats.includes(cat));

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-black text-white sm:text-2xl">
          🎰 Game <span className="text-gold-gradient">Lobby</span>
        </h3>
        <div className="flex gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                cat === c.id ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold' : 'text-white/60 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {games.map((g, i) => (
          <GameCard key={g.id} game={g} index={i} />
        ))}
      </div>
    </section>
  );
}
