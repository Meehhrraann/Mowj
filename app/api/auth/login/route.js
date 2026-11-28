
import { NextResponse } from "next/server";
import { createSession, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      email.length > 200 ||
      password.length > 200
    ) {
      return NextResponse.json(
        { error: "اطلاعات ورود معتبر نیست." },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.error("ADMIN_EMAIL or ADMIN_PASSWORD is missing");
      return NextResponse.json(
        { error: "تنظیمات ورود ادمین انجام نشده است." },
        { status: 500 }
      );
    }

    if (
      email.trim().toLowerCase() !== adminEmail.trim().toLowerCase() ||
      password !== adminPassword
    ) {
      return NextResponse.json(
        { error: "ایمیل یا رمز عبور اشتباه است." },
        { status: 401 }
      );
    }

    const admin = {
      _id: "vercel-admin",
      email: adminEmail.trim().toLowerCase(),
    };

    const token = await createSession(admin);

    const res = NextResponse.json({ ok: true });

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 28800,
    });

    return res;
  } catch (e) {
    console.error("login", e);
    return NextResponse.json(
      { error: "ورود در حال حاضر ممکن نیست." },
      { status: 500 }
    );
  }
}
