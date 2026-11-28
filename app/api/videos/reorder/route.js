import { connectDB } from "@/lib/mongodb";
import Video from "@/models/Video";

export async function PATCH(request) {
  try {
    await connectDB();

    const { videos } = await request.json();

    if (!Array.isArray(videos)) {
      return Response.json({ error: "Invalid videos list" }, { status: 400 });
    }

    await Promise.all(videos.map(({ id, order }) => Video.findByIdAndUpdate(id, { order })));

    return Response.json({
      success: true,
      message: "Video order updated",
    });
  } catch (error) {
    console.error(error);

    return Response.json({ error: "Failed to update video order" }, { status: 500 });
  }
}
