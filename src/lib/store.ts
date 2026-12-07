import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  SEED_AGREEMENTS,
  SEED_EXPENSES,
  SEED_JOURNAL,
  SEED_SHOP,
  type Agreement,
  type Expense,
  type Journal,
  type Meal,
  type Parent,
  type ShopItem,
  type Tab,
  uid,
} from "@/lib/family";

type State = {
  me: Parent;
  tab: Tab;
  mood: number;
  sleep: string;
  expenses: Expense[];
  meals: Meal[];
  shop: ShopItem[];
  journal: Journal[];
  agreements: Agreement[];
  setMe: (me: Parent) => void;
  setTab: (tab: Tab) => void;
  setMood: (n: number) => void;
  setSleep: (s: string) => void;
  addExpense: (e: Omit<Expense, "id">) => void;
  removeExpense: (id: string) => void;
  addMeal: (m: Omit<Meal, "id">) => void;
  removeMeal: (id: string) => void;
  addShop: (title: string) => void;
  toggleShop: (id: string) => void;
  clearDoneShop: () => void;
  addJournal: (j: Omit<Journal, "id" | "date"> & { date?: string }) => void;
  toggleAgreement: (id: string) => void;
  addAgreement: (text: string) => void;
};

export const useFamily = create<State>()(
  persist(
    (set) => ({
      me: "shakila",
      tab: "home",
      mood: 4,
      sleep: "۹ شب تا ۷ صبح",
      expenses: SEED_EXPENSES,
      meals: [],
      shop: SEED_SHOP,
      journal: SEED_JOURNAL,
      agreements: SEED_AGREEMENTS,
      setMe: (me) => set({ me }),
      setTab: (tab) => set({ tab }),
      setMood: (mood) => set({ mood }),
      setSleep: (sleep) => set({ sleep }),
      addExpense: (e) => set((s) => ({ expenses: [{ ...e, id: uid() }, ...s.expenses] })),
      removeExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),
      addMeal: (m) =>
        set((s) => ({
          meals: [{ ...m, id: uid() }, ...s.meals.filter((x) => !(x.date === m.date && x.slot === m.slot))],
        })),
      removeMeal: (id) => set((s) => ({ meals: s.meals.filter((m) => m.id !== id) })),
      addShop: (title) =>
        set((s) => ({ shop: [...s.shop, { id: uid(), title: title.trim(), done: false }] })),
      toggleShop: (id) =>
        set((s) => ({ shop: s.shop.map((i) => (i.id === id ? { ...i, done: !i.done } : i)) })),
      clearDoneShop: () => set((s) => ({ shop: s.shop.filter((i) => !i.done) })),
      addJournal: (j) =>
        set((s) => ({
          journal: [
            { ...j, id: uid(), date: j.date ?? new Date().toISOString().slice(0, 10) },
            ...s.journal,
          ],
        })),
      toggleAgreement: (id) =>
        set((s) => ({
          agreements: s.agreements.map((a) => (a.id === id ? { ...a, on: !a.on } : a)),
        })),
      addAgreement: (text) =>
        set((s) => ({ agreements: [...s.agreements, { id: uid(), text, on: true }] })),
    }),
    { name: "parvaz-companion", skipHydration: true },
  ),
);
