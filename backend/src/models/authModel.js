import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, default: "" },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user"], default: "user", immutable: true },
  },
  { timestamps: true },
);
const Admin = mongoose.model("Admin", adminSchema);
const User = mongoose.model("User", userSchema);

const mapAuth = (document) =>
  document
    ? {
        id: String(document._id),
        name: document.name,
        email: document.email,
        phone: document.phone,
        role: document.role,
        password_hash: document.passwordHash,
        created_at: document.createdAt,
      }
    : null;
export async function findAdminByEmail(email) {
  return mapAuth(await Admin.findOne({ email }).lean());
}
export async function createAdmin(email, passwordHash) {
  return mapAuth(await Admin.create({ email, passwordHash }));
}
export async function upsertAdmin(email, passwordHash) {
  return mapAuth(
    await Admin.findOneAndUpdate(
      { email },
      { email, passwordHash },
      { new: true, upsert: true, runValidators: true },
    ).lean(),
  );
}
export async function findUserByEmail(email) {
  return mapAuth(await User.findOne({ email }).lean());
}
export async function createUser({ name, email, phone, passwordHash }) {
  return mapAuth(await User.create({ name, email, phone, passwordHash }));
}
export async function findUserProfile(id) {
  return mapAuth(await User.findById(id).lean());
}
export async function updateUserProfile(id, { name, phone }) {
  return mapAuth(
    await User.findByIdAndUpdate(
      id,
      { name, phone },
      { new: true, runValidators: true },
    ).lean(),
  );
}
