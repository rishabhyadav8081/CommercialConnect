import bcrypt from "bcryptjs";
import { createToken } from "../middleware/authMiddleware.js";
import { findAdminByEmail } from "../models/authModel.js";

// Kept for compatibility with existing admin clients. New clients use /api/auth/login.
export async function adminLogin(req, res) {
  const admin = await findAdminByEmail(
    String(req.body.email || "").toLowerCase(),
  );
  const passwordIsValid =
    admin &&
    bcrypt.compareSync(String(req.body.password || ""), admin.password_hash);

  if (!passwordIsValid)
    return res.status(401).json({ message: "Incorrect email or password" });
  res.json({
    token: createToken(admin, "admin"),
    admin: { email: admin.email },
  });
}
