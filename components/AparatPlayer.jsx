"use client";

export default function AparatPlayer({ videoId, title = "Video player" }) {
  if (!videoId) return null;

  return (
    <div className="aparat-wrapper relative w-full aspect-video bg-black">
      <iframe
        src={`https://www.aparat.com/video/video/embed/videohash/${encodeURIComponent(videoId)}/vt/frame`}
        title={title}
        className="aparat-iframe absolute inset-0 w-full h-full"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      {/* <div className="bg-red-500 size-12 rounded-full absolute top-2 right-2 opacity-15 "></div> */}
    </div>
  );
}
