'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DEPOSIT_METHODS, PRESET_AMOUNTS } from '@/lib/games';
import { selectBalance, selectMyTx, selectUser, TX_DURATION_MIN, useStore } from '@/lib/store';
import { useMounted } from '@/lib/hooks';
import TransactionRow from '@/components/TransactionRow';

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
    <div className="glass-gold relative overflow-hidden rounded-2xl p-5">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-widest text-gold/70">Available Balance</p>
        <p className="mt-1 font-display text-4xl font-black text-white sm:text-5xl">
          ${Number(balance || 0).toFixed(2)}
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-lg bg-neon/10 px-2.5 py-1 text-neon">Incoming: ${incoming.toFixed(2)}</span>
          <span className="rounded-lg bg-danger/10 px-2.5 py-1 text-danger">Processing out: ${outgoing.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function DepositPanel() {
  const requestDeposit = useStore((s) => s.requestDeposit);
  const [method, setMethod] = useState(DEPOSIT_METHODS[0].id);
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState('');

  const submit = () => {
    const value = custom ? Number(custom) : amount;
    const res = requestDeposit(value, method);
    if (!res.ok) return toast.error(res.error);
    toast(`Deposit of $${res.tx.amount.toFixed(2)} pending — auto-credit in ${TX_DURATION_MIN} minutes.`, {
      icon: '⏳',
      duration: 5000,
    });
    setCustom('');
  };

  return (
    <div className="animate-slideUp">
      <p className="mb-3 text-xs font-semibold text-white/55">
        Choose a gateway. Funds are credited <span className="text-gold">automatically after {TX_DURATION_MIN} minutes</span> —
        just like a production security check.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {DEPOSIT_METHODS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`rounded-xl border px-3 py-3 text-left transition ${
              method === m.id
                ? 'border-gold bg-gold/15 shadow-gold'
                : 'border-white/10 bg-black/30 hover:border-gold/40'
            }`}
          >
            <div className="text-lg">{m.icon}</div>
            <div className="mt-1 text-sm font-bold text-white">{m.label}</div>
            <div className="text-[10px] text-white/45">{m.note}</div>
          </button>
        ))}
      </div>

      <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wider text-white/50">Amount (USD)</p>
      <div className="flex flex-wrap gap-2">
        {PRESET_AMOUNTS.map((a) => (
          <button
            key={a}
            onClick={() => {
              setAmount(a);
              setCustom('');
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
              !custom && amount === a ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold' : 'border border-white/15 bg-white/5 text-white/75 hover:border-gold/50'
            }`}
          >
            ${a}
          </button>
        ))}
        <input
          className="input-dark !w-28 !py-2 text-sm"
          type="number"
          min="1"
          placeholder="Custom"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
        />
      </div>

      <button onClick={submit} className="btn-gold mt-5 w-full">
        Deposit ${custom ? Number(custom || 0).toFixed(2) : amount.toFixed(2)} →
      </button>
      <p className="mt-2 text-center text-[11px] text-white/40">
        ⏳ Status becomes “Pending” → {TX_DURATION_MIN}:00 countdown → balance credited automatically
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
    toast(`Withdrawal requested — $${res.tx.amount.toFixed(2)} processing for ${TX_DURATION_MIN} minutes.`, {
      icon: '⏳',
      duration: 5000,
    });
    setAmount('');
    setDest('');
  };

  return (
    <div className="animate-slideUp">
      <p className="mb-3 text-xs font-semibold text-white/55">
        Balance is <span className="text-danger">deducted instantly</span>, then the request settles after a{' '}
        <span className="text-gold">{TX_DURATION_MIN}-minute</span> processing window.
      </p>

      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">Amount (USD)</label>
      <div className="mb-2 flex gap-2">
        <input
          className="input-dark"
          type="number"
          min="10"
          placeholder={`Min $10 · Available $${(balance || 0).toFixed(2)}`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          onClick={() => setAmount(String(Math.floor(balance || 0)))}
          className="btn-ghost shrink-0 !px-3 !py-2 text-xs"
        >
          MAX
        </button>
      </div>

      <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-white/50">
        Destination (USDT wallet / phone)
      </label>
      <input
        className="input-dark mb-5"
        placeholder="TXYZ...abc123 or +8801XXXXXXXXX"
        value={dest}
        onChange={(e) => setDest(e.target.value)}
      />

      <button onClick={submit} className="btn-gold mt-1 w-full">
        Withdraw ${Number(amount || 0).toFixed(2)} →
      </button>
      <p className="mt-2 text-center text-[11px] text-white/40">
        ⏳ Deducted now → “Pending” {TX_DURATION_MIN}:00 → status “Successful”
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
      <div className="rounded-xl border border-dashed border-white/15 bg-black/20 p-8 text-center text-sm text-white/45">
        No transactions yet. Make your first deposit to start the 10-minute flow.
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
        <div className="skeleton h-40 rounded-2xl" />
        <div className="skeleton mt-4 h-64 rounded-2xl" />
      </div>
    );
  }

  const tabs = [
    ['deposit', '💰 Deposit'],
    ['withdraw', '💸 Withdraw'],
    ['history', '🧾 History'],
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-2xl font-black">
          My <span className="text-gold-gradient">Wallet</span>
        </h1>
        <span className="chip">Hi, {user.username}</span>
      </div>

      <BalanceCard />

      <div className="mt-5 flex gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 rounded-lg px-2 py-2.5 text-xs font-bold transition sm:text-sm ${
              tab === id ? 'bg-gradient-to-b from-gold-light to-gold text-black shadow-gold' : 'text-white/60 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="glass mt-4 rounded-2xl p-4 sm:p-5">
        {tab === 'deposit' && <DepositPanel />}
        {tab === 'withdraw' && <WithdrawPanel />}
        {tab === 'history' && <HistoryPanel />}
      </div>

      <p className="mt-4 text-center text-[11px] text-white/40">
        🔒 Simulated production security: every transaction settles in exactly {TX_DURATION_MIN} minutes.
      </p>

      <div className="mt-5 text-center">
        <Link href="/" className="text-sm font-bold text-gold hover:underline">
          ← Back to Game Lobby
        </Link>
      </div>
    </div>
  );
}
