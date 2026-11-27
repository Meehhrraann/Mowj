"use client";
import { useState, useEffect } from "react";
import { Play, Camera, Scissors, Clapperboard, Megaphone, Building2, Send, ChevronDown, ArrowLeft, Menu, X, Film, PackageOpen } from "lucide-react";
import { demoPortfolio, services, plans, faq } from "@/lib/demo";
import { Button, SectionTitle } from "@/components/ui";
import PortfolioVideos from "@/components/PortfolioVideos";
import Image from "next/image";
import Link from "next/link";
const icons = { camera: Camera, megaphone: Megaphone, scissors: Scissors, clapper: Clapperboard, building: Building2 };

// import { Menu, PackageOpen } from "lucide-react";
// import { Button } from "@/components/ui/Button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const nav = [
    ["خانه", "/"],
    ["نمونه‌کارها", "/portfolio"],
    ["خدمات", "/#services"],
    ["تعرفه‌ها", "/#plans"],
    ["سوالات", "/#faq"],
    ["تماس", "/#contact"],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#08091a]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center text-2xl font-black text-violet-300">
          <Image src="/assets/reference-crops/logo.png" height={50} width={50} alt="logo" />
          <span>مـوج</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden gap-6 text-sm text-slate-300 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href + label} href={href} className="transition hover:text-violet-300">
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop order button */}
        <div className="hidden sm:block">
          <Button href="/order">
            ثبت سفارش
            <PackageOpen size={17} className="mr-2" />
          </Button>
        </div>

        {/* Mobile menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="باز کردن منو"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-300 transition hover:bg-violet-500/20"
                >
                  <Menu size={22} />
                </button>
              }
            />

            <SheetContent side="right" dir="rtl" className="!z-[99999] !w-[85vw] !max-w-[340px] border-l border-violet-500/20 bg-[#08091a] p-0 text-white">
              {/* <div className="h-12"> </div> */}
              {/* Background glow */}
              <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[100px]" />

              {/* Header */}
              <div className="relative flex items-center border-b border-white/5 px-5 py-6">
                <div className="flex items-center gap-2">
                  <Image src="/assets/reference-crops/logo.png" width={40} height={40} alt="logo" />
                  <div>
                    <p className="text-lg font-black text-violet-300">مـوج</p>
                    <p className="text-[10px] text-slate-500">استودیو تولید محتوای ویدیویی</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="relative mt-5 flex flex-col px-4">
                {nav.map(([label, href]) => (
                  <Link key={href + label} href={href} className="border-b border-white/[0.04] px-4 py-4 text-sm text-slate-300 transition hover:bg-violet-500/[0.07] hover:text-violet-300">
                    {label}
                  </Link>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="absolute bottom-0 left-0 right-0 border-t border-violet-500/10 bg-gradient-to-t from-[#130c25] to-[#08091a] p-5">
                <p className="mb-3 text-xs text-slate-400">ایده‌ای برای تولید محتوا دارید؟</p>

                <Link
                  href="/order"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-gradient-to-r from-violet-700 to-purple-600 px-4 py-3.5 text-sm font-bold text-white shadow-[0_0_25px_rgba(139,92,246,0.2)] transition hover:brightness-110"
                >
                  ثبت سفارش
                  <PackageOpen size={18} />
                </Link>

                <p className="mt-4 text-center text-[10px] text-slate-600">موج · تولید محتوای حرفه‌ای</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
function PortfolioCards({ items = demoPortfolio }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 ">
        {items.map((p) => (
          <article key={p.id} className="group rounded-2xl overflow-hidden border border-violet-500/20 bg-slate-900/60 hover:border-violet-400/60 transition">
            <button onClick={() => setActive(p)} className="relative block w-full text-right">
              <img src={p.cover} alt={p.title} className="aspect-video w-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-black/20 group-hover:bg-black/40">
                <span className="rounded-full bg-violet-600 p-4">
                  <Play fill="white" size={20} />
                </span>
              </span>
            </button>
            <div className="p-4 flex justify-between gap-4">
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-xs text-slate-400 mt-2">{p.category} · نمونه نمایشی</p>
              </div>
              <span className="text-xs text-slate-400" dir="ltr">
                {p.duration}
              </span>
            </div>
          </article>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-50 bg-black/90 p-4 grid place-items-center" onClick={() => setActive(null)}>
          <div className="w-full max-w-3xl rounded-2xl border border-violet-400/30 bg-[#101127] p-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActive(null)} className="mb-3 text-sm text-violet-200">
              بستن ×
            </button>
            <img src={active.cover} alt={active.title} className="w-full rounded-xl" />
            <p className="mt-3 font-bold">{active.title}</p>
            <p className="text-sm text-slate-400 mt-2">{active.desc}</p>
            <p className="text-xs text-amber-300 mt-3">این نمونه تصویری فعلاً placeholder است و فایل ویدیوی واقعی به آن متصل نشده.</p>
          </div>
        </div>
      )}
    </>
  );
}
function Portfolio() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch("/api/videos");

        if (!res.ok) throw new Error("Failed to fetch videos");

        const data = await res.json();

        const videoList = Array.isArray(data) ? data : data.videos || data.data || [];

        const publishedVideos = videoList
          .filter((video) => video.isPublished !== false)
          .sort((a, b) => {
            const dateA = new Date(a.createdAt || 0).getTime();
            const dateB = new Date(b.createdAt || 0).getTime();
            return dateB - dateA;
          })
          .slice(0, 3);

        setVideos(publishedVideos);
      } catch (error) {
        console.error("Portfolio videos error:", error);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
  }, []);

  return (
    <section id="portfolio" className="py-14 md:py-16">
      <SectionTitle title="نمونه‌کارهای منتخب" subtitle="روایت‌های تصویری ساخته‌شده در استودیو موج" />

      {loading ? (
        <div className="py-16 text-center text-slate-400">در حال بارگذاری نمونه‌کارها...</div>
      ) : videos.length > 0 ? (
        <PortfolioVideos videos={videos} />
      ) : (
        <div className="py-16 text-center text-slate-400">هنوز نمونه‌کاری منتشر نشده است.</div>
      )}

      <div className="mt-7 text-center">
        <Button href="/portfolio" variant="outline">
          دیدن همه نمونه‌کارها
          <ArrowLeft className="mr-2" size={16} />
        </Button>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-14">
      <SectionTitle title="خدمات ما" />
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {services.map(([icon, title, desc]) => {
          let I = icons[icon] || Camera;
          return (
            <div key={title} className="rounded-2xl border border-violet-500/15 bg-white/[.035] p-5 text-center hover:bg-violet-500/10">
              <I className="mx-auto text-violet-400" size={30} />
              <h3 className="font-semibold mt-4 text-sm">{title}</h3>
              <p className="text-xs text-slate-400 mt-2 leading-6">{desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Process() {
  let steps = ["ثبت درخواست", "بررسی نیاز مشتری", "ارائه پیشنهاد و قیمت", "شروع تولید", "تحویل پروژه"];
  const persianNumbers = ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰"];
  return (
    <div className="relative">
      {/* خط اتصال فقط در دسکتاپ */}
      <div className="absolute top-6 right-10 left-10 hidden h-[2px] bg-gradient-to-l from-violet-500/20 via-violet-500/70 to-violet-500/20 lg:block" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
        {/* Mobile left purple glow */}
        <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[400px] w-40 bg-gradient-to-r from-violet-600/20 via-purple-500/10 to-transparent blur-3xl lg:hidden" />
        {steps.map((s, i) => (
          <div key={i} className="relative  z-10 flex items-center gap-4 lg:w-29 lg:shrink-0 lg:flex-col lg:text-center">
            {/* دایره */}
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-violet-400/30 bg-[#070817] font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.15)]">
              {persianNumbers[i]}
            </div>

            {/* متن */}
            <p className="text-sm leading-7 lg:mt-3">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function Plans() {
  return (
    <section id="plans" className="scroll-mt-24 py-14 mt-10">
      <SectionTitle title="پلن‌های ما" />
      <div className="grid md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <article key={p.title} className={`overflow-hidden rounded-2xl border ${p.featured ? "border-violet-400 shadow-glow" : "border-white/10"} bg-slate-900/70`}>
            <img src={p.cover} alt="" className="h-40 w-full object-cover" />
            <div className="p-5 flex flex-col">
              <h3 className="font-bold">
                {p.title}
                {p.featured && (
                  <span className="mr-2 text-xs text-violet-300 bg-violet-950 px-2 rounded-full">
                    <span className="text-yellow-500">★</span> محبوب
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{p.desc}</p>
              <div className="flex justify-between items-center">
                <p className="mt-4 text-sm font-semibold text-violet-200">{p.price}</p>
                <Button href="/order" variant="outline" className="mt-4 bg-violet-500 rounded-lg px-2 w-fit py-1 self-end ">
                  ثبت سفارش
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-24 py-14">
      <SectionTitle title="سوالات پرتکرار" />
      <div className="w-full rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-950/90 via-[#16112e] to-[#090b20] p-4 md:p-7 shadow-glow">
        <div className="space-y-3">
          {faq.map(([q, a], i) => (
            <div key={q} className="rounded-xl border border-white/10 bg-black/20">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-right text-sm md:text-base">
                <span>{q}</span>
                <ChevronDown className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="px-4 pb-4 text-sm text-slate-400 leading-7">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-violet-500/20 bg-gradient-to-r from-[#070817] via-[#1b1030] to-[#070817] py-4">
      <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400">
        <span className="font-black items-center flex text-violet-300">
          <Image src="/assets/reference-crops/logo.png" height={30} width={30} alt="logo" />
          <p>مـوج</p>
        </span>

        <span className="text-violet-500/50">|</span>

        <span>تولید محتوای ویدیویی حرفه‌ای</span>

        <span className="text-violet-500/50">|</span>

        <span>© تمامی حقوق محفوظ است.</span>
      </div>
    </footer>
  );
}
export default function Home() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden">
        <div className="wave right-[-10%] top-20 w-[600px] h-[500px]" />
        <div className="mx-auto max-w-6xl px-4 md:px-5 ">
          <section className="min-h-[480px] flex flex-col md:flex-row items-center mt-14 py-12 md:py-16">
            <div className="flex-1">
              <p className="text-violet-300 font-semibold mb-4">استودیو تولید محتوای موج</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.7]">
                موج، جایی برای <span className="text-violet-400">ساخت ایده‌های ویدیویی</span>
              </h1>
              <p className="mt-5 text-slate-300 leading-8 max-w-xl">از ایده تا اجرا، همراه شما در تولید محتوای خلاقانه و حرفه‌ای.</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Button href="/order">ثبت سفارش</Button>
                <Button href="/portfolio" variant="outline">
                  مشاهده نمونه‌کارها <Play size={14} className="mr-2" />
                </Button>
              </div>
            </div>
            <div className="flex-1 relative w-full">
              <img
                src="/assets/reference-crops/hero-camera-studio.png"
                alt="فضای استودیوی فیلم‌برداری"
                className="w-full rounded-3xl border border-violet-400/20 shadow-glow object-cover aspect-[4/3]"
              />
            </div>
          </section>
          <Portfolio />
          <Services />
          <Process />
          <Plans />
          <FAQ />
          <div className="mt-10" />
          <SectionTitle title="تماس با ما" />
          <section className="my-10 rounded-2xl border flex flex-col gap-5 border-violet-400/20 bg-gradient-to-r from-violet-950 via-[#17112f] to-[#0b1025] px-5 py-6 md:px-8 md:py-7">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <h2 className="text-xl md:text-2xl font-bold">ایده‌ای برای ساخت دارید؟</h2>
                <p className="mt-2 text-sm text-slate-300">
                  میتونید از طریق پشتیبان پیام رسان{" "}
                  <Link href={"https://ble.ir/balatar_poshtiban"} className="text-violet-500">
                    « بلــه »
                  </Link>{" "}
                  یا بخش ثبت سفارش یک خلاصه کوتاه برای ما بفرستید تا با شما در ارتباط باشیم.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Link href={"https://ble.ir/balatar_poshtiban"} className="flex  gap-2 text-sm items-end">
                <p>پشتیبان بـله</p>
                <Image alt="bale" height={30} width={30} src="/assets/reference-crops/bale.png" />{" "}
              </Link>
              <Button className=" flex items-center px-2 rounded-full text-sm font-semibold transition bg-gradient-to-r from-violet-700 to-purple-500 hover:brightness-110 shadow-glow" href="/order">
                شروع سفارش <PackageOpen size={17} className="mr-2" />
              </Button>
            </div>
          </section>
          <Footer />
        </div>
      </main>
    </>
  );
}
export { PortfolioCards };
