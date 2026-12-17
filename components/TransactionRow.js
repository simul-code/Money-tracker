'use client';

import Countdown from './Countdown';
import { IconCheck, IconClock, IconDeposit, IconWithdraw } from './Icons';

const isDone = (tx) => tx.status !== 'pending';

export default function TransactionRow({ tx }) {
  const deposit = tx.type === 'deposit';
  const done = isDone(tx);

  const statusBadge = done ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-neon/15 px-2 py-0.5 text-[10px] font-black uppercase text-neon">
      <IconCheck className="h-3 w-3" />
      {deposit ? 'সম্পন্ন' : 'সফল'}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-black uppercase text-gold">
      <IconClock className="h-3 w-3" />
      অপেক্ষমাণ
    </span>
  );

  return (
    <li className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          deposit ? 'bg-neon/15 text-neon' : 'bg-crimson/15 text-crimson-light'
        }`}
      >
        {deposit ? <IconDeposit className="h-5 w-5" /> : <IconWithdraw className="h-5 w-5" />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-bold text-white">{deposit ? 'ডিপোজিট' : 'উত্তোলন'}</span>
          {statusBadge}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-white/45">
          {tx.id} · {deposit ? tx.method : `প্রাপক: ${tx.method}`} · {new Date(tx.createdAt).toLocaleString('bn-BD')}
        </div>
      </div>

      <div className="text-right">
        <div className={`font-mono text-sm font-black ${deposit ? 'text-neon' : 'text-crimson-light'}`}>
          {deposit ? '+' : '−'}৳{tx.amount.toFixed(2)}
        </div>
        <div className="mt-1">
          {done ? (
            <span className="text-[10px] font-bold text-neon">✓ নিষ্পত্তি হয়েছে</span>
          ) : (
            <Countdown completesAt={tx.completesAt} doneLabel={deposit ? 'ক্রেডিট হয়েছে' : 'পাঠানো হয়েছে'} />
          )}
        </div>
      </div>
    </li>
  );
}
