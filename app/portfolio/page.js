"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Header } from "@/components/site";
import PortfolioVideos from "@/components/PortfolioVideos";

function normalizeText(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function PortfolioPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("همه");
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch("/api/videos");

        if (!res.ok) {
          throw new Error("Failed to fetch videos");
        }

        const data = await res.json();

        const videoList = Array.isArray(data) ? data : Array.isArray(data?.videos) ? data.videos : Array.isArray(data?.data) ? data.data : [];

        setVideos(videoList);
      } catch (error) {
        console.error("Videos loading error:", error);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
  }, []);

  // Build categories from real database videos
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(videos.map((video) => video.category?.trim()).filter(Boolean))];

    return ["همه", ...uniqueCategories];
  }, [videos]);

  // Search and category filtering
  const filteredVideos = useMemo(() => {
    const normalizedQuery = normalizeText(query);

    return videos.filter((video) => {
      const matchesCategory = filter === "همه" || video.category === filter;

      const searchableText = normalizeText(`${video.title || ""} ${video.description || ""} ${video.category || ""}`);

      const matchesSearch = !normalizedQuery || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [videos, filter, query]);

  return (
    <>
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 md:px-5">
        <div className="relative">
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-40 right-0 h-96 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

          {/* Header */}
          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div>
              <h1 className="mt-3 text-3xl font-bold md:text-4xl">نمونه‌کارهای ما</h1>

              <p className="mt-3 text-slate-400">آرشیو نمونه‌های ویدیویی موج</p>
            </div>

            {/* Search */}
            <div className="w-full md:max-w-sm">
              <label className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <Search size={18} className="shrink-0 text-slate-400" />

                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجوی نمونه‌کار..."
                  className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
                />

                {query && (
                  <button type="button" onClick={() => setQuery("")} className="text-slate-400 transition hover:text-white" aria-label="پاک کردن جستجو">
                    ✕
                  </button>
                )}
              </label>
              {!loading && videos.length > 0 && (
                <div className="my-7 flex flex-wrap justify-center gap-2 md:justify-start">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setFilter(category)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        filter === category ? "border-violet-400 bg-violet-700 text-white" : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Category filters */}
        </div>

        {/* Actual filtered database videos */}
        <PortfolioVideos videos={filteredVideos} loading={loading} />

        {/* No search results */}
        {!loading && videos.length > 0 && filteredVideos.length === 0 && (
          <div className="mt-8 rounded-2xl border border-purple-500/20 bg-purple-950/20 p-12 text-center text-neutral-400">نمونه‌کاری با این مشخصات پیدا نشد.</div>
        )}
      </main>
    </>
  );
}
