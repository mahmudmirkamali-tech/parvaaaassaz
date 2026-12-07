import { useMemo, useState, type ReactNode } from "react";
import {
  Compass,
  Heart,
  Home,
  Plus,
  Trash2,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { Mark } from "@/components/mark";
import {
  CATEGORIES,
  PARENTS,
  RECIPES,
  SLOTS,
  WEEKDAYS,
  iso,
  toman,
  type Parent,
  type Slot,
} from "@/lib/family";
import { useFamily } from "@/lib/store";

const NAV = [
  { id: "home" as const, label: "خانه", icon: Home },
  { id: "meals" as const, label: "غذا", icon: UtensilsCrossed },
  { id: "money" as const, label: "حساب", icon: Wallet },
  { id: "child" as const, label: "پرواز", icon: Heart },
  { id: "grow" as const, label: "رشد", icon: Compass },
];

const MOODS = ["خسته", "آرام", "بازیگوش", "شاد", "درخشان"];

export function Companion() {
  const tab = useFamily((s) => s.tab);
  const setTab = useFamily((s) => s.setTab);
  const me = useFamily((s) => s.me);
  const setMe = useFamily((s) => s.setMe);

  return (
    <div className="min-h-screen bg-bg text-ink md:grid md:grid-cols-[15.5rem_1fr]">
      <aside className="hidden border-l border-line bg-surface md:flex md:flex-col md:px-4 md:py-6">
        <Brand />
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                tab === item.id ? "bg-sage-soft text-sage" : "text-muted hover:bg-bg"
              }`}
            >
              <item.icon className="size-4" strokeWidth={1.75} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <Who me={me} setMe={setMe} />
        </div>
      </aside>

      <div className="mx-auto w-full max-w-3xl px-4 pt-5 pb-28 md:px-8 md:pt-8 md:pb-12">
        <header className="mb-5 flex items-center justify-between md:hidden">
          <Brand compact />
          <Who me={me} setMe={setMe} />
        </header>
        <div className="rise" key={tab}>
          {tab === "home" && <HomeView />}
          {tab === "meals" && <MealsView />}
          {tab === "money" && <MoneyView />}
          {tab === "child" && <ChildView />}
          {tab === "grow" && <GrowView />}
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 px-2 py-2 backdrop-blur md:hidden">
        <ul className="grid grid-cols-5">
          {NAV.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setTab(item.id)}
                className={`flex w-full flex-col items-center gap-1 rounded-lg py-2 text-xs ${
                  tab === item.id ? "text-sage" : "text-muted"
                }`}
              >
                <item.icon className="size-5" strokeWidth={1.75} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Mark className={compact ? "size-10" : "size-11"} />
      <div>
        <p className="text-base font-semibold leading-tight">همراه پرواز</p>
        {!compact && <p className="text-xs text-muted">دو دوست، یک مأموریت</p>}
      </div>
    </div>
  );
}

function Who({ me, setMe }: { me: Parent; setMe: (p: Parent) => void }) {
  return (
    <div className="grid grid-cols-2 rounded-full bg-bg p-1 text-xs">
      {(["shakila", "mahmoud"] as Parent[]).map((p) => (
        <button
          key={p}
          onClick={() => setMe(p)}
          className={`rounded-full px-3 py-2 font-medium ${
            me === p ? "bg-surface text-ink shadow-sm" : "text-muted"
          }`}
        >
          {PARENTS[p].name}
        </button>
      ))}
    </div>
  );
}

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border border-line bg-surface p-4 ${className}`}>{children}</section>
  );
}

