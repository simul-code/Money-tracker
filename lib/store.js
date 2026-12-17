// Global wallet / auth / transaction store — persisted to localStorage.
// The 10-minute simulation logic lives here: timestamps (completesAt), not
// decrementing counters, so a page refresh continues the countdown accurately.
'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const TX_DURATION_MIN = 10;
export const TX_DURATION_MS = TX_DURATION_MIN * 60 * 1000;

const round2 = (n) => Math.round(n * 100) / 100;
const genId = () =>
  'TX-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();

export const useStore = create(
  persist(
    (set, get) => ({
      users: {},
      session: null,
      transactions: [],

      /* ---------------------------- auth ---------------------------- */
      register: ({ username, password, phone, referral }) => {
        const u = String(username || '').trim().toLowerCase();
        if (!u || u.length < 3) return { ok: false, error: 'Username must be at least 3 characters.' };
        if (!password || String(password).length < 4)
          return { ok: false, error: 'Password must be at least 4 characters.' };
        if (get().users[u]) return { ok: false, error: 'This username is already taken.' };
        const now = Date.now();
        set((s) => ({
          users: {
            ...s.users,
            [u]: {
              username: u,
              password: String(password),
              phone: String(phone || '').trim(),
              referral: String(referral || '').trim(),
              balance: 0,
              createdAt: now,
            },
          },
          session: u,
        }));
        return { ok: true };
      },

      login: (username, password) => {
        const u = String(username || '').trim().toLowerCase();
        const user = get().users[u];
        if (!user || user.password !== String(password))
          return { ok: false, error: 'Invalid username or password.' };
        set({ session: u });
        return { ok: true };
      },

      logout: () => set({ session: null }),

      /* ------------------------- transactions ------------------------ */
      // DEPOSIT: nothing is credited yet — starts a 10-minute pending timer.
      requestDeposit: (amount, method) => {
        const s = get();
        if (!s.session) return { ok: false, error: 'Please login first.' };
        const value = round2(Number(amount));
        if (!value || value <= 0) return { ok: false, error: 'Enter a valid amount.' };
        if (value < 1) return { ok: false, error: 'Minimum deposit is $1.' };
        const now = Date.now();
        const tx = {
          id: genId(),
          user: s.session,
          type: 'deposit',
          amount: value,
          method,
          status: 'pending',
          createdAt: now,
          completesAt: now + TX_DURATION_MS,
        };
        set((st) => ({ transactions: [tx, ...st.transactions] }));
        return { ok: true, tx };
      },

      // WITHDRAW: balance is deducted immediately, then a 10-minute pending timer.
      requestWithdraw: (amount, destination) => {
        const s = get();
        if (!s.session) return { ok: false, error: 'Please login first.' };
        const user = s.users[s.session];
        if (!user) return { ok: false, error: 'Please login first.' };
        const value = round2(Number(amount));
        if (!value || value <= 0) return { ok: false, error: 'Enter a valid amount.' };
        if (value < 10) return { ok: false, error: 'Minimum withdrawal is $10.' };
        if (value > user.balance) return { ok: false, error: 'Insufficient balance.' };
        if (!String(destination || '').trim()) return { ok: false, error: 'Enter a destination (wallet / phone).' };
        const now = Date.now();
        const tx = {
          id: genId(),
          user: s.session,
          type: 'withdraw',
          amount: value,
          method: String(destination).trim(),
          status: 'pending',
          createdAt: now,
          completesAt: now + TX_DURATION_MS,
        };
        set((st) => ({
          users: {
            ...st.users,
            [s.session]: { ...user, balance: round2(user.balance - value) },
          },
          transactions: [tx, ...st.transactions],
        }));
        return { ok: true, tx };
      },

      // Called every second: flips due pending transactions to their final
      // status and credits deposit amounts automatically.
      processDue: () => {
        const s = get();
        const now = Date.now();
        if (!s.transactions.some((t) => t.status === 'pending' && now >= t.completesAt)) return [];
        const users = { ...s.users };
        const finished = [];
        const transactions = s.transactions.map((tx) => {
          if (tx.status !== 'pending' || now < tx.completesAt) return tx;
          if (tx.type === 'deposit') {
            const u = users[tx.user];
            if (u) users[tx.user] = { ...u, balance: round2(u.balance + tx.amount) };
            const done = { ...tx, status: 'completed' };
            finished.push(done);
            return done;
          }
          const done = { ...tx, status: 'success' };
          finished.push(done);
          return done;
        });
        set({ users, transactions });
        return finished;
      },

      /* ---------------------- in-game wallet moves --------------------- */
      applyBet: (amount) => {
        const s = get();
        if (!s.session) return false;
        const user = s.users[s.session];
        const value = round2(Number(amount));
        if (!user || value <= 0 || user.balance < value) return false;
        set((st) => ({
          users: { ...st.users, [s.session]: { ...user, balance: round2(user.balance - value) } },
        }));
        return true;
      },

      applyWin: (amount) => {
        const s = get();
        if (!s.session) return false;
        const user = s.users[s.session];
        const value = round2(Number(amount));
        if (!user || value <= 0) return false;
        set((st) => ({
          users: { ...st.users, [s.session]: { ...user, balance: round2(user.balance + value) } },
        }));
        return true;
      },
    }),
    {
      name: 'takabondhu-casino-v1',
      storage: createJSONStorage(() => localStorage),
      // Defer hydration to the client so SSR markup matches the first render.
      skipHydration: true,
    }
  )
);

export const selectBalance = (s) => (s.session && s.users[s.session] ? s.users[s.session].balance : 0);
export const selectUser = (s) => (s.session ? s.users[s.session] || null : null);
export const selectMyTx = (s) => (s.session ? s.transactions.filter((t) => t.user === s.session) : []);
