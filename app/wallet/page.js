'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DEPOSIT_METHODS, PRESET_AMOUNTS } from '@/lib/games';
import { selectBalance, selectMyTx, selectUser, TX_DURATION_MIN, useStore } from '@/lib/store';
import { taka, useMounted } from '@/lib/hooks';
import TransactionRow from '@/components/TransactionRow';
import { IconBank, IconClock, IconCoin, IconDeposit, IconWallet, IconWithdraw } from '@/components/Icons';

const METHOD_ICONS = { wallet: IconWallet, coin: IconCoin, bank: IconBank };

function BalanceCard() {
  const balance = useStore(selectBalance);
  const txs = useStore(selectMyTx);
  const incoming = useMemo(
    () => txs.filter((t) => t.type === 'deposit' && t.status === 'pending').reduce((a, t) => a + t.amount, 0),
    [txs]
  );
  const outgoing = useMemo(
    () => txs.filter((t) => t.type === 'withdraw' && t.status === 'pending').reduce((a, t) => a + t.amount, 0),
    [txs]
  );

  return (
    <div className="glass-gold relative overflow-hidden rounded-xl p-5">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-widest text-gold/70">মোট ব্যালান্স</p>
        <p className="mt-1 font-display text-4xl font-black text-white sm:text-5xl">
          ৳{Number(balance || 0).toFixed(2)}
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded bg-neon/10 px-2.5 py-1 text-neon">আসছে: ৳{incoming.toFixed(2)}</span>
          <span className="rounded bg-crimson/10 px-2.5 py-1 text-crimson-light">প্রসেসিং: ৳{outgoing.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function DepositPanel() {
  const requestDeposit = useStore((s) => s.requestDeposit);
  const [method, setMethod] = useState(DEPOSIT_METHODS[0].id);
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState('');

  const submit = () => {
    const value = custom ? Number(custom) : amount;
    const res = requestDeposit(value, method);
    if (!res.ok) return toast.error(res.error);
    toast(`৳${res.tx.amount.toFixed(2)} ডিপোজিট অপেক্ষমাণ — ${TX_DURATION_MIN} মিনিটে ব্যালান্সে যোগ হবে।`, {
      duration: 5000,
    });
    setCustom('');
  };

  return (
    <div className="animate-slideUp">
      <p className="mb-3 flex items-start gap-2 text-xs font-semibold leading-relaxed text-white/55">
        <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        গেটওয়ে নির্বাচন করুন। অর্থ ঠিক <span className="text-gold">{TX_DURATION_MIN} মিনিট</span> পর
        স্বয়ংক্রিয়ভাবে ব্যালান্সে ক্রেডিট হবে — যেমন প্রোডাকশন সাইটে হয়।
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {DEPOSIT_METHODS.map((m) => {
          const Icon = METHOD_ICONS[m.icon] || IconWallet;
          return (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={`flex items-center gap-2.5 rounded-lg border px-3 py-3 text-left transition ${
                method === m.id ? 'border-gold bg-gold/15 shadow-gold' : 'border-white/10 bg-black/30 hover:border-gold/40'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  method === m.id ? 'bg-gold/20 text-gold' : 'bg-white/5 text-white/60'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-white">{m.label}</span>
                <span className="block text-[10px] text-white/45">{m.note}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wider text-white/50">পরিমাণ (BDT)</p>
      <div className="flex flex-wrap gap-2">
        {PRESET_AMOUNTS.map((a) => (
          <button
            key={a}
            onClick={() => {
              setAmount(a);
              setCustom('');
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
              !custom && amount === a
                ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold'
                : 'border border-white/15 bg-white/5 text-white/75 hover:border-gold/50'
            }`}
          >
            ৳{a.toLocaleString('bn-BD')}
          </button>
        ))}
        <input
          className="input-dark !w-28 !py-2 text-sm"
          type="number"
          min="100"
          placeholder="নিজের"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
        />
      </div>

      <button onClick={submit} className="btn-gold mt-5 w-full">
        <IconDeposit className="h-4 w-4" />
        ৳{custom ? Number(custom || 0).toFixed(2) : amount.toFixed(2)} ডিপোজিট করুন
      </button>
      <p className="mt-2 text-center text-[11px] text-white/40">
        অবস্থা “অপেক্ষমাণ” → {TX_DURATION_MIN}:০০ কাউন্টডাউন → ব্যালান্স অটো-ক্রেডিট
      </p>
    </div>
  );
}

function WithdrawPanel() {
  const requestWithdraw = useStore((s) => s.requestWithdraw);
  const balance = useStore(selectBalance);
  const [amount, setAmount] = useState('');
  const [dest, setDest] = useState('');

  const submit = () => {
    const res = requestWithdraw(Number(amount), dest);
    if (!res.ok) return toast.error(res.error);
    toast(`৳${res.tx.amount.toFixed(2)} উত্তোলন অনুরোধ — ${TX_DURATION_MIN} মিনিট প্রসেসিং।`, { duration: 5000 });
    setAmount('');
    setDest('');
  };

  return (
    <div className="animate-slideUp">
      <p className="mb-3 flex items-start gap-2 text-xs font-semibold leading-relaxed text-white/55">
        <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-crimson-light" />
        অনুরোধের সাথে সাথেই ব্যালান্স থেকে <span className="text-crimson-light">কেটে নেওয়া হয়</span>, তারপর{' '}
        <span className="text-gold">{TX_DURATION_MIN} মিনিট</span> প্রসেসিং উইন্ডো চলে।
      </p>

      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">পরিমাণ (BDT)</label>
      <div className="mb-2 flex gap-2">
        <input
          className="input-dark"
          type="number"
          min="100"
          placeholder={`সর্বনিম্ন ৳১০০ · পাওয়া ৳${(balance || 0).toFixed(2)}`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          onClick={() => setAmount(String(Math.floor(balance || 0)))}
          className="btn-ghost shrink-0 !px-3 !py-2 text-xs"
        >
          সর্বোচ্চ
        </button>
      </div>

      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">
        ডেস্টিনেশন (USDT ওয়ালেট / মোবাইল)
      </label>
      <input
        className="input-dark mb-5"
        placeholder="TXYZ...abc123 অথবা ০১XXXXXXXXX"
        value={dest}
        onChange={(e) => setDest(e.target.value)}
      />

      <button onClick={submit} className="btn-gold mt-1 w-full">
        <IconWithdraw className="h-4 w-4" />
        ৳{Number(amount || 0).toFixed(2)} উত্তোলন করুন
      </button>
      <p className="mt-2 text-center text-[11px] text-white/40">
        এখনই কাটা হবে → “অপেক্ষমাণ” {TX_DURATION_MIN}:০০ → অবস্থা “সফল”
      </p>
    </div>
  );
}

function HistoryPanel() {
  const txs = useStore(selectMyTx);
  const mounted = useMounted();
  if (!mounted) return null;

  if (!txs.length) {
    return (
      <div className="rounded-lg border border-dashed border-white/15 bg-black/20 p-8 text-center text-sm text-white/45">
        এখনো কোনো লেনদেন নেই। প্রথম ডিপোজিট করে ১০ মিনিটের ফ্লো শুরু করুন।
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {txs.map((tx) => (
        <TransactionRow key={tx.id} tx={tx} />
      ))}
    </ul>
  );
}

export default function WalletPage() {
  const mounted = useMounted();
  const router = useRouter();
  const user = useStore(selectUser);
  const [tab, setTab] = useState('deposit');

  useEffect(() => {
    if (mounted && !user) router.replace('/login');
  }, [mounted, user, router]);

  if (!mounted || !user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="skeleton h-40 rounded-xl" />
        <div className="skeleton mt-4 h-64 rounded-xl" />
      </div>
    );
  }

  const tabs = [
    ['deposit', 'ডিপোজিট'],
    ['withdraw', 'উত্তোলন'],
    ['history', 'লেনদেন'],
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="flex items-center gap-2 font-display text-2xl font-black uppercase tracking-wide">
          <IconWallet className="h-6 w-6 text-gold" />
          মানি <span className="text-gold-gradient">ওয়ালেট</span>
        </h1>
        <span className="chip">{user.username}</span>
      </div>

      <BalanceCard />

      <div className="mt-5 flex gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 rounded-lg px-2 py-2.5 text-xs font-black transition sm:text-sm ${
              tab === id ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold' : 'text-white/60 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="glass mt-4 rounded-xl p-4 sm:p-5">
        {tab === 'deposit' && <DepositPanel />}
        {tab === 'withdraw' && <WithdrawPanel />}
        {tab === 'history' && <HistoryPanel />}
      </div>

      <p className="mt-4 text-center text-[11px] text-white/40">
        নিরাপত্তা: প্রতিটি লেনদেন ঠিক {TX_DURATION_MIN} মিনিটে নিষ্পত্তি হয় (ডেমো সিমুলেশন)।
      </p>

      <div className="mt-5 text-center">
        <Link href="/" className="text-sm font-bold text-gold hover:underline">
          ← গেম লবিতে ফিরুন
        </Link>
      </div>
    </div>
  );
}