function HomeView() {
  const me = useFamily((s) => s.me);
  const setTab = useFamily((s) => s.setTab);
  const expenses = useFamily((s) => s.expenses);
  const mood = useFamily((s) => s.mood);
  const agreements = useFamily((s) => s.agreements);
  const journal = useFamily((s) => s.journal);
  const today = iso(new Date());
  const meal = useFamily((s) => s.meals.find((m) => m.date === today && m.slot === "dinner"));
  const month = today.slice(0, 7);
  const monthExp = expenses.filter((e) => e.date.startsWith(month));
  const total = monthExp.reduce((a, e) => a + e.amount, 0);
  const on = agreements.filter((a) => a.on).length;
  const other: Parent = me === "mahmoud" ? "shakila" : "mahmoud";

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-muted">
          {WEEKDAYS[new Date().getDay()]} · {new Date().toLocaleDateString("fa-IR")}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          سلام {PARENTS[me].name}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          شما زن و شوهر این صفحه نیستید. دو بزرگسال هستید با یک کار مشترک: بزرگ کردن پرواز، آرام و قابل‌مشاهده.
        </p>
      </div>

      <Card className="bg-sage text-surface">
        <p className="text-xs opacity-80">مأموریت این هفته</p>
        <p className="mt-2 text-lg font-medium leading-snug">
          یک وعده غذای هماهنگ، یک خرج شفاف، یک جمله خوب درباره پرواز.
        </p>
        <p className="mt-3 text-sm opacity-90">
          پیام برای {PARENTS[other].name}: اگر چیزی آزاردهنده است، اثرش روی پرواز را بگو و یک راه‌حل بده — نه یک برچسب.
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => setTab("child")} className="rounded-xl border border-line bg-surface p-4 text-right">
          <p className="text-xs text-muted">حال پرواز</p>
          <p className="mt-2 text-lg font-semibold">{MOODS[mood - 1]}</p>
          <p className="mt-1 text-xs text-sage">{mood} از ۵</p>
        </button>
        <button onClick={() => setTab("money")} className="rounded-xl border border-line bg-surface p-4 text-right">
          <p className="text-xs text-muted">خرج این ماه</p>
          <p className="mt-2 text-lg font-semibold">{toman(total)}</p>
          <p className="mt-1 text-xs text-muted">نصف‌نصف، ثبت‌شده</p>
        </button>
        <button onClick={() => setTab("meals")} className="rounded-xl border border-line bg-surface p-4 text-right">
          <p className="text-xs text-muted">شام امشب</p>
          <p className="mt-2 text-base font-semibold">{meal ? meal.title : "هنوز انتخاب نشده"}</p>
          <p className="mt-1 text-xs text-clay">پیشنهاد آماده است</p>
        </button>
        <button onClick={() => setTab("grow")} className="rounded-xl border border-line bg-surface p-4 text-right">
          <p className="text-xs text-muted">قرارها</p>
          <p className="mt-2 text-lg font-semibold">
            {on.toLocaleString("fa-IR")} از {agreements.length.toLocaleString("fa-IR")}
          </p>
          <p className="mt-1 text-xs text-muted">توافق فعال</p>
        </button>
      </div>

      <Card>
        <h2 className="text-sm font-semibold">آخرین یادداشت</h2>
        {journal[0] ? (
          <p className="mt-2 text-sm leading-relaxed">
            <span className="text-sage">{PARENTS[journal[0].author].name}: </span>
            {journal[0].text}
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted">هنوز چیزی نوشته نشده.</p>
        )}
      </Card>
    </div>
  );
}

