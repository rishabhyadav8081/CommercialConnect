import { randomUUID } from "node:crypto";
import {
  createProperty,
  countFilteredProperties,
  deleteProperty,
  findProperties,
  findPropertyById,
  updateProperty,
} from "../models/propertyModel.js";
import { normalizeImageUrl } from "../utils/imageUrl.js";

function cleanProperty(body) {
  return {
    id:
      body.id ||
      `${String(body.title || "property")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${randomUUID().slice(0, 6)}`,
    title: String(body.title || "").trim(),
    city: String(body.city || "Lucknow").trim(),
    location: String(body.location || "").trim(),
    reraNumber: String(body.reraNumber || "").trim(),
    possession: String(body.possession || "").trim(),
    category: String(body.category || "Office Space"),
    propertyType: String(body.propertyType || "Commercial Office"),
    intent: String(body.intent || "Buy").trim(),
    price: Number(body.saleprice ?? body.price),
    priceUnit: String(body.salepricein || body.priceUnit || "Lakhs"),
    area: body.Area ? Number(body.Area) : null,
    bhk: String(body.bhk || ""),
    furnishing: String(body.furnishing || "").trim(),
    floor: String(body.floor || "").trim(),
    facing: String(body.facing || "").trim(),
    units: String(body.units || "").trim(),
    status: String(body.status || "Available"),
    listingTag: String(body.listingTag || "").trim(),
    images: (Array.isArray(body.images)
      ? body.images
      : String(body.images || "").split("\n")
    )
      .map(normalizeImageUrl)
      .filter(Boolean),
    description: Array.isArray(body.about)
      ? body.about.join("\n")
      : String(body.description || ""),
    amenities: Array.isArray(body.amenities)
      ? body.amenities
      : String(body.amenities || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
    active: body.active === false ? 0 : 1,
  };
}
const isInvalid = (p) =>
  !p.title || !p.location || !Number.isFinite(p.price);

const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function listPublicProperties(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(
    48,
    Math.max(1, Number.parseInt(req.query.limit, 10) || 12),
  );
  const clauses = [];
  const budgetRanges = {
    "Under ₹1 Cr": [
      { priceUnit: { $regex: "lakh", $options: "i" }, price: { $lt: 100 } },
      { priceUnit: { $regex: "cr", $options: "i" }, price: { $lt: 1 } },
    ],
    "₹1–2 Cr": [
      { priceUnit: { $regex: "lakh", $options: "i" }, price: { $gte: 100, $lte: 200 } },
      { priceUnit: { $regex: "cr", $options: "i" }, price: { $gte: 1, $lte: 2 } },
    ],
    "₹2–5 Cr": [
      { priceUnit: { $regex: "lakh", $options: "i" }, price: { $gte: 200, $lte: 500 } },
      { priceUnit: { $regex: "cr", $options: "i" }, price: { $gte: 2, $lte: 5 } },
    ],
    "₹5 Cr+": [
      { priceUnit: { $regex: "lakh", $options: "i" }, price: { $gt: 500 } },
      { priceUnit: { $regex: "cr", $options: "i" }, price: { $gt: 5 } },
    ],
  };

  if (req.query.category) {
    const value = escapeRegex(req.query.category);
    clauses.push({
      $or: [
        { category: { $regex: value, $options: "i" } },
        { propertyType: { $regex: value, $options: "i" } },
      ],
    });
  }
  if (req.query.search) {
    const value = escapeRegex(req.query.search);
    clauses.push({
      $or: ["title", "city", "location", "propertyType", "bhk"].map((field) => ({
        [field]: { $regex: value, $options: "i" },
      })),
    });
  }
  if (req.query.intent) {
    const value = String(req.query.intent).toLowerCase();
    if (value === "buy") {
      clauses.push({
        $or: [
          { intent: { $regex: "buy", $options: "i" } },
          { intent: "" },
          { intent: { $exists: false } },
        ],
      });
    }
    if (value === "lease") {
      clauses.push({
        $or: [
          { intent: { $regex: "lease", $options: "i" } },
          { category: { $regex: "lease|pre-leased", $options: "i" } },
          { propertyType: { $regex: "lease|pre-leased", $options: "i" } },
          { listingTag: { $regex: "lease|pre-leased", $options: "i" } },
        ],
      });
    }
    if (value === "invest") {
      clauses.push({
        $or: [
          { intent: { $regex: "invest", $options: "i" } },
          { category: { $regex: "pre-leased|investment", $options: "i" } },
          { propertyType: { $regex: "pre-leased|investment", $options: "i" } },
          { listingTag: { $regex: "pre-leased|investment", $options: "i" } },
        ],
      });
    }
  }
  if (budgetRanges[req.query.budget]) {
    clauses.push({ $or: budgetRanges[req.query.budget] });
  }

  const filter = clauses.length ? { $and: clauses } : {};
  const [items, total] = await Promise.all([
    findProperties({ filter, skip: (page - 1) * limit, limit }),
    countFilteredProperties(filter),
  ]);
  res.json({
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
}
export async function getPublicProperty(req, res) {
  const property = await findPropertyById(req.params.id);
  property
    ? res.json(property)
    : res.status(404).json({ message: "Property not found" });
}
export const listAdminProperties = async (_req, res) =>
  res.json(await findProperties({ includeInactive: true }));
export async function createAdminProperty(req, res) {
  const property = cleanProperty(req.body);
  if (isInvalid(property))
    return res
      .status(400)
      .json({ message: "Title, location and valid price are required." });
  res.status(201).json(await createProperty(property));
}
export async function updateAdminProperty(req, res) {
  const property = cleanProperty({ ...req.body, id: req.params.id });
  if (isInvalid(property))
    return res
      .status(400)
      .json({ message: "Title, location and valid price are required." });
  res.json(await updateProperty(req.params.id, property));
}
export async function removeAdminProperty(req, res) {
  await deleteProperty(req.params.id);
  res.status(204).end();
}
