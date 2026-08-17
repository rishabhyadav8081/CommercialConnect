import { Router } from "express";
import {
  getPublicProperty,
  listPublicProperties,
} from "../controllers/propertyController.js";
const router = Router();
router.get("/", listPublicProperties);
router.get("/:id", getPublicProperty);
export default router;