function MealsView() {
  const meals = useFamily((s) => s.meals);
  const addMeal = useFamily((s) => s.addMeal);
  const removeMeal = useFamily((s) => s.removeMeal);
  const shop = useFamily((s) => s.shop);
  const addShop = useFamily((s) => s.addShop);
  const toggleShop = useFamily((s) => s.toggleShop);
  const clearDoneShop = useFamily((s) => s.clearDoneShop);
  const [day, setDay] = useState(() => iso(new Date()));
  const [slot, setSlot] = useState<Slot>("dinner");
  const [title, setTitle] = useState("");
  const [cook, setCook] = useState<Parent | "either">("either");
  const [shopText, setShopText] = useState("");

  const days = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const sinceSat = (start.getDay() + 1) % 7;
    start.setDate(start.getDate() - sinceSat);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, []);

  const chosen = meals.find((m) => m.date === day && m.slot === slot);
  const suggestion = RECIPES[new Date(day + "T12:00:00").getDate() % RECIPES.length];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">سفره مشترک</h1>
        <p className="mt-1 text-sm text-muted">چه کسی می‌پزد مهم نیست؛ اینکه پرواز یک غذای آشنا داشته باشد مهم است.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((d) => {
          const key = iso(d);
          const active = key === day;
          return (
            <button
              key={key}
              onClick={() => setDay(key)}
              className={`min-w-16 rounded-lg border px-3 py-2 text-center ${
                active ? "border-sage bg-sage text-surface" : "border-line bg-surface text-ink"
              }`}
            >
              <span className="block text-xs opacity-80">{WEEKDAYS[d.getDay()].slice(0, 3)}</span>
              <span className="text-sm font-semibold">{d.toLocaleDateString("fa-IR", { day: "numeric" })}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {SLOTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSlot(s.id)}
            className={`rounded-lg py-2 text-sm ${slot === s.id ? "bg-ink text-surface" : "bg-surface text-muted border border-line"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <Card className="bg-clay-soft">
        <p className="text-xs font-medium text-clay">پیشنهاد همراه</p>
        <p className="mt-1 text-lg font-semibold">{suggestion.name}</p>
        <p className="mt-1 text-sm text-ink">{suggestion.why}</p>
        <p className="mt-1 text-sm text-muted">برای پرواز: {suggestion.kid}</p>
        <p className="mt-1 text-xs text-muted">{suggestion.time}</p>
        <button
          className="mt-3 rounded-lg bg-clay px-4 py-2 text-sm font-medium text-surface"
          onClick={() =>
            addMeal({ date: day, slot, title: suggestion.name, cook, note: suggestion.kid })
          }
        >
          همین را برای این وعده بگذار
        </button>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold">
          {SLOTS.find((s) => s.id === slot)?.label} این روز
        </h2>
        {chosen ? (
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <p className="font-medium">{chosen.title}</p>
              <p className="text-xs text-muted">
                آشپز: {chosen.cook === "either" ? "هرکس که راحت‌تر است" : PARENTS[chosen.cook].name}
                {chosen.note ? ` · ${chosen.note}` : ""}
              </p>
            </div>
            <button aria-label="حذف" onClick={() => removeMeal(chosen.id)} className="text-muted">
              <Trash2 className="size-4" />
            </button>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted">برای این وعده هنوز چیزی ثبت نشده.</p>
        )}
        <form
          className="mt-4 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            addMeal({ date: day, slot, title: title.trim(), cook, note: "" });
            setTitle("");
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="یا خودتان بنویسید، مثلاً خوراک مرغ"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <div className="flex gap-2">
            <select
              value={cook}
              onChange={(e) => setCook(e.target.value as Parent | "either")}
              className="flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm"
            >
              <option value="either">هرکس راحت‌تر است</option>
              <option value="shakila">شکیلا می‌پزد</option>
              <option value="mahmoud">محمود می‌پزد</option>
            </select>
            <button className="rounded-lg bg-sage px-4 py-3 text-sm font-medium text-surface">ثبت</button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">خرید این هفته</h2>
          <button onClick={clearDoneShop} className="text-xs text-muted">
            پاک کردن انجام‌شده‌ها
          </button>
        </div>
        <ul className="mt-3 flex flex-col gap-1">
          {shop.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => toggleShop(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-right text-sm ${
                  item.done ? "text-muted line-through" : ""
                }`}
              >
                <span
                  className={`size-4 rounded-full border ${item.done ? "border-sage bg-sage" : "border-line"}`}
                />
                {item.title}
              </button>
            </li>
          ))}
        </ul>
        <form
          className="mt-2 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!shopText.trim()) return;
            addShop(shopText);
            setShopText("");
          }}
        >
          <input
            value={shopText}
            onChange={(e) => setShopText(e.target.value)}
            placeholder="مورد جدید"
            className="flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <button className="rounded-lg border border-line px-3" aria-label="افزودن">
            <Plus className="size-4" />
          </button>
        </form>
      </Card>
    </div>
  );
}

