/**
 * Run from website folder: npx tsx scripts/seed-admin.ts
 * Creates default admin user in MongoDB (admin_users collection).
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/hospital_management";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@hospital.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_NAME = process.env.ADMIN_NAME || "System Admin";

const AdminSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, lowercase: true },
    password: String,
  },
  { timestamps: true, collection: "admin_users" }
);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

  const existing = await Admin.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    console.log("Admin user already exists:", ADMIN_EMAIL);
    await mongoose.disconnect();
    return;
  }

  const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await Admin.create({
    name: ADMIN_NAME,
    email: ADMIN_EMAIL,
    password: hashed,
  });

  console.log("Admin user created successfully!");
  console.log("Email:", ADMIN_EMAIL);
  console.log("Password:", ADMIN_PASSWORD);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
