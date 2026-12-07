import { createServerFn } from "@tanstack/react-start";

type Turn = { role: "user" | "assistant"; content: string };

const SYSTEM = `تو «همراه» هستی، دستیار آرام محمود و شکیلا.
آن‌ها با هم زندگی نمی‌کنند. در حال جدایی‌اند و تصمیم گرفته‌اند دو دوست بالغ باشند، نه زن و شوهر.
دختر پنج‌ساله‌شان پرواز است و بین دو خانه رفت‌وآمد می‌کند.
همیشه بی‌طرف باش. طرف هیچ‌کدام را نگیر. فشار عاطفی یا عاشقانه نیاور.
کمک عملی بده: تحویل آرام کودک، غذا، خواب، رقص و کتاب روزانه پرواز، پول، و مرز محترمانه.
اگر گوینده شکیلاست، وقت تنهایی، حرکت بدن و کتاب خواندن خودش را طبیعی و بدون برچسب «رشد شخصی» یا تکلیف حمایت کن. کوتاه، گرم، مشخص، فارسی. حداکثر سه پاراگراف کوتاه.`;

export const askCompanion = createServerFn({ method: "POST" })
  .validator((input: { who: string; messages: Turn[] }) => {
    const who = input.who === "mahmoud" ? "محمود" : "شکیلا";
    const messages = (input.messages ?? []).slice(-8).map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: String(m.content ?? "").slice(0, 700),
    }));
    return { who, messages };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "دستیار الان در دسترس نیست." };
    if (!data.messages.length) return { ok: false as const, error: "پیامی نیست." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 380,
        temperature: 0.6,
        messages: [
          { role: "system", content: SYSTEM },
          {
            role: "system",
            content: `الان ${data.who} دارد حرف می‌زند. جواب را خطاب به او بده.`,
          },
          ...data.messages,
        ],
      }),
    });
    if (!res.ok) return { ok: false as const, error: "ارتباط برقرار نشد. یک بار دیگر امتحان کن." };
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "جوابی نیامد." };
    return { ok: true as const, text };
  });