function MoneyView() {
  const expenses = useFamily((s) => s.expenses);
  const addExpense = useFamily((s) => s.addExpense);
  const removeExpense = useFamily((s) => s.removeExpense);
  const me = useFamily((s) => s.me);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [paidBy, setPaidBy] = useState<Parent>(me);

  const month = iso(new Date()).slice(0, 7);
  const rows = expenses.filter((e) => e.date.startsWith(month));
  const total = rows.reduce((a, e) => a + e.amount, 0);
  const by = (p: Parent) => rows.filter((e) => e.paidBy === p).reduce((a, e) => a + e.amount, 0);
  const fair = total / 2;
  const mah = by("mahmoud");
  const sha = by("shakila");
  const diff = mah - fair;
  let settle = "این ماه حساب‌ها برابر است.";
  if (diff > 500) settle = `شکیلا ${toman(diff)} به محمود بدهکار است.`;
  if (diff < -500) settle = `محمود ${toman(-diff)} به شکیلا بدهکار است.`;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">حساب پرواز</h1>
        <p className="mt-1 text-sm text-muted">فقط خرج‌های مربوط به فرزند. نصف‌نصف، مگر اینکه بعداً جور دیگری توافق کنید.</p>
      </div>
      <Card>
        <p className="text-xs text-muted">جمع این ماه</p>
        <p className="mt-1 text-2xl font-semibold">{toman(total)}</p>
        <p className="mt-3 text-sm leading-relaxed">{settle}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-bg p-3">
            <p className="text-xs text-muted">پرداخت شکیلا</p>
            <p className="mt-1 font-semibold">{toman(sha)}</p>
          </div>
          <div className="rounded-lg bg-bg p-3">
            <p className="text-xs text-muted">پرداخت محمود</p>
            <p className="mt-1 font-semibold">{toman(mah)}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold">ثبت خرج</h2>
        <form
          className="mt-3 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const n = Number(amount.replace(/[^\d.]/g, ""));
            if (!title.trim() || !n) return;
            addExpense({
              title: title.trim(),
              amount: n,
              category,
              paidBy,
              date: iso(new Date()),
            });
            setTitle("");
            setAmount("");
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلاً کتاب داستان"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <input
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="مبلغ به تومان"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-line bg-bg px-3 py-3 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value as Parent)}
              className="rounded-lg border border-line bg-bg px-3 py-3 text-sm"
            >
              <option value="shakila">شکیلا پرداخت کرد</option>
              <option value="mahmoud">محمود پرداخت کرد</option>
            </select>
          </div>
          <button className="rounded-lg bg-sage py-3 text-sm font-medium text-surface">افزودن به حساب</button>
        </form>
      </Card>

      <ul className="flex flex-col gap-2">
        {rows.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{e.title}</p>
              <p className="text-xs text-muted">
                {e.category} · {PARENTS[e.paidBy].name} · {e.date}
              </p>
            </div>
            <p className="text-sm font-semibold">{toman(e.amount)}</p>
            <button aria-label="حذف" onClick={() => removeExpense(e.id)} className="text-muted">
              <Trash2 className="size-4" />
            </button>
          </li>
        ))}
        {rows.length === 0 && <p className="text-sm text-muted">این ماه خرجی ثبت نشده.</p>}
      </ul>
    </div>
  );
}

