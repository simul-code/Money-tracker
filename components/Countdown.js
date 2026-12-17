'use client';

import { formatMs, useCountdown } from '@/lib/hooks';

// Live mm:ss countdown badge for a pending transaction.
export default function Countdown({ completesAt, doneLabel = 'Completed' }) {
  const remaining = useCountdown(completesAt);

  if (remaining <= 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-neon/15 px-2 py-0.5 text-[11px] font-bold text-neon">
        ✓ {doneLabel}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[11px] font-bold text-gold">
      <span className="h-1.5 w-1.5 animate-ping rounded-full bg-gold" />
      {formatMs(remaining)}
    </span>
  );
}
