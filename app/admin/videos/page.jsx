"use client";

import { useState } from "react";

export default function AdminVideosPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [embedCode, setEmbedCode] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [category, setCategory] = useState("تبلیغاتی");
  const [order, setOrder] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          embedCode,
          coverUrl,
          category,
          order,
        }),
      });

      const responseText = await res.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("پاسخ سرور JSON معتبر نیست.");
      }

      if (!res.ok) {
        throw new Error(data.error || `خطای سرور: ${res.status}`);
      }

      setMessage("ویدیو با موفقیت ثبت شد!");

      setTitle("");
      setDescription("");
      setEmbedCode("");
      setCoverUrl("");
      setCategory("تبلیغاتی");
      setOrder(0);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-neutral-950 p-5 text-white sm:p-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-3xl font-bold">مدیریت ویدیوها</h1>

        <p className="mb-8 text-neutral-400">افزودن نمونه‌کار جدید از آپارات</p>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-white/10 bg-neutral-900 p-5 sm:p-8">
          <div>
            <label className="mb-2 block">عنوان ویدیو</label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="مثلاً تیزر تبلیغاتی برند"
              className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3 outline-none focus:border-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block">توضیحات</label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="توضیحات پروژه..."
              className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3 outline-none focus:border-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block">کد Embed آپارات</label>

            <textarea
              value={embedCode}
              onChange={(e) => setEmbedCode(e.target.value)}
              required
              rows={5}
              placeholder="کد iframe آپارات را اینجا وارد کن"
              className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3 text-left outline-none focus:border-white/30"
              dir="ltr"
            />
          </div>

          <div>
            <label className="mb-2 block">لینک تصویر کاور (اختیاری)</label>

            <input
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://..."
              dir="ltr"
              className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3 outline-none focus:border-white/30"
            />

            <p className="mt-2 text-xs text-neutral-500">می‌توانی لینک یک تصویر را وارد کنی؛ نیازی به خرید فضای ذخیره‌سازی نیست.</p>
          </div>

          <div>
            <label className="mb-2 block">دسته‌بندی</label>

            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3">
              <option value="تبلیغاتی">تبلیغاتی</option>
              <option value="موزیک ویدیو">موزیک ویدیو</option>
              <option value="صنعتی">صنعتی</option>
              <option value="مستند">مستند</option>
              <option value="عروسی">عروسی</option>
              <option value="عمومی">عمومی</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">ترتیب نمایش</label>

            <input type="number" value={order} onChange={(e) => setOrder(e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-800 p-3" />
          </div>

          <button type="submit" disabled={loading} className="w-full rounded-xl bg-white py-3 font-bold text-black transition hover:bg-neutral-200 disabled:opacity-50">
            {loading ? "در حال ثبت..." : "ثبت و انتشار ویدیو"}
          </button>

          {message && <p className="rounded-xl bg-neutral-800 p-3 text-center">{message}</p>}
        </form>
      </div>
    </main>
  );
}
