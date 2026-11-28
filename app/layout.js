import "./globals.css";

export const metadata = {
  title: "موج | استودیو تولید محتوای ویدیویی",
  description: "ساخت و تولید محتوای ویدیویی حرفه‌ای",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans">{children}</body>
    </html>
  );
}