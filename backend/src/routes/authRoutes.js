import { Router } from "express";
import {
  getProfile,
  login,
  register,
  saveProfile,
} from "../controllers/authController.js";
import { requireUser } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/register", register);
router.post("/login", login);
router.get("/me", requireUser, getProfile);
router.put("/profile", requireUser, saveProfile);
export default router;
