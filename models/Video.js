import mongoose from "mongoose";

const VideoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    embedCode: { type: String, required: true },
    videoId: { type: String, required: true },
    coverUrl: { type: String, default: "" },
    category: { type: String, default: "عمومی" },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.models.Video || mongoose.model("Video", VideoSchema);
