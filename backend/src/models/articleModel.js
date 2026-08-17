import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    body: { type: String, required: true },
  },
  { _id: false },
);
const articleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Property insights" },
    author: { type: String, default: "Commercial Connect Editorial" },
    excerpt: { type: String, required: true },
    intro: { type: String, required: true },
    coverImage: { type: String, default: "" },
    propertyId: { type: String, default: "", index: true },
    sections: { type: [sectionSchema], default: [] },
    readTime: { type: String, default: "5 min read" },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    publishedAt: Date,
  },
  { timestamps: true },
);
const Article = mongoose.model("Article", articleSchema);

export function mapArticle(row) {
  if (!row) return null;
  return {
    id: String(row._id),
    slug: row.slug,
    title: row.title,
    category: row.category,
    author: row.author,
    excerpt: row.excerpt,
    intro: row.intro,
    image: row.coverImage,
    propertyId: row.propertyId || "",
    sections: (row.sections || []).map((section) => [
      section.heading,
      section.body,
    ]),
    read: row.readTime,
    status: row.status,
    date: new Date(row.publishedAt || row.createdAt).toLocaleDateString(
      "en-IN",
      { year: "numeric", month: "long", day: "numeric" },
    ),
    publishedAt: row.publishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
export async function findPublishedArticles({ propertyId } = {}) {
  return (
    await Article.find({
      status: "published",
      ...(propertyId ? { propertyId } : {}),
    })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean()
  ).map(mapArticle);
}
export async function findPublishedArticleBySlug(slug) {
  return mapArticle(
    await Article.findOne({ slug, status: "published" }).lean(),
  );
}
export async function findArticles() {
  return (await Article.find().sort({ createdAt: -1 }).lean()).map(mapArticle);
}
export const findArticleById = (id) => Article.findById(id).lean();
export async function slugExists(slug) {
  return Boolean(await Article.exists({ slug }));
}
const articlePayload = (article) => ({
  slug: article.slug,
  title: article.title,
  category: article.category,
  author: article.author,
  excerpt: article.excerpt,
  intro: article.intro,
  coverImage: article.coverImage,
  propertyId: article.propertyId,
  sections: article.sections.map(([heading, body]) => ({ heading, body })),
  readTime: article.readTime,
  status: article.status,
});
export async function createArticle(article) {
  const document = await Article.create({
    ...articlePayload(article),
    publishedAt: article.status === "published" ? new Date() : null,
  });
  return mapArticle(document.toObject());
}
export async function updateArticle(id, article, existing) {
  return mapArticle(
    await Article.findByIdAndUpdate(
      id,
      {
        ...articlePayload(article),
        publishedAt:
          article.status === "published"
            ? existing.publishedAt || new Date()
            : null,
      },
      { new: true, runValidators: true },
    ).lean(),
  );
}
export const deleteArticle = (id) => Article.findByIdAndDelete(id);
export const countArticles = () => Article.countDocuments();
