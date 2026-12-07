import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as Compass, i as Trash2, n as UtensilsCrossed, o as House, s as Heart, t as Wallet } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-5SHa3w19.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Mark({ className = "size-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "48",
				height: "48",
				rx: "14",
				className: "fill-sage"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M10 30c6-2 8-10 14-10s6 8 14 8",
				fill: "none",
				stroke: "#fffdf9",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M24 12c2 4 2 8 0 12 3-2 7-2 10 0-4-1-6 2-6 5 0-4-3-6-6-5 1-4 1-8 2-12z",
				className: "fill-surface"
			})
		]
	});
}
var PARENTS = {
	mahmoud: {
		name: "محمود",
		role: "پدر"
	},
	shakila: {
		name: "شکیلا",
		role: "مادر"
	}
};
var CATEGORIES = [
	"غذا",
	"لباس",
	"آموزش",
	"درمان",
	"تفریح",
	"خانه"
];
var SLOTS = [
	{
		id: "breakfast",
		label: "صبحانه"
	},
	{
		id: "lunch",
		label: "ناهار"
	},
	{
		id: "dinner",
		label: "شام"
	}
];
var RECIPES = [
	{
		name: "عدسی نرم با نان",
		time: "۳۵ دقیقه",
		kid: "نرم و بدون ادویه تند؛ کنارش خیار",
		why: "سبک، پروتئین، مناسب شب‌های شلوغ"
	},
	{
		name: "کوکو سبزی",
		time: "۴۰ دقیقه",
		kid: "تکه‌های کوچک، بدون مغز گردو اگر حساس است",
		why: "سبزی پنهان در غذایی که بچه‌ها معمولاً می‌پذیرند"
	},
	{
		name: "ماکارونی ساده",
		time: "۳۰ دقیقه",
		kid: "سس کم‌نمک، هویج رنده‌شده داخل سس",
		why: "غذای امن پرواز برای روزهای خسته"
	},
	{
		name: "جوجه زعفرانی و برنج",
		time: "۵۵ دقیقه",
		kid: "ران بدون پوست، برنج کم‌روغن",
		why: "غذای جمعی که هر دو خانه می‌توانند تکرار کنند"
	},
	{
		name: "سوپ جو و مرغ",
		time: "۴۵ دقیقه",
		kid: "جو نرم‌پز، بدون فلفل",
		why: "وقتی هوا سرد است یا اشتها کم است"
	},
	{
		name: "کتلت و سالاد شیرازی",
		time: "۴۰ دقیقه",
		kid: "کتلت نازک، سالاد بدون پیاز درشت",
		why: "قابل تقسیم برای ظرف مدرسه فردا"
	},
	{
		name: "املت گوجه",
		time: "۱۵ دقیقه",
		kid: "نیمرو یا املت کم‌روغن با نان",
		why: "وقتی وقت نیست و باز هم سفره گرم می‌خواهید"
	},
	{
		name: "لوبیاچیتی و برنج",
		time: "۵۰ دقیقه",
		kid: "لوبیا کاملاً پخته و نرم",
		why: "مغذی و اقتصادی برای بودجه مشترک"
	}
];
var WEEKDAYS = [
	"یکشنبه",
	"دوشنبه",
	"سه‌شنبه",
	"چهارشنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه"
];
function iso(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function toman(n) {
	return `${Math.round(n).toLocaleString("fa-IR")} تومان`;
}
function uid() {
	return crypto.randomUUID();
}
var SEED_EXPENSES = [
	{
		id: "e1",
		title: "شهریه مهد آذر",
		amount: 45e5,
		category: "آموزش",
		paidBy: "shakila",
		date: "2026-12-01"
	},
	{
		id: "e2",
		title: "کفش زمستانی پرواز",
		amount: 189e4,
		category: "لباس",
		paidBy: "mahmoud",
		date: "2026-12-03"
	},
	{
		id: "e3",
		title: "میوه و لبنیات هفته",
		amount: 62e4,
		category: "غذا",
		paidBy: "shakila",
		date: "2026-12-04"
	},
	{
		id: "e4",
		title: "ویزیت اطفال",
		amount: 45e4,
		category: "درمان",
		paidBy: "mahmoud",
		date: "2026-12-05"
	},
	{
		id: "e5",
		title: "کلاس نقاشی",
		amount: 8e5,
		category: "تفریح",
		paidBy: "mahmoud",
		date: "2026-12-02"
	}
];
var SEED_SHOP = [
	{
		id: "s1",
		title: "شیر و ماست",
		done: false
	},
	{
		id: "s2",
		title: "تخم‌مرغ",
		done: true
	},
	{
		id: "s3",
		title: "موز و سیب",
		done: false
	},
	{
		id: "s4",
		title: "نان سنگک",
		done: false
	},
	{
		id: "s5",
		title: "مرغ برای دو وعده",
		done: false
	}
];
var SEED_JOURNAL = [{
	id: "j1",
	author: "shakila",
	kind: "parvaz",
	text: "امروز در مهد نقاشی پرنده کشید و گفت اسمش پرواز است، مثل خودش.",
	date: "2026-12-05"
}, {
	id: "j2",
	author: "mahmoud",
	kind: "win",
	text: "تماس تصویری ۱۰ دقیقه‌ای بدون عجله. پرواز داستان مهد را تا آخر تعریف کرد.",
	date: "2026-12-04"
}];
var SEED_AGREEMENTS = [
	{
		id: "a1",
		text: "جلوی پرواز از یکدیگر بد نمی‌گوییم.",
		on: true
	},
	{
		id: "a2",
		text: "خرج بالای ۵۰۰ هزار تومان را قبل از خرید هماهنگ می‌کنیم.",
		on: true
	},
	{
		id: "a3",
		text: "یکشنبه و چهارشنبه، تماس تصویری پدر با پرواز.",
		on: true
	},
	{
		id: "a4",
		text: "انتقاد فقط با اثر روی پرواز و یک راه‌حل مشخص.",
		on: false
	}
];
var useFamily = create()(persist((set) => ({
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
	addExpense: (e) => set((s) => ({ expenses: [{
		...e,
		id: uid()
	}, ...s.expenses] })),
	removeExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),
	addMeal: (m) => set((s) => ({ meals: [{
		...m,
		id: uid()
	}, ...s.meals.filter((x) => !(x.date === m.date && x.slot === m.slot))] })),
	removeMeal: (id) => set((s) => ({ meals: s.meals.filter((m) => m.id !== id) })),
	addShop: (title) => set((s) => ({ shop: [...s.shop, {
		id: uid(),
		title: title.trim(),
		done: false
	}] })),
	toggleShop: (id) => set((s) => ({ shop: s.shop.map((i) => i.id === id ? {
		...i,
		done: !i.done
	} : i) })),
	clearDoneShop: () => set((s) => ({ shop: s.shop.filter((i) => !i.done) })),
	addJournal: (j) => set((s) => ({ journal: [{
		...j,
		id: uid(),
		date: j.date ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
	}, ...s.journal] })),
	toggleAgreement: (id) => set((s) => ({ agreements: s.agreements.map((a) => a.id === id ? {
		...a,
		on: !a.on
	} : a) })),
	addAgreement: (text) => set((s) => ({ agreements: [...s.agreements, {
		id: uid(),
		text,
		on: true
	}] }))
}), {
	name: "parvaz-companion",
	skipHydration: true
}));
var NAV = [
	{
		id: "home",
		label: "خانه",
		icon: House
	},
	{
		id: "meals",
		label: "غذا",
		icon: UtensilsCrossed
	},
	{
		id: "money",
		label: "حساب",
		icon: Wallet
	},
	{
		id: "child",
		label: "پرواز",
		icon: Heart
	},
	{
		id: "grow",
		label: "رشد",
		icon: Compass
	}
];
var MOODS = [
	"خسته",
	"آرام",
	"بازیگوش",
	"شاد",
	"درخشان"
];
function Companion() {
	const tab = useFamily((s) => s.tab);
	const setTab = useFamily((s) => s.setTab);
	const me = useFamily((s) => s.me);
	const setMe = useFamily((s) => s.setMe);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-ink md:grid md:grid-cols-[15.5rem_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden border-l border-line bg-surface md:flex md:flex-col md:px-4 md:py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-8 flex flex-col gap-1",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab(item.id),
							className: `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${tab === item.id ? "bg-sage-soft text-sage" : "text-muted hover:bg-bg"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
								className: "size-4",
								strokeWidth: 1.75
							}), item.label]
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Who, {
							me,
							setMe
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-3xl px-4 pt-5 pb-28 md:px-8 md:pt-8 md:pb-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "mb-5 flex items-center justify-between md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { compact: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Who, {
						me,
						setMe
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rise",
					children: [
						tab === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeView, {}),
						tab === "meals" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MealsView, {}),
						tab === "money" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyView, {}),
						tab === "child" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChildView, {}),
						tab === "grow" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GrowView, {})
					]
				}, tab)]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 px-2 py-2 backdrop-blur md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-5",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab(item.id),
						className: `flex w-full flex-col items-center gap-1 rounded-lg py-2 text-xs ${tab === item.id ? "text-sage" : "text-muted"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
							className: "size-5",
							strokeWidth: 1.75
						}), item.label]
					}) }, item.id))
				})
			})
		]
	});
}
function Brand({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: compact ? "size-10" : "size-11" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-base font-semibold leading-tight",
			children: "همراه پرواز"
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: "دو دوست، یک مأموریت"
		})] })]
	});
}
function Who({ me, setMe }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 rounded-full bg-bg p-1 text-xs",
		children: ["shakila", "mahmoud"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setMe(p),
			className: `rounded-full px-3 py-2 font-medium ${me === p ? "bg-surface text-ink shadow-sm" : "text-muted"}`,
			children: PARENTS[p].name
		}, p))
	});
}
function Card({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `rounded-xl border border-line bg-surface p-4 ${className}`,
		children
	});
}
function HomeView() {
	const me = useFamily((s) => s.me);
	const setTab = useFamily((s) => s.setTab);
	const expenses = useFamily((s) => s.expenses);
	const mood = useFamily((s) => s.mood);
	const agreements = useFamily((s) => s.agreements);
	const journal = useFamily((s) => s.journal);
	const today = iso(/* @__PURE__ */ new Date());
	const meal = useFamily((s) => s.meals.find((m) => m.date === today && m.slot === "dinner"));
	const month = today.slice(0, 7);
	const total = expenses.filter((e) => e.date.startsWith(month)).reduce((a, e) => a + e.amount, 0);
	const on = agreements.filter((a) => a.on).length;
	const other = me === "mahmoud" ? "shakila" : "mahmoud";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						WEEKDAYS[(/* @__PURE__ */ new Date()).getDay()],
						" · ",
						(/* @__PURE__ */ new Date()).toLocaleDateString("fa-IR")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-1 text-2xl font-semibold tracking-tight",
					children: ["سلام ", PARENTS[me].name]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-sm text-muted",
					children: "شما زن و شوهر این صفحه نیستید. دو بزرگسال هستید با یک کار مشترک: بزرگ کردن پرواز، آرام و قابل‌مشاهده."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "bg-sage text-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs opacity-80",
						children: "مأموریت این هفته"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-lg font-medium leading-snug",
						children: "یک وعده غذای هماهنگ، یک خرج شفاف، یک جمله خوب درباره پرواز."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm opacity-90",
						children: [
							"پیام برای ",
							PARENTS[other].name,
							": اگر چیزی آزاردهنده است، اثرش روی پرواز را بگو و یک راه‌حل بده — نه یک برچسب."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab("child"),
						className: "rounded-xl border border-line bg-surface p-4 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "حال پرواز"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-lg font-semibold",
								children: MOODS[mood - 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-sage",
								children: [mood, " از ۵"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab("money"),
						className: "rounded-xl border border-line bg-surface p-4 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "خرج این ماه"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-lg font-semibold",
								children: toman(total)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted",
								children: "نصف‌نصف، ثبت‌شده"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab("meals"),
						className: "rounded-xl border border-line bg-surface p-4 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "شام امشب"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-base font-semibold",
								children: meal ? meal.title : "هنوز انتخاب نشده"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-clay",
								children: "پیشنهاد آماده است"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab("grow"),
						className: "rounded-xl border border-line bg-surface p-4 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "قرارها"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-lg font-semibold",
								children: [
									on.toLocaleString("fa-IR"),
									" از ",
									agreements.length.toLocaleString("fa-IR")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted",
								children: "توافق فعال"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: "آخرین یادداشت"
			}), journal[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sage",
					children: [PARENTS[journal[0].author].name, ": "]
				}), journal[0].text]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "هنوز چیزی نوشته نشده."
			})] })
		]
	});
}
function MealsView() {
	const meals = useFamily((s) => s.meals);
	const addMeal = useFamily((s) => s.addMeal);
	const removeMeal = useFamily((s) => s.removeMeal);
	const shop = useFamily((s) => s.shop);
	const addShop = useFamily((s) => s.addShop);
	const toggleShop = useFamily((s) => s.toggleShop);
	const clearDoneShop = useFamily((s) => s.clearDoneShop);
	const [day, setDay] = (0, import_react.useState)(() => iso(/* @__PURE__ */ new Date()));
	const [slot, setSlot] = (0, import_react.useState)("dinner");
	const [title, setTitle] = (0, import_react.useState)("");
	const [cook, setCook] = (0, import_react.useState)("either");
	const [shopText, setShopText] = (0, import_react.useState)("");
	const days = (0, import_react.useMemo)(() => {
		const start = /* @__PURE__ */ new Date();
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
	const suggestion = RECIPES[(/* @__PURE__ */ new Date(day + "T12:00:00")).getDate() % RECIPES.length];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "سفره مشترک"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "چه کسی می‌پزد مهم نیست؛ اینکه پرواز یک غذای آشنا داشته باشد مهم است."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: days.map((d) => {
					const key = iso(d);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setDay(key),
						className: `min-w-16 rounded-lg border px-3 py-2 text-center ${key === day ? "border-sage bg-sage text-surface" : "border-line bg-surface text-ink"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs opacity-80",
							children: WEEKDAYS[d.getDay()].slice(0, 3)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold",
							children: d.toLocaleDateString("fa-IR", { day: "numeric" })
						})]
					}, key);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2",
				children: SLOTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setSlot(s.id),
					className: `rounded-lg py-2 text-sm ${slot === s.id ? "bg-ink text-surface" : "bg-surface text-muted border border-line"}`,
					children: s.label
				}, s.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "bg-clay-soft",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-clay",
						children: "پیشنهاد همراه"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg font-semibold",
						children: suggestion.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-ink",
						children: suggestion.why
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: ["برای پرواز: ", suggestion.kid]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: suggestion.time
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "mt-3 rounded-lg bg-clay px-4 py-2 text-sm font-medium text-surface",
						onClick: () => addMeal({
							date: day,
							slot,
							title: suggestion.name,
							cook,
							note: suggestion.kid
						}),
						children: "همین را برای این وعده بگذار"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-sm font-semibold",
					children: [SLOTS.find((s) => s.id === slot)?.label, " این روز"]
				}),
				chosen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: chosen.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							"آشپز: ",
							chosen.cook === "either" ? "هرکس که راحت‌تر است" : PARENTS[chosen.cook].name,
							chosen.note ? ` · ${chosen.note}` : ""
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "حذف",
						onClick: () => removeMeal(chosen.id),
						className: "text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "برای این وعده هنوز چیزی ثبت نشده."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 flex flex-col gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!title.trim()) return;
						addMeal({
							date: day,
							slot,
							title: title.trim(),
							cook,
							note: ""
						});
						setTitle("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "یا خودتان بنویسید، مثلاً خوراک مرغ",
						className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: cook,
							onChange: (e) => setCook(e.target.value),
							className: "flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "either",
									children: "هرکس راحت‌تر است"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "shakila",
									children: "شکیلا می‌پزد"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "mahmoud",
									children: "محمود می‌پزد"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-lg bg-sage px-4 py-3 text-sm font-medium text-surface",
							children: "ثبت"
						})]
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: "خرید این هفته"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: clearDoneShop,
						className: "text-xs text-muted",
						children: "پاک کردن انجام‌شده‌ها"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-1",
					children: shop.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => toggleShop(item.id),
						className: `flex w-full items-center gap-3 rounded-lg px-2 py-2 text-right text-sm ${item.done ? "text-muted line-through" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-4 rounded-full border ${item.done ? "border-sage bg-sage" : "border-line"}` }), item.title]
					}) }, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-2 flex gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!shopText.trim()) return;
						addShop(shopText);
						setShopText("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: shopText,
						onChange: (e) => setShopText(e.target.value),
						placeholder: "مورد جدید",
						className: "flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-lg border border-line px-3",
						"aria-label": "افزودن",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
					})]
				})
			] })
		]
	});
}
function MoneyView() {
	const expenses = useFamily((s) => s.expenses);
	const addExpense = useFamily((s) => s.addExpense);
	const removeExpense = useFamily((s) => s.removeExpense);
	const me = useFamily((s) => s.me);
	const [title, setTitle] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(CATEGORIES[0]);
	const [paidBy, setPaidBy] = (0, import_react.useState)(me);
	const month = iso(/* @__PURE__ */ new Date()).slice(0, 7);
	const rows = expenses.filter((e) => e.date.startsWith(month));
	const total = rows.reduce((a, e) => a + e.amount, 0);
	const by = (p) => rows.filter((e) => e.paidBy === p).reduce((a, e) => a + e.amount, 0);
	const fair = total / 2;
	const mah = by("mahmoud");
	const sha = by("shakila");
	const diff = mah - fair;
	let settle = "این ماه حساب‌ها برابر است.";
	if (diff > 500) settle = `شکیلا ${toman(diff)} به محمود بدهکار است.`;
	if (diff < -500) settle = `محمود ${toman(-diff)} به شکیلا بدهکار است.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "حساب پرواز"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "فقط خرج‌های مربوط به فرزند. نصف‌نصف، مگر اینکه بعداً جور دیگری توافق کنید."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "جمع این ماه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-2xl font-semibold",
					children: toman(total)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed",
					children: settle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-bg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "پرداخت شکیلا"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-semibold",
							children: toman(sha)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-bg p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "پرداخت محمود"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-semibold",
							children: toman(mah)
						})]
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: "ثبت خرج"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex flex-col gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					const n = Number(amount.replace(/[^\d.]/g, ""));
					if (!title.trim() || !n) return;
					addExpense({
						title: title.trim(),
						amount: n,
						category,
						paidBy,
						date: iso(/* @__PURE__ */ new Date())
					});
					setTitle("");
					setAmount("");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "مثلاً کتاب داستان",
						className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						inputMode: "numeric",
						value: amount,
						onChange: (e) => setAmount(e.target.value),
						placeholder: "مبلغ به تومان",
						className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: category,
							onChange: (e) => setCategory(e.target.value),
							className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm",
							children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: paidBy,
							onChange: (e) => setPaidBy(e.target.value),
							className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "shakila",
								children: "شکیلا پرداخت کرد"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "mahmoud",
								children: "محمود پرداخت کرد"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-lg bg-sage py-3 text-sm font-medium text-surface",
						children: "افزودن به حساب"
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex flex-col gap-2",
				children: [rows.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: e.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									e.category,
									" · ",
									PARENTS[e.paidBy].name,
									" · ",
									e.date
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: toman(e.amount)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "حذف",
							onClick: () => removeExpense(e.id),
							className: "text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})
					]
				}, e.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "این ماه خرجی ثبت نشده."
				})]
			})
		]
	});
}
function ChildView() {
	const mood = useFamily((s) => s.mood);
	const setMood = useFamily((s) => s.setMood);
	const sleep = useFamily((s) => s.sleep);
	const setSleep = useFamily((s) => s.setSleep);
	const me = useFamily((s) => s.me);
	const journal = useFamily((s) => s.journal);
	const addJournal = useFamily((s) => s.addJournal);
	const [text, setText] = (0, import_react.useState)("");
	const notes = journal.filter((j) => j.kind === "parvaz" || j.kind === "win");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "پرواز، پنج‌ساله"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "حال او از کیفیت حرف زدن شما دو نفر تغذیه می‌شود، نه از کامل بودن هر روز."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: "حال امروز"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-5 gap-2",
					children: MOODS.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setMood(i + 1),
						className: `rounded-lg px-1 py-3 text-xs ${mood === i + 1 ? "bg-sage text-surface" : "bg-bg text-muted"}`,
						children: label
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-4 block text-xs text-muted",
					children: "خواب تقریبی"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: sleep,
					onChange: (e) => setSleep(e.target.value),
					className: "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: "ریتم ثابت، در هر دو خانه"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2 text-sm",
				children: [
					["صبح", "بیدار شدن، لباس، صبحانه نشسته، یک جمله درباره مهد"],
					["بعد از مهد", "میان‌وعده، بازی آزاد، نه صفحه‌نمایش طولانی"],
					["غروب", "یک بازی دونفره کوتاه با والد حاضر"],
					["شب", "حمام، داستان، چراغ‌خاموش نزدیک ساعت نه"]
				].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 rounded-lg bg-bg px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-16 shrink-0 font-medium text-sage",
						children: t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d })]
				}, t))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "چه دیدید؟"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3 flex flex-col gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!text.trim()) return;
						addJournal({
							author: me,
							kind: "parvaz",
							text: text.trim()
						});
						setText("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: text,
						onChange: (e) => setText(e.target.value),
						rows: 3,
						placeholder: "یک مشاهده مشخص، نه قضاوت. مثلاً: موقع خداحافظی گریه کوتاه داشت و بعد با مربی رفت.",
						className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-lg bg-sage py-3 text-sm font-medium text-surface",
						children: "ثبت برای هر دو"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 flex flex-col gap-3",
					children: notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-line pt-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted",
							children: [
								PARENTS[n.author].name,
								" · ",
								n.date
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 leading-relaxed",
							children: n.text
						})]
					}, n.id))
				})
			] })
		]
	});
}
function GrowView() {
	const me = useFamily((s) => s.me);
	const agreements = useFamily((s) => s.agreements);
	const toggleAgreement = useFamily((s) => s.toggleAgreement);
	const addAgreement = useFamily((s) => s.addAgreement);
	const addJournal = useFamily((s) => s.addJournal);
	const journal = useFamily((s) => s.journal);
	const [act, setAct] = (0, import_react.useState)("");
	const [effect, setEffect] = (0, import_react.useState)("");
	const [fix, setFix] = (0, import_react.useState)("");
	const [rule, setRule] = (0, import_react.useState)("");
	const feedbacks = journal.filter((j) => j.kind === "feedback");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "رشد، نه دعوا"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "همراه بی‌طرف اینجاست: مسئله را مشخص کنید، اثرش روی پرواز را بگویید، راه‌حل و زمان بررسی بگذارید."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2",
				children: [
					"جلوی پرواز از هم بد نگویید؛ او مترجم سکوت‌های شماست.",
					"نود درصد خوب را به خاطر ده درصد سخت دور نریزید — و همان ده درصد را هم پنهان نکنید.",
					"زیبایی این زندگی در نحوه روبه‌رو شدن با مشکل است، نه در نبودن مشکل."
				].map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed",
					children: line
				}, line))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "انتقاد محترمانه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: "سه خانه را پر کنید. جمله آماده می‌شود و برای هر دو ذخیره می‌گردد."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3 flex flex-col gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!act.trim() || !effect.trim() || !fix.trim()) return;
						const text = `وقتی «${act.trim()}» پیش می‌آید، روی پرواز این اثر را دارد: ${effect.trim()} پیشنهاد: ${fix.trim()} بررسی در یک هفته.`;
						addJournal({
							author: me,
							kind: "feedback",
							text
						});
						setAct("");
						setEffect("");
						setFix("");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: act,
							onChange: (e) => setAct(e.target.value),
							placeholder: "رفتار مشخص",
							className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: effect,
							onChange: (e) => setEffect(e.target.value),
							placeholder: "اثر روی پرواز",
							className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: fix,
							onChange: (e) => setFix(e.target.value),
							placeholder: "راه‌حل و زمان",
							className: "rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-lg bg-ink py-3 text-sm font-medium text-surface",
							children: "ثبت محترمانه"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 flex flex-col gap-3",
					children: feedbacks.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm leading-relaxed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								PARENTS[n.author].name,
								" · ",
								n.date
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: n.text
						})]
					}, n.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "قرارهای جاری"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2",
					children: agreements.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => toggleAgreement(a.id),
						className: "flex w-full items-start gap-3 py-2 text-right text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-0.5 size-4 shrink-0 rounded border ${a.on ? "border-sage bg-sage" : "border-line"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: a.on ? "" : "text-muted",
							children: a.text
						})]
					}) }, a.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-2 flex gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						if (!rule.trim()) return;
						addAgreement(rule.trim());
						setRule("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: rule,
						onChange: (e) => setRule(e.target.value),
						placeholder: "قرار تازه",
						className: "flex-1 rounded-lg border border-line bg-bg px-3 py-3 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-lg bg-sage px-4 text-sm text-surface",
						children: "افزودن"
					})]
				})
			] })
		]
	});
}
function Home() {
	(0, import_react.useEffect)(() => {
		Promise.resolve(useFamily.persist.rehydrate());
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Companion, {});
}
//#endregion
export { Home as component };
