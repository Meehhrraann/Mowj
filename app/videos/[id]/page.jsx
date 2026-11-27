import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Video from "@/models/Video";
import { Header, PortfolioCards } from "@/components/site";

import AparatPlayer from "@/components/AparatPlayer";
import { ArrowDownLeftIcon, ArrowLeft } from "lucide-react";

export default async function VideoDetailPage({ params }) {
  const { id } = await params;

  try {
    await connectDB();

    const video = await Video.findOne({
      _id: id,
      published: true,
    }).lean();

    if (!video) {
      notFound();
    }

    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#070817] px-4 py-12 text-white">
          <div className="mx-auto max-w-3xl">
            {/* Back to portfolio */}
            <a href="/#portfolio" className="mb-8 inline-flex items-center gap-2 text-sm text-purple-100 justify-end  w-full transition hover:text-white">
              بازگشت به نمونه کارها
              <ArrowLeft />
            </a>

            {/* Video player */}
            <div className="overflow-hidden rounded-2xl border border-purple-500/20 bg-black shadow-[0_10px_50px_rgba(139,92,246,0.12)]">
              <AparatPlayer videoId={video.videoId} title={video.title} />
            </div>

            {/* Video title */}
            <h1 className="mt-5 mb-4 text-xl font-bold leading-relaxed sm:text-2xl">{video.title}</h1>

            {/* Category */}
            {video.category && (
              <div className="mt-6">
                <span className="inline-block rounded-lg border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">{video.category}</span>
              </div>
            )}

            {/* Full description */}
            <section className="mt-8 rounded-2xl border border-purple-500/20 bg-gradient-to-b from-[#201333] to-[#100b19] p-6 sm:p-8">
              <h2 className="mb-5 text-xl font-bold text-white">درباره این پروژه</h2>

              <p className="whitespace-pre-wrap text-base leading-9 text-neutral-300">{video.description || "توضیحی برای این ویدیو ثبت نشده است."}</p>
            </section>
          </div>
        </main>
      </>
    );
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_HTTP_ERROR_FALLBACK")) {
      throw error;
    }

    console.error("Video page error:", error);
    notFound();
  }
}
