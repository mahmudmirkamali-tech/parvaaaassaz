export type Parent = "mahmoud" | "shakila";
export type Tab = "home" | "meals" | "money" | "child" | "talk";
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
  { id: "a1", text: "پرواز را دم در، آرام و بدون بحث بزرگ‌ترها تحویل می‌دهیم.", on: true },
  { id: "a2", text: "جلوی پرواز از زندگی خانهٔ دیگر حرف بد نمی‌زنیم.", on: true },
  { id: "a3", text: "خرج بالای ۵۰۰ هزار تومان را قبل از خرید هماهنگ می‌کنیم.", on: true },
  { id: "a4", text: "رقص و کتاب روزانه، در هر خانه‌ای که پرواز هست، انجام می‌شود.", on: true },
];

export const DANCE = [
  { title: "رقص آینه", minutes: "۱۲ دقیقه", how: "آهنگ شاد بگذار. تو حرکت کن، پرواز تکرار کند. آخر سه حرکت را خودش رهبری کند." },
  { title: "حیوان‌ها", minutes: "۱۰ دقیقه", how: "خرگوش، پرنده، گربه، فیل. هر حیوان هشت شماره. بعد داستان کوتاه بسازید." },
  { title: "رنگ‌ها", minutes: "۱۰ دقیقه", how: "با شنیدن هر رنگ یک جور برقصد: قرمز تند، آبی نرم، زرد بالا، سبز نشسته." },
  { title: "دست و پا", minutes: "۱۲ دقیقه", how: "فقط دست‌ها، بعد فقط پاها، بعد هر دو. بدون حرف اضافه، با خنده." },
  { title: "داستان پرنده", minutes: "۱۵ دقیقه", how: "پرواز از لانه بیرون می‌آید، می‌چرخد، برمی‌گردد. حرکت را با هم بسازید." },
  { title: "آرام بعد از شلوغی", minutes: "۸ دقیقه", how: "آهنگ کند. راه رفتن خیلی آهسته، بعد دراز کشیدن و تکان انگشت‌ها." },
  { title: "جشن جمعه", minutes: "۱۵ دقیقه", how: "یک آهنگ انتخابی پرواز. لباس نمایش لازم نیست. فقط فضا و تمام شدن به‌موقع." },
];

export const READING = [
  { title: "تصویرخوانی", minutes: "۱۵ دقیقه", how: "یک کتاب تصویری. پرواز بگوید در هر صفحه چه می‌بیند، تو فقط سؤال کوتاه بپرس." },
  { title: "تکرار یک جمله", minutes: "۱۰ دقیقه", how: "جملهٔ ساده را تو بگو، او بگوید. سه صفحه کافی است. عجله برای سواد نه." },
  { title: "قصهٔ ناتمام", minutes: "۱۵ دقیقه", how: "نیمهٔ قصه را بخوان. پایان را پرواز بسازد. فردا همان کتاب را ادامه دهید." },
  { title: "کلمه‌های خانه", minutes: "۱۰ دقیقه", how: "روی کاغذ بزرگ: در، پنجره، پرواز. با صدای بلند، بعد نقاشی همان کلمه." },
  { title: "شعر کوتاه", minutes: "۱۰ دقیقه", how: "یک چهارپارهٔ کودکانه، دو بار. بار دوم با دست زدن روی هجاها." },
  { title: "نامه به خانهٔ دیگر", minutes: "۱۲ دقیقه", how: "یک نقاشی و یک جمله برای والدی که امروز نیست. فردا همراه پرواز برود." },
  { title: "کتاب انتخابی او", minutes: "۱۵ دقیقه", how: "حتی اگر همان کتاب همیشگی است. تمام‌کردن مهم‌تر از تنوع است." },
];

export const HER_HOURS = [
  { key: "move", when: "صبح، پیش از شلوغی", title: "ده دقیقه فقط بدن", text: "آهنگی که مال خودت است. در را ببند. لازم نیست زیبا باشد." },
  { key: "page", when: "پیش از خواب", title: "ده صفحه، یا یک صفحه", text: "همان کتابی که وسطش مانده. اگر حوصله نبود، یک پاراگراف هم حساب است." },
  { key: "self", when: "یک جای خالی روز", title: "چیزی که به کسی مربوط نیست", text: "چای نشسته، پیاده‌روی بی‌مقصد، یا جواب ندادن تا وقتی خودت خواستی." },
];

