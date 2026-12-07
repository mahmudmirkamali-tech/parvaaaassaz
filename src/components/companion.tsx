import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, Home, MessageCircle, UtensilsCrossed, Wallet } from "lucide-react";
import { Mark } from "@/components/mark";
import { askCompanion } from "@/lib/ask.functions";
import {
  CATEGORIES,
  DANCE,
  HER_HOURS,
  PARENTS,
  READING,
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
  { id: "home" as const, label: "امروز", icon: Home },
  { id: "child" as const, label: "پرواز", icon: BookOpen },
  { id: "meals" as const, label: "غذا", icon: UtensilsCrossed },
  { id: "money" as const, label: "حساب", icon: Wallet },
  { id: "talk" as const, label: "همراه", icon: MessageCircle },
];

const MOODS = ["خسته", "آرام", "بازیگوش", "شاد", "درخشان"];

const PROMPTS = [
  "تحویل امشب پرواز چطور آرام بماند؟",
  "یک شام ساده برای بچه پنج‌ساله که خسته است.",
  "پرواز دلش برای خانهٔ دیگر تنگ شده. چه بگویم؟",
];

export function Companion() {
  const tab = useFamily((s) => s.tab);
  const setTab = useFamily((s) => s.setTab);
  const me = useFamily((s) => s.me);
  const setMe = useFamily((s) => s.setMe);

  return (
    <div className="min-h-screen bg-bg text-ink md:grid md:grid-cols-[17rem_1fr]">
      <aside className="hidden border-l border-line bg-sage text-surface md:flex md:flex-col md:px-5 md:py-7">
        <Brand light />
        <p className="mt-6 text-sm leading-relaxed text-mist">
          دو خانه. یک دختر. قرار نیست دوباره زیر یک سقف باشید.
        </p>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                tab === item.id ? "bg-surface text-ink" : "text-mist hover:bg-white/10"
              }`}
            >
              <item.icon className="size-4" strokeWidth={1.75} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <Who me={me} setMe={setMe} dark />
        </div>
      </aside>

      <div className="mx-auto w-full max-w-3xl px-4 pt-5 pb-28 md:px-10 md:pt-10 md:pb-16">
        <header className="mb-6 flex items-end justify-between gap-3 md:hidden">
          <Brand />
          <Who me={me} setMe={setMe} />
        </header>
        <div key={tab + me} className="rise">
          {tab === "child" && <ChildView />}
          {tab === "meals" && <MealsView />}
          {tab === "money" && <MoneyView />}
          {tab === "talk" && <TalkView />}
          {tab !== "child" && tab !== "meals" && tab !== "money" && tab !== "talk" && <Today />}
        </div>
      </div>

      <nav className="fixed inset-x-3 bottom-3 z-20 rounded-full border border-line bg-surface/95 px-2 py-1.5 shadow-sm backdrop-blur md:hidden">
        <ul className="grid grid-cols-5">
          {NAV.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setTab(item.id)}
                className={`flex w-full flex-col items-center gap-0.5 rounded-full py-2 text-[11px] ${
                  tab === item.id ? "bg-sage text-surface" : "text-muted"
                }`}
              >
                <item.icon className="size-4" strokeWidth={1.75} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Mark className="size-10" />
      <div>
        <p className={`text-base font-semibold leading-none ${light ? "text-surface" : "text-ink"}`}>همراه پرواز</p>
        <p className={`mt-1 text-xs ${light ? "text-mist" : "text-muted"}`}>خانه‌های جدا</p>
      </div>
    </div>
  );
}

function Who({ me, setMe, dark = false }: { me: Parent; setMe: (p: Parent) => void; dark?: boolean }) {
  return (
    <div className={`grid grid-cols-2 rounded-full p-1 text-xs ${dark ? "bg-white/10" : "bg-sand"}`}>
      {(["shakila", "mahmoud"] as Parent[]).map((p) => (
        <button
          key={p}
          onClick={() => setMe(p)}
          className={`rounded-full px-3 py-2 font-medium ${
            me === p ? "bg-surface text-ink" : dark ? "text-mist" : "text-muted"
          }`}
        >
          {PARENTS[p].name}
        </button>
      ))}
    </div>
  );
}

function Sheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl bg-surface p-5 ${className}`}>{children}</section>;
}

