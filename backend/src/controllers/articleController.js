import {
  countArticles,
  createArticle,
  deleteArticle,
  findArticleById,
  findArticles,
  findPublishedArticleBySlug,
  findPublishedArticles,
  slugExists,
  updateArticle,
} from "../models/articleModel.js";
import { findPropertyById } from "../models/propertyModel.js";
import { normalizeImageUrl } from "../utils/imageUrl.js";

function cleanArticle(body) {
  const title = String(body.title || "").trim();
  const slug = String(body.slug || title)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const sections = (Array.isArray(body.sections) ? body.sections : [])
    .map((section) => [
      String(section[0] || section.title || "").trim(),
      String(section[1] || section.body || "").trim(),
    ])
    .filter(([heading, content]) => heading && content);
  return {
    slug,
    title,
    category: String(body.category || "Property insights").trim(),
    author: String(body.author || "Commercial Connect Editorial").trim(),
    excerpt: String(body.excerpt || "").trim(),
    intro: String(body.intro || "").trim(),
    coverImage: normalizeImageUrl(body.image || body.coverImage),
    propertyId: String(body.propertyId || "").trim(),
    sections,
    readTime: String(body.read || body.readTime || "5 min read").trim(),
    status: body.status === "published" ? "published" : "draft",
  };
}
const isInvalid = (article) =>
  !article.title ||
  !article.slug ||
  !article.excerpt ||
  !article.intro ||
  !article.sections.length;

async function usePropertyCoverImages(articles) {
  const propertyIds = [
    ...new Set(articles.map((article) => article.propertyId).filter(Boolean)),
  ];
  const properties = await Promise.all(
    propertyIds.map((id) => findPropertyById(id)),
  );
  const imageByPropertyId = new Map(
    properties
      .filter(Boolean)
      .map((property) => [property.id, property.images?.[0]]),
  );
  return articles.map((article) => ({
    ...article,
    image: imageByPropertyId.get(article.propertyId) || article.image,
  }));
}

export async function listPublishedArticles(req, res) {
  const articles = await findPublishedArticles({
    propertyId: String(req.query.propertyId || "").trim(),
  });
  res.json(await usePropertyCoverImages(articles));
}

export async function getPublishedArticle(req, res) {
  const article = await findPublishedArticleBySlug(req.params.slug);
  if (!article)
    return res.status(404).json({ message: "Article not found" });
  const [articleWithPropertyImage] = await usePropertyCoverImages([article]);
  res.json(articleWithPropertyImage);
}
export const listAdminArticles = async (_req, res) =>
  res.json(await findArticles());
export async function createAdminArticle(req, res) {
  const article = cleanArticle(req.body);
  if (isInvalid(article))
    return res.status(400).json({
      message:
        "Title, excerpt, introduction, and at least one complete section are required.",
    });
  if (await slugExists(article.slug))
    return res
      .status(409)
      .json({ message: "This article slug is already in use." });
  res.status(201).json(await createArticle(article));
}
export async function updateAdminArticle(req, res) {
  const article = cleanArticle(req.body);
  if (isInvalid(article))
    return res.status(400).json({
      message:
        "Complete all required article fields and add at least one section.",
    });
  const existing = await findArticleById(req.params.id);
  if (!existing) return res.status(404).json({ message: "Article not found" });
  try {
    res.json(await updateArticle(req.params.id, article, existing));
  } catch (error) {
    if (String(error.message).includes("UNIQUE"))
      return res
        .status(409)
        .json({ message: "This article slug is already in use." });
    throw error;
  }
}
export async function removeAdminArticle(req, res) {
  await deleteArticle(req.params.id);
  res.status(204).end();
}
export { countArticles };
