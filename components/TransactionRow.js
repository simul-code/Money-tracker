'use client';

import Countdown from './Countdown';

const isDone = (tx) => tx.status !== 'pending';

export default function TransactionRow({ tx }) {
  const deposit = tx.type === 'deposit';
  const done = isDone(tx);

  const statusBadge = done ? (
    <span className="rounded-full bg-neon/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-neon">
      {deposit ? 'Completed' : 'Successful'}
    </span>
  ) : (
    <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-gold">
      Pending
    </span>
  );

  return (
    <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${
          deposit ? 'bg-neon/15 text-neon' : 'bg-danger/15 text-danger'
        }`}
      >
        {deposit ? '↓' : '↑'}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-bold capitalize text-white">
            {deposit ? 'Deposit' : 'Withdrawal'}
          </span>
          {statusBadge}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-white/45">
          {tx.id} · {deposit ? tx.method : `To ${tx.method}`} · {new Date(tx.createdAt).toLocaleString()}
        </div>
      </div>

      <div className="text-right">
        <div className={`font-mono text-sm font-black ${deposit ? 'text-neon' : 'text-danger'}`}>
          {deposit ? '+' : '−'}${tx.amount.toFixed(2)}
        </div>
        <div className="mt-1">
          {done ? (
            <span className="text-[10px] font-bold text-neon">✓ Settled</span>
          ) : (
            <Countdown completesAt={tx.completesAt} doneLabel={deposit ? 'Credited' : 'Sent'} />
          )}
        </div>
      </div>
    </li>
  );
}
