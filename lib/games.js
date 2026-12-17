// KING777 game catalogue — Bengali UI, no emoji (art lives in /public/games).
export const GAMES = [
  { id: 'fortune-tiger', name: 'ফরচুন টাইগার', provider: 'PG', img: '/games/fortune-tiger.jpg', cats: ['popular', 'new', 'slot'] },
  { id: 'gates-olympus', name: 'গেটস অফ ওলিম্পাস', provider: 'PP', img: '/games/gates-olympus.jpg', cats: ['popular', 'jackpot', 'slot'] },
  { id: 'sweet-bonanza', name: 'সুইট বনাঞ্জা', provider: 'PP', img: '/games/sweet-bonanza.jpg', cats: ['popular', 'slot'] },
  { id: 'money-coming', name: 'মানি কামিং', provider: 'JILI', img: '/games/money-coming.jpg', cats: ['popular', 'new', 'slot'] },
  { id: 'super-ace', name: 'সুপার এইস', provider: 'JILI', img: '/games/super-ace.jpg', cats: ['new', 'slot'] },
  { id: 'mega-moolah', name: 'মেগা মুলাহ', provider: 'MG', img: '/games/mega-moolah.jpg', cats: ['jackpot', 'slot'] },
  { id: 'aviator', name: 'এভিয়েটর', provider: 'SPRIBE', img: '/games/aviator.jpg', cats: ['popular', 'new', 'crash'] },
  { id: 'roulette', name: 'ইউরোপিয়ান রুলেট', provider: 'EVO', img: '/games/roulette.jpg', cats: ['live'] },
  { id: 'dragon-tiger', name: 'ড্রাগন টাইগার', provider: 'EVO', img: '/games/dragon-tiger.jpg', cats: ['popular', 'live'] },
  { id: 'starlight', name: 'স্টারলাইট প্রিন্সেস', provider: 'PP', img: '/games/starlight.jpg', cats: ['new', 'jackpot', 'slot'] },
];

export const CATEGORIES = [
  { id: 'popular', label: 'জনপ্রিয়' },
  { id: 'new', label: 'নতুন' },
  { id: 'jackpot', label: 'জ্যাকপট' },
  { id: 'slot', label: 'স্লট' },
  { id: 'live', label: 'লাইভ' },
  { id: 'crash', label: 'ক্র্যাশ' },
  { id: 'fav', label: 'আমার প্রিয়' },
];

// Header top quick actions (like takabet / tbajee).
export const QUICK_ACTIONS = [
  { id: 'deposit', label: 'ডিপোজিট', href: '/wallet' },
  { id: 'withdraw', label: 'উত্তোলন', href: '/wallet' },
  { id: 'offer', label: 'অফার', href: '/promotions' },
  { id: 'reward', label: 'পুরস্কার কেন্দ্র', href: '/promotions' },
  { id: 'rebate', label: 'রিবেট', href: '/promotions' },
];

export const HEADER_NAV = [
  { id: 'home', label: 'হোম', cat: 'popular' },
  { id: 'fav', label: 'আমার প্রিয়', cat: 'fav' },
  { id: 'slot', label: 'স্লট', cat: 'slot' },
  { id: 'live', label: 'লাইভ', cat: 'live' },
  { id: 'poker', label: 'পোকার', cat: null },
  { id: 'sports', label: 'স্পোর্টস', cat: null },
  { id: 'crash', label: 'ক্র্যাশ গেমস', cat: 'crash' },
  { id: 'hot', label: 'গরম খেলা', cat: 'popular' },
];

export const DEPOSIT_METHODS = [
  { id: 'bkash', label: 'bKash', note: 'লোকাল · ১০ মিনিট', icon: 'wallet' },
  { id: 'nagad', label: 'Nagad', note: 'লোকাল · ১০ মিনিট', icon: 'wallet' },
  { id: 'rocket', label: 'Rocket', note: 'লোকাল · ১০ মিনিট', icon: 'wallet' },
  { id: 'upay', label: 'Upay', note: 'লোকাল · ১০ মিনিট', icon: 'wallet' },
  { id: 'usdt', label: 'USDT (TRC20)', note: 'ক্রিপ্টো · ১০ মিনিট', icon: 'coin' },
  { id: 'bank', label: 'ব্যাংক ট্রান্সফার', note: 'লোকাল · ১০ মিনিট', icon: 'bank' },
];

export const PRESET_AMOUNTS = [200, 500, 1000, 2000, 5000];

// Scrolling announcement lines (Bengali, no emoji).
export const ANNOUNCEMENTS = [
  'নতুন সদস্যদের জন্য প্রথম ডিপোজিট বোনাস ১২৮%',
  'ভিআইপি দের সাপ্তাহিক বেতন ৳১,২৯,৯৯৯ পর্যন্ত, আজীবন মেয়াদ',
  '৪ ধরনের চমত্কার রেফারেল কমিশন',
  'বেট কমিশন ০.৭৯% এবং ডিপোজিট কমিশন ০.৮৮%',
  'প্রতি আমন্ত্রণে রেফারেল বোনাস ৳৩০৯',
  'স্লটে বেট করুন এবং তাৎক্ষণিক ৩% পর্যন্ত ক্যাশব্যাক উপভোগ করুন',
  'প্রথম ডিপোজিট ১২৯% বোনাস — পুরস্কার তিনগুণ করুন',
];

export const OFFERS = [
  {
    id: 'welcome',
    img: '/banners/hero1.jpg',
    title: 'প্রথম ডিপোজিট বোনাস ১২৮%',
    body: 'নতুন সদস্যদের জন্য প্রথম ডিপোজিটে ১২৮% পর্যন্ত বোনাস। ডিপোজিট সম্পন্ন হলেই বোনাস যোগ হবে।',
    tag: 'নতুন সদস্য',
  },
  {
    id: 'second',
    img: '/banners/hero2.jpg',
    title: 'দ্বিতীয় ডিপোজিট ৬৯% বোনাস',
    body: 'দ্বিতীয় ডিপোজিটে ৬৯% এবং তৃতীয় ডিপোজিটে ৩৯% বোনাস দিয়ে পুরস্কার দ্বিগুণ করুন।',
    tag: 'ধারাবাহিক',
  },
  {
    id: 'cashback',
    img: '/banners/promo.jpg',
    title: 'স্লটে ৩% তাৎক্ষণিক ক্যাশব্যাক',
    body: 'স্পিন করুন এবং জিতুন — প্রতিটি স্লট বেটে সর্বোচ্চ ৩% পর্যন্ত তাৎক্ষণিক ক্যাশব্যাক।',
    tag: 'স্লট',
  },
];

export const FAKE_WINNERS = [
  'রাকিব জিতেছেন ৳১২,৪০০ — ফরচুন টাইগার',
  'সাব্বির জ্যাকপট ৳৮৫,০০০ — মেগা মুলাহ',
  'নুসরাত জিতেছেন ৳৬,৭৫০ — সুইট বনাঞ্জা',
  'তানভীর জিতেছেন ৳২৩,১০০ — গেটস অফ ওলিম্পাস',
  'মেহেদী জিতেছেন ৳৯,৪০০ — স্টারলাইট প্রিন্সেস',
  'ফারহান জিতেছেন ৳৫১,২০০ — এভিয়েটর',
  'আয়েশা জিতেছেন ৳৪,৩০০ — মানি কামিং',
  'শাকিব জিতেছেন ৳৩৭,৮০০ — সুপার এইস',
];
