import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Video from "@/models/Video";

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI در فایل .env.local تعریف نشده است");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
}

function extractAparatId(code) {
  const match = code.match(/videohash\/([a-zA-Z0-9_-]+)/);

  return match?.[1] || null;
}

export async function GET() {
  try {
    await connectDB();

    const videos = await Video.find({ published: true }).sort({ order: 1, createdAt: -1 }).lean();

    return NextResponse.json(videos);
  } catch (error) {
    console.error("GET VIDEOS ERROR:", error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { title, description, embedCode, coverUrl, category, order } = body;

    if (!title || !embedCode) {
      return NextResponse.json({ error: "عنوان و کد Embed الزامی است" }, { status: 400 });
    }

    const videoId = extractAparatId(embedCode);

    if (!videoId) {
      return NextResponse.json({ error: "شناسه ویدیو در کد Embed پیدا نشد" }, { status: 400 });
    }

    const video = await Video.create({
      title,
      description,
      embedCode,
      videoId,
      coverUrl,
      category,
      order: Number(order) || 0,
      published: true,
    });

    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    console.error("POST VIDEO ERROR:", error);

    return NextResponse.json({ error: error.message || "خطای سرور" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await connectDB();

    const { id } = await request.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "شناسه نامعتبر است" }, { status: 400 });
    }

    await Video.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE VIDEO ERROR:", error);

    return NextResponse.json({ error: error.message || "خطای حذف" }, { status: 500 });
  }
}

// export async function GET(request) {
//   await connectDB();

//   const { searchParams } = new URL(request.url);
//   const isAdmin = searchParams.get("admin") === "1";

//   const videos = await Video.find(isAdmin ? {} : { published: true }).sort({ order: 1, createdAt: -1 });

//   return Response.json({ videos });
// }
