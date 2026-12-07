export type Parent = "mahmoud" | "shakila";
export type Tab = "home" | "meals" | "money" | "child" | "grow";
export type Slot = "breakfast" | "lunch" | "dinner";

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  paidBy: Parent;
  date: string;
};

export type Meal = {
  id: string;
  date: string;
  slot: Slot;
  title: string;
  cook: Parent | "either";
  note: string;
};

export type ShopItem = {
  id: string;
  title: string;
  done: boolean;
};

export type Journal = {
  id: string;
  author: Parent;
  kind: "win" | "parvaz" | "feedback";
  text: string;
  date: string;
};

export type Agreement = {
  id: string;
  text: string;
  on: boolean;
};

export const PARENTS: Record<Parent, { name: string; role: string }> = {
  mahmoud: { name: "محمود", role: "پدر" },
  shakila: { name: "شکیلا", role: "مادر" },
};

export const CATEGORIES = ["غذا", "لباس", "آموزش", "درمان", "تفریح", "خانه"] as const;

export const SLOTS: { id: Slot; label: string }[] = [
  { id: "breakfast", label: "صبحانه" },
  { id: "lunch", label: "ناهار" },
  { id: "dinner", label: "شام" },
];

export const RECIPES: { name: string; time: string; kid: string; why: string }[] = [
  {
    name: "عدسی نرم با نان",
    time: "۳۵ دقیقه",
    kid: "نرم و بدون ادویه تند؛ کنارش خیار",
    why: "سبک، پروتئین، مناسب شب‌های شلوغ",
  },
  {
    name: "کوکو سبزی",
    time: "۴۰ دقیقه",
    kid: "تکه‌های کوچک، بدون مغز گردو اگر حساس است",
    why: "سبزی پنهان در غذایی که بچه‌ها معمولاً می‌پذیرند",
  },
  {
    name: "ماکارونی ساده",
    time: "۳۰ دقیقه",
    kid: "سس کم‌نمک، هویج رنده‌شده داخل سس",
    why: "غذای امن پرواز برای روزهای خسته",
  },
  {
    name: "جوجه زعفرانی و برنج",
    time: "۵۵ دقیقه",
    kid: "ران بدون پوست، برنج کم‌روغن",
    why: "غذای جمعی که هر دو خانه می‌توانند تکرار کنند",
  },
  {
    name: "سوپ جو و مرغ",
    time: "۴۵ دقیقه",
    kid: "جو نرم‌پز، بدون فلفل",
    why: "وقتی هوا سرد است یا اشتها کم است",
  },
  {
    name: "کتلت و سالاد شیرازی",
    time: "۴۰ دقیقه",
    kid: "کتلت نازک، سالاد بدون پیاز درشت",
    why: "قابل تقسیم برای ظرف مدرسه فردا",
  },
  {
    name: "املت گوجه",
    time: "۱۵ دقیقه",
    kid: "نیمرو یا املت کم‌روغن با نان",
    why: "وقتی وقت نیست و باز هم سفره گرم می‌خواهید",
  },
  {
    name: "لوبیاچیتی و برنج",
    time: "۵۰ دقیقه",
    kid: "لوبیا کاملاً پخته و نرم",
    why: "مغذی و اقتصادی برای بودجه مشترک",
  },
];

export const WEEKDAYS = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];

export function iso(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function toman(n: number) {
  return `${Math.round(n).toLocaleString("fa-IR")} تومان`;
}

export function uid() {
  return crypto.randomUUID();
}

export const SEED_EXPENSES: Expense[] = [
  { id: "e1", title: "شهریه مهد آذر", amount: 4500000, category: "آموزش", paidBy: "shakila", date: "2026-12-01" },
  { id: "e2", title: "کفش زمستانی پرواز", amount: 1890000, category: "لباس", paidBy: "mahmoud", date: "2026-12-03" },
  { id: "e3", title: "میوه و لبنیات هفته", amount: 620000, category: "غذا", paidBy: "shakila", date: "2026-12-04" },
  { id: "e4", title: "ویزیت اطفال", amount: 450000, category: "درمان", paidBy: "mahmoud", date: "2026-12-05" },
  { id: "e5", title: "کلاس نقاشی", amount: 800000, category: "تفریح", paidBy: "mahmoud", date: "2026-12-02" },
];

export const SEED_SHOP: ShopItem[] = [
  { id: "s1", title: "شیر و ماست", done: false },
  { id: "s2", title: "تخم‌مرغ", done: true },
  { id: "s3", title: "موز و سیب", done: false },
  { id: "s4", title: "نان سنگک", done: false },
  { id: "s5", title: "مرغ برای دو وعده", done: false },
];

export const SEED_JOURNAL: Journal[] = [
  {
    id: "j1",
    author: "shakila",
    kind: "parvaz",
    text: "امروز در مهد نقاشی پرنده کشید و گفت اسمش پرواز است، مثل خودش.",
    date: "2026-12-05",
  },
  {
    id: "j2",
    author: "mahmoud",
    kind: "win",
    text: "تماس تصویری ۱۰ دقیقه‌ای بدون عجله. پرواز داستان مهد را تا آخر تعریف کرد.",
    date: "2026-12-04",
  },
];

export const SEED_AGREEMENTS: Agreement[] = [
  { id: "a1", text: "جلوی پرواز از یکدیگر بد نمی‌گوییم.", on: true },
  { id: "a2", text: "خرج بالای ۵۰۰ هزار تومان را قبل از خرید هماهنگ می‌کنیم.", on: true },
  { id: "a3", text: "یکشنبه و چهارشنبه، تماس تصویری پدر با پرواز.", on: true },
  { id: "a4", text: "انتقاد فقط با اثر روی پرواز و یک راه‌حل مشخص.", on: false },
];
