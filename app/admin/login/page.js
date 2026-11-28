"use client";
import { useState } from "react";
import Link from "next/link";
export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }),
        d = await r.json();
      if (!r.ok) throw Error(d.error);
      location.href = "/admin";
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="min-h-screen grid place-items-center bg-grid p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-violet-400/20 bg-slate-900/80 p-7">
        <Link  href="/" className="text-violet-300">
          ← بازگشت به سایت
        </Link >
        <h1 className="mt-5 text-2xl font-bold">ورود مدیریت</h1>
        <label className="mt-5 block text-sm">
          ایمیل
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3" />
        </label>
        <label className="mt-4 block text-sm">
          رمز عبور
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3"
          />
        </label>
        {error && <p className="mt-4 text-sm text-rose-300">{error}</p>}
        <button disabled={busy} className="mt-5 w-full rounded-full bg-violet-700 p-3 disabled:opacity-50">
          {busy ? "در حال ورود..." : "ورود"}
        </button>
      </form>
    </main>
  );
}
