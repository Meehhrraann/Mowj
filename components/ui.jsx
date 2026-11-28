import Link from "next/link";

export function Button({ children, href = "#", variant = "primary", ...props }) {
  const cls = variant === "outline" ? "border border-violet-300/30 bg-white/5 hover:bg-white/10" : "bg-gradient-to-r from-violet-700 to-purple-500 hover:brightness-110 shadow-glow";
  return (
    <Link  href={href} className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${cls}`} {...props}>
      {children}
    </Link >
  );
}
export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-7">
      <h2 className="text-xl md:text-2xl font-bold">
        {title}
        <span className="text-violet-500"> ●</span>
      </h2>
      {subtitle && <p className="text-sm text-slate-400 mt-2">{subtitle}</p>}
    </div>
  );
}
