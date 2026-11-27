"use client";
import { useState } from "react";
import { Header } from "@/components/site";
export default function Order() {
  const [sent, setSent] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
        d = await r.json();
      if (!r.ok) throw Error(d.error);
      setSent(d.trackingCode);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Header />
      <main className="min-h-[calc(100svh-72px)] flex items-center justify-center bg-grid px-4 py-6 md:py-8">
        <div className="w-full max-w-3xl rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/40 via-slate-900/95 to-slate-950 p-5 md:p-7 shadow-glow">
          <div className="mb-5">
            <p className="text-violet-300 text-sm">شروع همکاری</p>
            <h1 className="text-2xl md:text-3xl font-bold mt-2">ثبت سفارش</h1>
            <p className="text-sm text-slate-400 mt-2">فرم کوتاه زیر را پر کنید تا درباره پروژه شما گفتگو کنیم.</p>
          </div>
          {sent ? (
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-900/20 p-5 text-emerald-300">
              درخواست شما ثبت شد. کد پیگیری: <strong dir="ltr">{sent}</strong>
            </div>
          ) : (
            <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-sm">
                نام
                <input name="customerName" required minLength={2} maxLength={120} className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 p-3" placeholder="نام شما" />
              </label>
              <label className="block text-sm">
                شماره تماس
                <input name="phone" required type="tel" className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 p-3" placeholder="09..." />
              </label>
              <label className="block text-sm">
                نوع خدمات
                <select name="serviceType" required className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 p-3">
                  <option>تیزر تبلیغاتی</option>
                  <option>ویدیوی شبکه اجتماعی</option>
                  <option>تدوین</option>
                  <option>مستند</option>
                  <option>موشن گرافیک</option>
                </select>
              </label>
              <label className="block text-sm">
                بودجه تقریبی
                <input name="budget" maxLength={100} className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 p-3" placeholder="اختیاری" />
              </label>
              <label className="block text-sm sm:col-span-2">
                شرح کوتاه پروژه
                <textarea name="description" maxLength={3000} rows={3} className="mt-2 w-full rounded-xl bg-black/30 border border-white/10 p-3" placeholder="چه ویدیویی نیاز دارید؟" />
              </label>
              {error && <p className="sm:col-span-2 text-sm text-rose-300">{error}</p>}
              <div className="sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500">درخواست شما در دیتابیس ذخیره می‌شود.</p>
                <button disabled={busy} className="w-full sm:w-auto rounded-full bg-gradient-to-r from-violet-700 to-purple-500 px-7 py-3 font-semibold disabled:opacity-50">
                  {busy ? "در حال ارسال..." : "ارسال درخواست"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
