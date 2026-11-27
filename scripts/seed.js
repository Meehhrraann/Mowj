// Create an admin record only when DB is configured. Run: npm run seed
import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import Admin from '../models/Admin.js';
const uri=process.env.MONGODB_URI;const email=process.env.ADMIN_EMAIL;const password=process.env.ADMIN_PASSWORD;
if(!uri||!email||!password){console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD');process.exit(1)}
await mongoose.connect(uri);const passwordHash=await bcrypt.hash(password,12);await Admin.updateOne({email},{email,passwordHash,role:'admin'},{upsert:true});console.log('Admin seeded');await mongoose.disconnect();
