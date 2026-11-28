import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const uri = process.env.MONGODB_URI,
  email = process.env.ADMIN_EMAIL?.trim().toLowerCase(),
  password = process.env.ADMIN_PASSWORD;
if (!uri || !email || !password) {
  console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD");
  process.exit(1);
}
if (password.length < 6) {
  console.error("ADMIN_PASSWORD should be 6+ characters");
  process.exit(1);
}
await mongoose.connect(uri);
const schema = new mongoose.Schema({ email: { type: String, unique: true }, passwordHash: String, role: String }, { timestamps: true }),
  Admin = mongoose.models.Admin || mongoose.model("Admin", schema);
await Admin.updateOne({ email }, { email, passwordHash: await bcrypt.hash(password, 12), role: "admin" }, { upsert: true });
console.log("Admin seeded");
await mongoose.disconnect();
