import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import Admin from "@/models/Admin";
import { createSession, SESSION_COOKIE } from "@/lib/auth";
export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (typeof email !== "string" || typeof password !== "string" || email.length > 200 || password.length > 200) return NextResponse.json({ error: "اطلاعات ورود معتبر نیست." }, { status: 400 });
    await connectDB();
    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return NextResponse.json({ error: "ایمیل یا رمز عبور اشتباه است." }, { status: 401 });
    const token = await createSession(admin),
      res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 28800 });
    return res;
  } catch (e) {
    console.error("login", e);
    return NextResponse.json({ error: "ورود در حال حاضر ممکن نیست." }, { status: 500 });
  }
}
