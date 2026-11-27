import { connectDB } from "@/lib/mongodb";
import Video from "@/models/Video";

export async function PATCH(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();

    const allowedFields = ["title", "description", "category", "coverUrl", "published", "order"];

    const update = {};

    for (const field of allowedFields) {
      if (field in body) update[field] = body[field];
    }

    const video = await Video.findByIdAndUpdate(id, update, { new: true, runValidators: true });

    if (!video) {
      return Response.json({ error: "Video not found" }, { status: 404 });
    }

    return Response.json({ video });
  } catch (error) {
    console.error(error);

    return Response.json({ error: "Failed to update video" }, { status: 500 });
  }
}
