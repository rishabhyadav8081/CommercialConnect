import bcrypt from "bcryptjs";
import { upsertAdmin } from "../models/authModel.js";

export async function ensureDefaultAdmin() {
  const email = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "admin123";
  await upsertAdmin(email, bcrypt.hashSync(password, 12));
}
