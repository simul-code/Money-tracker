// Static game catalogue for the lobby.
export const GAMES = [
  { id: 'fortune-tiger', name: 'Fortune Tiger', provider: 'PG Soft', emoji: '🐯', gradient: 'from-amber-500 via-orange-600 to-red-700', cats: ['popular', 'new'] },
  { id: 'gates-of-olympus', name: 'Gates of Olympus', provider: 'Pragmatic', emoji: '⚡', gradient: 'from-sky-400 via-blue-600 to-indigo-800', cats: ['popular', 'jackpot'] },
  { id: 'sweet-bonanza', name: 'Sweet Bonanza', provider: 'Pragmatic', emoji: '🍬', gradient: 'from-pink-400 via-fuchsia-500 to-purple-700', cats: ['popular'] },
  { id: 'mega-moolah', name: 'Mega Moolah', provider: 'Microgaming', emoji: '🦁', gradient: 'from-lime-400 via-emerald-600 to-teal-800', cats: ['jackpot'] },
  { id: 'book-of-dead', name: 'Book of Dead', provider: 'Play\'n GO', emoji: '📜', gradient: 'from-yellow-500 via-amber-600 to-stone-800', cats: ['popular'] },
  { id: 'starlight', name: 'Starlight Princess', provider: 'Pragmatic', emoji: '🌸', gradient: 'from-rose-300 via-pink-500 to-violet-700', cats: ['new', 'jackpot'] },
  { id: 'blackjack-royal', name: 'Blackjack Royal', provider: 'Evolution', emoji: '🃏', gradient: 'from-slate-300 via-slate-600 to-black', cats: ['new'] },
  { id: 'roulette-eu', name: 'European Roulette', provider: 'Evolution', emoji: '🎡', gradient: 'from-red-500 via-red-700 to-red-950', cats: ['popular'] },
  { id: 'aztec-gems', name: 'Aztec Gems', provider: 'Pragmatic', emoji: '🗿', gradient: 'from-emerald-400 via-green-600 to-green-900', cats: ['new'] },
  { id: 'dragon-tiger', name: 'Dragon Tiger', provider: 'SA Gaming', emoji: '🐉', gradient: 'from-orange-400 via-red-500 to-rose-800', cats: ['jackpot'] },
  { id: 'olympus-1000', name: 'Zeus 1000x', provider: 'Pragmatic', emoji: '🌩️', gradient: 'from-cyan-300 via-teal-500 to-blue-900', cats: ['new', 'jackpot'] },
  { id: 'fortune-ox', name: 'Fortune Ox', provider: 'PG Soft', emoji: '🐂', gradient: 'from-yellow-300 via-amber-500 to-orange-800', cats: ['popular', 'new'] },
];

export const CATEGORIES = [
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'New Games' },
  { id: 'jackpot', label: 'Jackpot' },
];

export const DEPOSIT_METHODS = [
  { id: 'usdt', label: 'USDT (TRC20)', note: 'Crypto · 10 min credit', icon: '💵' },
  { id: 'btc', label: 'Bitcoin', note: 'Crypto · 10 min credit', icon: '₿' },
  { id: 'eth', label: 'Ethereum', note: 'Crypto · 10 min credit', icon: '⧫' },
  { id: 'bkash', label: 'bKash', note: 'Local · 10 min credit', icon: '📱' },
  { id: 'nagad', label: 'Nagad', note: 'Local · 10 min credit', icon: '📲' },
  { id: 'rocket', label: 'Rocket', note: 'Local · 10 min credit', icon: '🚀' },
];

export const PRESET_AMOUNTS = [10, 25, 50, 100, 250, 500];

export const FAKE_WINNERS = [
  'Rakib won $1,240 on Fortune Tiger',
  'Sabbir hit JACKPOT $8,500 on Mega Moolah',
  'Nusrat won $675 on Sweet Bonanza',
  'Tanvir won $2,310 on Gates of Olympus',
  'Mehedi won $940 on Starlight Princess',
  'Farhan won $5,120 on Zeus 1000x',
  'Ayesha won $430 on Aztec Gems',
  'Shakib won $3,780 on Fortune Ox',
];