function Today() {
  const me = useFamily((s) => s.me);
  const weekHome = useFamily((s) => s.weekHome);
  const homes = weekHome?.length === 7 ? weekHome : (["shakila", "shakila", "mahmoud", "shakila", "mahmoud", "shakila", "shakila"] as Parent[]);
  const setWeekHome = useFamily((s) => s.setWeekHome);
  const checks = useFamily((s) => s.checks);
  const toggleCheck = useFamily((s) => s.toggleCheck);
  const setTab = useFamily((s) => s.setTab);
  const today = new Date();
  const day = today.getDay();
  const key = iso(today);
  const host = homes[day] ?? "shakila";
  const dance = DANCE[day];
  const reading = READING[day];
  const here = host === me;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-sm text-muted">
          {WEEKDAYS[day]} · {today.toLocaleDateString("fa-IR")}
        </p>
        <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight">
          {me === "shakila" ? "روز تو، جدا از خانهٔ او" : "روز پدر، در خانهٔ خودش"}
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          پرواز امروز پیش {PARENTS[host].name} است. شما هم‌خانه نیستید؛ فقط برنامهٔ او را بین دو در هماهنگ می‌کنید.
        </p>
      </div>

      <Sheet className="bg-sage text-surface">
        <p className="text-xs text-mist">این هفته پرواز کجاست</p>
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {[6, 0, 1, 2, 3, 4, 5].map((order) => {
            const who = homes[order] ?? "shakila";
            const on = order === day;
            return (
              <button
                key={order}
                onClick={() => setWeekHome(order, who === "shakila" ? "mahmoud" : "shakila")}
                className={`rounded-lg px-1 py-2 text-center ${on ? "bg-surface text-ink" : "bg-white/10 text-surface"}`}
              >
                <span className="block text-[10px] opacity-70">{WEEKDAYS[order].slice(0, 1)}</span>
                <span className="mt-1 block text-[11px] font-medium">{who === "shakila" ? "ش" : "م"}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-mist">با لمس هر روز، خانه عوض می‌شود. ش یعنی شکیلا، م یعنی محمود.</p>
      </Sheet>

      {here ? (
        <div className="grid gap-3 md:grid-cols-2">
          <button onClick={() => setTab("child")} className="rounded-xl bg-clay-soft p-5 text-right">
            <p className="text-xs text-clay">رقص امروز · {dance.minutes}</p>
            <p className="mt-2 text-xl font-semibold">{dance.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{dance.how}</p>
            <p className="mt-3 text-xs text-clay">{checks[`${key}:dance`] ? "انجام شد" : "هنوز باز است"}</p>
          </button>
          <button onClick={() => setTab("child")} className="rounded-xl bg-mist p-5 text-right">
            <p className="text-xs text-sage">کتاب امروز · {reading.minutes}</p>
            <p className="mt-2 text-xl font-semibold">{reading.title}</p>
            <p className="mt-2 text-sm leading-relaxed">{reading.how}</p>
            <p className="mt-3 text-xs text-sage">{checks[`${key}:read`] ? "خوانده شد" : "برای غروب"}</p>
          </button>
        </div>
      ) : (
        <Sheet>
          <p className="text-sm font-semibold">پرواز این خانه نیست</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            امروز پیش {PARENTS[host].name} است. اگر دلت تنگ شد، یک جمله یا نقاشی بفرست؛ تماس را کوتاه و شاد نگه دار، نه بازجویی از خانهٔ دیگر.
          </p>
        </Sheet>
      )}

      {me === "shakila" && (
        <div>
          <h2 className="text-lg font-semibold">ساعت‌هایی که مال هیچ‌کس نیست</h2>
          <p className="mt-1 text-sm text-muted">نه برنامهٔ رشد. فقط سه جای خالی که روز بدون آن‌ها له می‌شود.</p>
          <ul className="mt-3 flex flex-col gap-2">
            {HER_HOURS.map((item) => {
              const on = !!checks[`${key}:${item.key}`];
              return (
                <li key={item.key}>
                  <button
                    onClick={() => toggleCheck(`${key}:${item.key}`)}
                    className="flex w-full items-start gap-4 rounded-xl bg-surface p-4 text-right"
                  >
                    <span className={`mt-1 size-4 shrink-0 rounded-full border ${on ? "border-sage bg-sage" : "border-line"}`} />
                    <span>
                      <span className="block text-xs text-clay">{item.when}</span>
                      <span className={`mt-1 block font-medium ${on ? "text-muted line-through" : ""}`}>{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {me === "mahmoud" && (
        <Sheet>
          <p className="text-sm font-semibold">تمرکز تو</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            کار را از حال پرواز جدا نگه دار. اگر امروز پیش توست، رقص و کتاب را همان‌طور که نوشته شده انجام بده. اگر نیست، مزاحم ریتم خانهٔ شکیلا نشو.
          </p>
        </Sheet>
      )}
    </div>
  );
}

function ChildView() {
  const checks = useFamily((s) => s.checks);
  const toggleCheck = useFamily((s) => s.toggleCheck);
  const mood = useFamily((s) => s.mood);
  const setMood = useFamily((s) => s.setMood);
  const sleep = useFamily((s) => s.sleep);
  const setSleep = useFamily((s) => s.setSleep);
  const me = useFamily((s) => s.me);
  const journal = useFamily((s) => s.journal);
  const addJournal = useFamily((s) => s.addJournal);
  const [text, setText] = useState("");
  const key = iso(new Date());
  const day = new Date().getDay();

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-sm text-muted">آموزش هر روز، در هر دو خانه</p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight">رقص و کتاب</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          پرواز پنج ساله است. هر روز پانزده دقیقه بدن، پانزده دقیقه قصه. همان کار را خانهٔ دیگر هم تکرار می‌کند تا دنیا برایش دو تکه نشود.
        </p>
      </div>

      <Sheet className="bg-clay-soft">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-semibold">{DANCE[day].title}</h2>
          <span className="text-sm text-clay">{DANCE[day].minutes}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{DANCE[day].how}</p>
        <button
          onClick={() => toggleCheck(`${key}:dance`)}
          className={`mt-4 rounded-full px-4 py-2 text-sm ${checks[`${key}:dance`] ? "bg-sage text-surface" : "bg-surface text-ink"}`}
        >
          {checks[`${key}:dance`] ? "رقص امروز انجام شد" : "رقص را تمام کردیم"}
        </button>
      </Sheet>

      <Sheet className="bg-mist">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-semibold">{READING[day].title}</h2>
          <span className="text-sm text-sage">{READING[day].minutes}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{READING[day].how}</p>
        <button
          onClick={() => toggleCheck(`${key}:read`)}
          className={`mt-4 rounded-full px-4 py-2 text-sm ${checks[`${key}:read`] ? "bg-sage text-surface" : "bg-surface text-ink"}`}
        >
          {checks[`${key}:read`] ? "کتاب امروز خوانده شد" : "کتاب را بستیم"}
        </button>
      </Sheet>

      <Sheet>
        <h2 className="text-sm font-semibold">هفت روز، تا هر خانه بداند فردا چیست</h2>
        <ul className="mt-3 divide-y divide-line">
          {WEEKDAYS.map((name, i) => (
            <li key={name} className="flex gap-3 py-3 text-sm">
              <span className="w-16 shrink-0 text-muted">{name}</span>
              <span>
                <span className="font-medium">{DANCE[i].title}</span>
                <span className="text-muted"> · </span>
                {READING[i].title}
              </span>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet>
        <p className="text-sm font-semibold">حال امروزِ پرواز</p>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {MOODS.map((label, i) => (
            <button
              key={label}
              onClick={() => setMood(i + 1)}
              className={`rounded-lg py-3 text-xs ${mood === i + 1 ? "bg-sage text-surface" : "bg-sand text-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-xs text-muted">خواب دیشب</label>
        <input
          value={sleep}
          onChange={(e) => setSleep(e.target.value)}
          className="mt-1 w-full rounded-lg border border-line bg-sand px-3 py-3 text-sm outline-none"
        />
      </Sheet>

      <Sheet>
        <h2 className="text-sm font-semibold">یک مشاهده، نه قضاوت خانهٔ دیگر</h2>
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
            placeholder="مثلاً: موقع رقص خندید، موقع خداحافظی یک دقیقه گریه کرد و بعد آمد داخل."
            className="rounded-lg border border-line bg-sand px-3 py-3 text-sm outline-none"
          />
          <button className="rounded-full bg-ink py-3 text-sm text-surface">برای هر دو خانه بنویس</button>
        </form>
        <ul className="mt-4 flex flex-col gap-3">
          {journal
            .filter((n) => n.kind === "parvaz" || n.kind === "win")
            .map((n) => (
              <li key={n.id} className="border-t border-line pt-3 text-sm">
                <p className="text-xs text-muted">
                  {PARENTS[n.author].name} · {n.date}
                </p>
                <p className="mt-1 leading-relaxed">{n.text}</p>
              </li>
            ))}
        </ul>
      </Sheet>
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
  const [day, setDay] = useState(() => iso(new Date()));
  const [slot, setSlot] = useState<Slot>("dinner");
  const [title, setTitle] = useState("");
  const [shopText, setShopText] = useState("");
  const me = useFamily((s) => s.me);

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
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">غذای این خانه</h1>
        <p className="mt-2 text-sm text-muted">هر خانه سفرهٔ خودش را دارد. فقط اگر پرواز آنجاست، غذا آشنا و کم‌ادویه باشد.</p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((d) => {
          const id = iso(d);
          const active = id === day;
          return (
            <button
              key={id}
              onClick={() => setDay(id)}
              className={`min-w-14 rounded-lg px-3 py-2 text-center ${active ? "bg-sage text-surface" : "bg-surface text-ink"}`}
            >
              <span className="block text-[10px] opacity-70">{WEEKDAYS[d.getDay()].slice(0, 3)}</span>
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
            className={`rounded-full py-2 text-sm ${slot === s.id ? "bg-ink text-surface" : "bg-surface text-muted"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Sheet className="bg-clay-soft">
        <p className="text-xs text-clay">اگر پرواز پیش توست</p>
        <p className="mt-1 text-2xl font-semibold">{suggestion.name}</p>
        <p className="mt-2 text-sm">{suggestion.why}</p>
        <p className="mt-1 text-sm text-muted">{suggestion.kid} · {suggestion.time}</p>
        <button
          className="mt-4 rounded-full bg-clay px-4 py-2 text-sm text-surface"
          onClick={() => addMeal({ date: day, slot, title: suggestion.name, cook: me, note: suggestion.kid })}
        >
          برای این وعده بگذار
        </button>
      </Sheet>
      <Sheet>
        {chosen ? (
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium">{chosen.title}</p>
              <p className="text-xs text-muted">{chosen.note}</p>
            </div>
            <button onClick={() => removeMeal(chosen.id)} className="text-sm text-muted">
              حذف
            </button>
          </div>
        ) : (
          <p className="text-sm text-muted">این وعده خالی است.</p>
        )}
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            addMeal({ date: day, slot, title: title.trim(), cook: me, note: "" });
            setTitle("");
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="غذای خودت"
            className="flex-1 rounded-full border border-line bg-sand px-4 py-3 text-sm outline-none"
          />
          <button className="rounded-full bg-sage px-4 text-sm text-surface">ثبت</button>
        </form>
      </Sheet>
      <Sheet>
        <h2 className="text-sm font-semibold">خرید همین خانه</h2>
        <ul className="mt-2">
          {shop.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => toggleShop(item.id)}
                className={`flex w-full items-center gap-3 py-2 text-sm ${item.done ? "text-muted line-through" : ""}`}
              >
                <span className={`size-3.5 rounded-full border ${item.done ? "border-sage bg-sage" : "border-line"}`} />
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
            placeholder="مورد خرید"
            className="flex-1 rounded-full border border-line bg-sand px-4 py-3 text-sm outline-none"
          />
          <button className="rounded-full border border-line px-4 text-sm">افزودن</button>
        </form>
      </Sheet>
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
  const diff = by("mahmoud") - total / 2;
  let settle = "این ماه کسی به کسی بدهکار نیست.";
  if (diff > 500) settle = `شکیلا ${toman(diff)} سهم خودش را به محمود می‌دهد.`;
  if (diff < -500) settle = `محمود ${toman(-diff)} سهم خودش را به شکیلا می‌دهد.`;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">خرج پرواز</h1>
        <p className="mt-2 text-sm text-muted">خرج خانهٔ شخصی هر کدام جداست. اینجا فقط چیزی که مال پرواز است، نصف به نصف.</p>
      </div>
      <Sheet className="bg-sage text-surface">
        <p className="text-xs text-mist">جمع این ماه</p>
        <p className="mt-2 text-3xl font-semibold">{toman(total)}</p>
        <p className="mt-3 text-sm leading-relaxed">{settle}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-white/10 p-3">
            <p className="text-xs text-mist">شکیلا پرداخته</p>
            <p className="mt-1 font-medium">{toman(by("shakila"))}</p>
          </div>
          <div className="rounded-lg bg-white/10 p-3">
            <p className="text-xs text-mist">محمود پرداخته</p>
            <p className="mt-1 font-medium">{toman(by("mahmoud"))}</p>
          </div>
        </div>
      </Sheet>
      <Sheet>
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const n = Number(amount.replace(/[^\d.]/g, ""));
            if (!title.trim() || !n) return;
            addExpense({ title: title.trim(), amount: n, category, paidBy, date: iso(new Date()) });
            setTitle("");
            setAmount("");
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلاً کتاب، کفش، مهد"
            className="rounded-lg border border-line bg-sand px-3 py-3 text-sm outline-none"
          />
          <input
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="تومان"
            className="rounded-lg border border-line bg-sand px-3 py-3 text-sm outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-line bg-sand px-3 py-3 text-sm">
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select value={paidBy} onChange={(e) => setPaidBy(e.target.value as Parent)} className="rounded-lg border border-line bg-sand px-3 py-3 text-sm">
              <option value="shakila">از جیب شکیلا</option>
              <option value="mahmoud">از جیب محمود</option>
            </select>
          </div>
          <button className="rounded-full bg-sage py-3 text-sm text-surface">ثبت خرج پرواز</button>
        </form>
      </Sheet>
      <ul className="flex flex-col gap-2">
        {rows.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{e.title}</p>
              <p className="text-xs text-muted">
                {e.category} · {PARENTS[e.paidBy].name}
              </p>
            </div>
            <p className="text-sm font-semibold">{toman(e.amount)}</p>
            <button onClick={() => removeExpense(e.id)} className="text-xs text-muted">
              حذف
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TalkView() {
  const me = useFamily((s) => s.me);
  const chat = useFamily((s) => s.chat);
  const pushChat = useFamily((s) => s.pushChat);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(content: string) {
    const q = content.trim();
    if (!q || busy) return;
    setText("");
    setError("");
    pushChat("user", q);
    setBusy(true);
    const history = [...chat, { role: "user" as const, content: q }];
    const res = await askCompanion({ data: { who: me, messages: history } });
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    pushChat("assistant", res.text);
  }

  return (
    <div className="flex min-h-[70vh] flex-col gap-4">
      <div>
        <p className="text-sm text-clay">دستیار بی‌طرف</p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight">همراه</h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
          نه مشاور یک طرف. می‌داند جدا زندگی می‌کنید و پرواز بین دو خانه است. حرف این گفتگو خصوصی همین دستگاه می‌ماند.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {PROMPTS.map((p) => (
          <button key={p} onClick={() => void send(p)} className="rounded-full bg-surface px-3 py-2 text-right text-xs leading-relaxed text-ink">
            {p}
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        {chat.length === 0 && <p className="text-sm text-muted">یک سؤال بنویس، یا یکی از جمله‌های بالا را بزن.</p>}
        {chat.map((m, i) => (
          <div key={i} className={`max-w-[95%] rounded-xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "mr-auto bg-sage text-surface" : "bg-surface text-ink"}`}>
            {m.content}
          </div>
        ))}
        {busy && <p className="text-sm text-muted">دارم فکر می‌کنم…</p>}
        {error && <p className="text-sm text-clay">{error}</p>}
      </div>
      <form
        className="sticky bottom-20 flex gap-2 md:bottom-0"
        onSubmit={(e) => {
          e.preventDefault();
          void send(text);
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={me === "shakila" ? "شکیلا، بنویس…" : "محمود، بنویس…"}
          className="flex-1 rounded-full border border-line bg-surface px-4 py-3 text-sm outline-none"
        />
        <button disabled={busy} className="rounded-full bg-ink px-5 text-sm text-surface disabled:opacity-50">
          بفرست
        </button>
      </form>
    </div>
  );
}
