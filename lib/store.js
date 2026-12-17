// KING777 global store — auth, wallet & the 10-minute transaction simulation.
// Persisted to localStorage; countdowns are timestamp-based (completesAt) so a
// page refresh continues the timer accurately.
'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const TX_DURATION_MIN = 10;
export const TX_DURATION_MS = TX_DURATION_MIN * 60 * 1000;

const round2 = (n) => Math.round(n * 100) / 100;
const genId =
  () => 'TX-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();

export const useStore = create(
  persist(
    (set, get) => ({
      users: {},
      session: null,
      transactions: [],
      favorites: [],

      /* ---------------------------- auth ---------------------------- */
      register: ({ username, password, phone, referral }) => {
        const u = String(username || '').trim().toLowerCase();
        if (!u || u.length < 3) return { ok: false, error: 'ইউজারনেম কমপক্ষে ৩ অক্ষরের হতে হবে।' };
        if (!password || String(password).length < 4)
          return { ok: false, error: 'পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।' };
        const p = String(phone || '').trim();
        if (!p) return { ok: false, error: 'মোবাইল নম্বর দিন।' };
        if (get().users[u]) return { ok: false, error: 'এই ইউজারনেমটি ইতিমধ্যে নেওয়া হয়েছে।' };
        if (Object.values(get().users).some((x) => x.phone === p))
          return { ok: false, error: 'এই মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা হয়েছে।' };
        set((s) => ({
          users: {
            ...s.users,
            [u]: {
              username: u,
              password: String(password),
              phone: p,
              referral: String(referral || '').trim(),
              balance: 0,
              createdAt: Date.now(),
            },
          },
          session: u,
        }));
        return { ok: true };
      },

      // Login with username OR phone number (like production BD sites).
      login: (identity, password) => {
        const id = String(identity || '').trim().toLowerCase();
        const users = get().users;
        const key = users[id]
          ? id
          : Object.keys(users).find((k) => users[k].phone === String(identity || '').trim());
        const user = key ? users[key] : null;
        if (!user || user.password !== String(password))
          return { ok: false, error: 'ইউজারনেম/ফোন অথবা পাসওয়ার্ড ভুল হয়েছে।' };
        set({ session: key });
        return { ok: true };
      },

      logout: () => set({ session: null }),

      /* ------------------------- favorites --------------------------- */
      toggleFav: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id],
        })),

      /* ------------------------- transactions ------------------------ */
      // DEPOSIT: nothing credited yet — starts a 10-minute pending timer.
      requestDeposit: (amount, method) => {
        const s = get();
        if (!s.session) return { ok: false, error: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
        const value = round2(Number(amount));
        if (!value || value <= 0) return { ok: false, error: 'সঠিক পরিমাণ লিখুন।' };
        if (value < 100) return { ok: false, error: 'সর্বনিম্ন ডিপোজিট ৳১০০।' };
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

      // WITHDRAW: balance deducted immediately, then a 10-minute pending timer.
      requestWithdraw: (amount, destination) => {
        const s = get();
        if (!s.session) return { ok: false, error: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
        const user = s.users[s.session];
        if (!user) return { ok: false, error: 'অনুগ্রহ করে প্রথমে লগইন করুন।' };
        const value = round2(Number(amount));
        if (!value || value <= 0) return { ok: false, error: 'সঠিক পরিমাণ লিখুন।' };
        if (value < 100) return { ok: false, error: 'সর্বনিম্ন উত্তোলন ৳১০০।' };
        if (value > user.balance) return { ok: false, error: 'পর্যাপ্ত ব্যালান্স নেই।' };
        if (!String(destination || '').trim()) return { ok: false, error: 'ডেস্টিনেশন (ওয়ালেট/ফোন) দিন।' };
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

      // Called every second: flips due pending transactions and credits deposits.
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
      name: 'king777-casino-v1',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

export const selectBalance = (s) => (s.session && s.users[s.session] ? s.users[s.session].balance : 0);
export const selectUser = (s) => (s.session ? s.users[s.session] || null : null);
export const selectMyTx = (s) => (s.session ? s.transactions.filter((t) => t.user === s.session) : []);
