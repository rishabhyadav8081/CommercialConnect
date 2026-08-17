import { Router } from "express";
import {
  createAdminArticle,
  listAdminArticles,
  removeAdminArticle,
  updateAdminArticle,
} from "../controllers/articleController.js";
import { getSummary } from "../controllers/dashboardController.js";
import { adminLogin } from "../controllers/adminAuthController.js";
import {
  changeLeadStatus,
  listLeads,
  removeLead,
} from "../controllers/leadController.js";
import {
  createAdminProperty,
  listAdminProperties,
  removeAdminProperty,
  updateAdminProperty,
} from "../controllers/propertyController.js";
import { downloadPropertyPdf } from "../controllers/propertyPdfController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/login", adminLogin);
router.use(requireAdmin);
router.get("/summary", getSummary);
router.get("/leads", listLeads);
router.patch("/leads/:id", changeLeadStatus);
router.delete("/leads/:id", removeLead);
router.get("/properties", listAdminProperties);
router.get("/properties/:id/pdf", downloadPropertyPdf);
router.post("/properties", createAdminProperty);
router.put("/properties/:id", updateAdminProperty);
router.delete("/properties/:id", removeAdminProperty);
router.get("/articles", listAdminArticles);
router.post("/articles", createAdminArticle);
router.put("/articles/:id", updateAdminArticle);
router.delete("/articles/:id", removeAdminArticle);
export default router;