function ChildView() {
  const mood = useFamily((s) => s.mood);
  const setMood = useFamily((s) => s.setMood);
  const sleep = useFamily((s) => s.sleep);
  const setSleep = useFamily((s) => s.setSleep);
  const me = useFamily((s) => s.me);
  const journal = useFamily((s) => s.journal);
  const addJournal = useFamily((s) => s.addJournal);
  const [text, setText] = useState("");
  const notes = journal.filter((j) => j.kind === "parvaz" || j.kind === "win");

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">پرواز، پنج‌ساله</h1>
        <p className="mt-1 text-sm text-muted">
          حال او از کیفیت حرف زدن شما دو نفر تغذیه می‌شود، نه از کامل بودن هر روز.
        </p>
      </div>
      <Card>
        <p className="text-sm font-semibold">حال امروز</p>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {MOODS.map((label, i) => (
            <button
              key={label}
              onClick={() => setMood(i + 1)}
              className={`rounded-lg px-1 py-3 text-xs ${
                mood === i + 1 ? "bg-sage text-surface" : "bg-bg text-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-xs text-muted">خواب تقریبی</label>
        <input
          value={sleep}
          onChange={(e) => setSleep(e.target.value)}
          className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
        />
      </Card>
      <Card>
        <h2 className="text-sm font-semibold">ریتم ثابت، در هر دو خانه</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {[
            ["صبح", "بیدار شدن، لباس، صبحانه نشسته، یک جمله درباره مهد"],
            ["بعد از مهد", "میان‌وعده، بازی آزاد، نه صفحه‌نمایش طولانی"],
            ["غروب", "یک بازی دونفره کوتاه با والد حاضر"],
            ["شب", "حمام، داستان، چراغ‌خاموش نزدیک ساعت نه"],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3 rounded-lg bg-bg px-3 py-2">
              <span className="w-16 shrink-0 font-medium text-sage">{t}</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="text-sm font-semibold">چه دیدید؟</h2>
        <form
          className="mt-3 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            addJournal({ author: me, kind: "parvaz", text: text.trim() });
            setText("");
          }}
        >
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="یک مشاهده مشخص، نه قضاوت. مثلاً: موقع خداحافظی گریه کوتاه داشت و بعد با مربی رفت."
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <button className="rounded-lg bg-sage py-3 text-sm font-medium text-surface">ثبت برای هر دو</button>
        </form>
        <ul className="mt-4 flex flex-col gap-3">
          {notes.map((n) => (
            <li key={n.id} className="border-t border-line pt-3 text-sm">
              <p className="text-xs text-muted">
                {PARENTS[n.author].name} · {n.date}
              </p>
              <p className="mt-1 leading-relaxed">{n.text}</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function GrowView() {
  const me = useFamily((s) => s.me);
  const agreements = useFamily((s) => s.agreements);
  const toggleAgreement = useFamily((s) => s.toggleAgreement);
  const addAgreement = useFamily((s) => s.addAgreement);
  const addJournal = useFamily((s) => s.addJournal);
  const journal = useFamily((s) => s.journal);
  const [act, setAct] = useState("");
  const [effect, setEffect] = useState("");
  const [fix, setFix] = useState("");
  const [rule, setRule] = useState("");
  const feedbacks = journal.filter((j) => j.kind === "feedback");

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">رشد، نه دعوا</h1>
        <p className="mt-1 text-sm text-muted">
          همراه بی‌طرف اینجاست: مسئله را مشخص کنید، اثرش روی پرواز را بگویید، راه‌حل و زمان بررسی بگذارید.
        </p>
      </div>
      <div className="grid gap-2">
        {[
          "جلوی پرواز از هم بد نگویید؛ او مترجم سکوت‌های شماست.",
          "نود درصد خوب را به خاطر ده درصد سخت دور نریزید — و همان ده درصد را هم پنهان نکنید.",
          "زیبایی این زندگی در نحوه روبه‌رو شدن با مشکل است، نه در نبودن مشکل.",
        ].map((line) => (
          <p key={line} className="rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed">
            {line}
          </p>
        ))}
      </div>
      <Card>
        <h2 className="text-sm font-semibold">انتقاد محترمانه</h2>
        <p className="mt-1 text-xs text-muted">سه خانه را پر کنید. جمله آماده می‌شود و برای هر دو ذخیره می‌گردد.</p>
        <form
          className="mt-3 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!act.trim() || !effect.trim() || !fix.trim()) return;
            const text = `وقتی «${act.trim()}» پیش می‌آید، روی پرواز این اثر را دارد: ${effect.trim()} پیشنهاد: ${fix.trim()} بررسی در یک هفته.`;
            addJournal({ author: me, kind: "feedback", text });
            setAct("");
            setEffect("");
            setFix("");
          }}
        >
          <input
            value={act}
            onChange={(e) => setAct(e.target.value)}
            placeholder="رفتار مشخص"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <input
            value={effect}
            onChange={(e) => setEffect(e.target.value)}
            placeholder="اثر روی پرواز"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <input
            value={fix}
            onChange={(e) => setFix(e.target.value)}
            placeholder="راه‌حل و زمان"
            className="rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <button className="rounded-lg bg-ink py-3 text-sm font-medium text-surface">ثبت محترمانه</button>
        </form>
        <ul className="mt-4 flex flex-col gap-3">
          {feedbacks.map((n) => (
            <li key={n.id} className="text-sm leading-relaxed">
              <span className="text-xs text-muted">
                {PARENTS[n.author].name} · {n.date}
              </span>
              <p className="mt-1">{n.text}</p>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="text-sm font-semibold">قرارهای جاری</h2>
        <ul className="mt-2">
          {agreements.map((a) => (
            <li key={a.id}>
              <button
                onClick={() => toggleAgreement(a.id)}
                className="flex w-full items-start gap-3 py-2 text-right text-sm"
              >
                <span
                  className={`mt-0.5 size-4 shrink-0 rounded border ${a.on ? "border-sage bg-sage" : "border-line"}`}
                />
                <span className={a.on ? "" : "text-muted"}>{a.text}</span>
              </button>
            </li>
          ))}
        </ul>
        <form
          className="mt-2 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!rule.trim()) return;
            addAgreement(rule.trim());
            setRule("");
          }}
        >
          <input
            value={rule}
            onChange={(e) => setRule(e.target.value)}
            placeholder="قرار تازه"
            className="flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
          />
          <button className="rounded-lg bg-sage px-4 text-sm text-surface">افزودن</button>
        </form>
      </Card>
    </div>
  );
}
