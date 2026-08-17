import { Router } from "express";
import {
  getPublishedArticle,
  listPublishedArticles,
} from "../controllers/articleController.js";
const router = Router();
router.get("/", listPublishedArticles);
router.get("/:slug", getPublishedArticle);
export default router;
