import bcrypt from "bcryptjs";
import { createToken } from "../middleware/authMiddleware.js";
import {
  createUser,
  findAdminByEmail,
  findUserByEmail,
  findUserProfile,
  updateUserProfile,
} from "../models/authModel.js";

export async function register(req, res) {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "")
    .trim()
    .toLowerCase();
  const phone = String(req.body.phone || "").replace(/\D/g, "");
  const password = String(req.body.password || "");
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8)
    return res.status(400).json({
      message:
        "Enter a valid name, email, and password of at least 8 characters.",
    });
  if (phone && !/^\d{10}$/.test(phone))
    return res
      .status(400)
      .json({ message: "Phone number must contain 10 digits." });
  if (await findUserByEmail(email))
    return res
      .status(409)
      .json({ message: "An account with this email already exists." });
  const user = await createUser({
    name,
    email,
    phone,
    passwordHash: bcrypt.hashSync(password, 12),
  });
  res.status(201).json({ token: createToken(user, "user"), user });
}

export async function login(req, res) {
  const email = String(req.body.email || "")
    .trim()
    .toLowerCase();
  const password = String(req.body.password || "");
  const user = await findUserByEmail(email);
  if (user && bcrypt.compareSync(password, user.password_hash))
    return res.json({
      token: createToken(user, "user"),
      account: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: "user",
      },
    });
  const admin = await findAdminByEmail(email);
  if (admin && bcrypt.compareSync(password, admin.password_hash))
    return res.json({
      token: createToken(admin, "admin"),
      account: { id: admin.id, email: admin.email, role: "admin" },
    });
  res.status(401).json({ message: "Incorrect email or password" });
}

export async function getProfile(req, res) {
  const user = await findUserProfile(req.user.id);
  user
    ? res.json(user)
    : res.status(404).json({ message: "Account not found" });
}

export async function saveProfile(req, res) {
  const name = String(req.body.name || "").trim();
  const phone = String(req.body.phone || "").replace(/\D/g, "");
  if (name.length < 2 || (phone && !/^\d{10}$/.test(phone)))
    return res
      .status(400)
      .json({ message: "Enter a valid name and 10-digit phone number." });
  res.json(await updateUserProfile(req.user.id, { name, phone }));
}
