import jwt from "jsonwebtoken";

const jwtSecret = () =>
  process.env.JWT_SECRET || "development-only-secret-change-me";
export const createToken = (account, role) =>
  jwt.sign({ id: account.id, email: account.email, role }, jwtSecret(), {
    expiresIn: role === "admin" ? "8h" : "7d",
  });

function requireRole(role) {
  return (req, res, next) => {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token)
      return res.status(401).json({
        message: `${role === "admin" ? "Admin" : "User"} login required`,
      });
    try {
      const account = jwt.verify(token, jwtSecret());
      if (account.role !== role)
        return res.status(403).json({
          message:
            role === "admin" ? "Admin access only" : "User access required",
        });
      req[role] = account;
      next();
    } catch {
      res
        .status(401)
        .json({ message: "Session expired. Please log in again." });
    }
  };
}

export const requireAdmin = requireRole("admin");
export const requireUser = requireRole("user");
