import { useEffect, useState } from "react";
import { Eye, FileText, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { api } from "./api";
import PropertyImage from "./PropertyImage";

const EMPTY_ARTICLE = {
  title: "",
  slug: "",
  category: "Buying guide",
  author: "Commercial Connect Editorial",
  excerpt: "",
  intro: "",
  image: "",
  propertyId: "",
  read: "5 min read",
  status: "draft",
  sections: [["", ""]],
};

function ArticleEditor({ article, properties, selectedProperty, onClose, onSaved }) {
  const [form, setForm] = useState(article);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateSection(index, field, value) {
    const sections = form.sections.map((section, sectionIndex) =>
      sectionIndex === index
        ? section.map((item, itemIndex) => (itemIndex === field ? value : item))
        : section,
    );
    update("sections", sections);
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api(form.id ? `/admin/articles/${form.id}` : "/admin/articles", {
        method: form.id ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      onSaved();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[110] overflow-y-auto bg-[#10233f]/75 p-4 backdrop-blur-sm">
      <form
        onSubmit={submit}
        className="mx-auto my-5 max-w-4xl rounded-[28px] bg-white p-6 shadow-2xl sm:p-9"
      >
        <header className="flex items-start justify-between gap-5 border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#2563EB]">
              Editorial workspace
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              {form.id ? "Edit article" : "Create article"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100"
          >
            <X size={18} />
          </button>
        </header>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="field-label sm:col-span-2">
            Article title
            <input
              required
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              className="field-input"
            />
          </label>
          <label className="field-label">
            URL slug
            <input
              value={form.slug}
              onChange={(event) => update("slug", event.target.value)}
              className="field-input"
              placeholder="Generated from title if empty"
            />
          </label>
          <label className="field-label">
            Category
            <input
              required
              value={form.category}
              onChange={(event) => update("category", event.target.value)}
              className="field-input"
            />
          </label>
          <label className="field-label sm:col-span-2">
            Attach to property listing (SEO)
            <select
              value={form.propertyId || ""}
              onChange={(event) => update("propertyId", event.target.value)}
              className="field-input"
              disabled={Boolean(selectedProperty)}
            >
              <option value="">General article — not attached to a listing</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} — {property.location}
                </option>
              ))}
            </select>
            <span className="font-medium normal-case tracking-normal text-slate-400">
              Published content will also appear inside the selected listing.
            </span>
          </label>
          <label className="field-label">
            Author
            <input
              required
              value={form.author}
              onChange={(event) => update("author", event.target.value)}
              className="field-input"
            />
          </label>
          <label className="field-label">
            Reading time
            <input
              value={form.read}
              onChange={(event) => update("read", event.target.value)}
              className="field-input"
            />
          </label>
          <label className="field-label sm:col-span-2">
            Cover image URL
            <input
              value={form.image}
              onChange={(event) => update("image", event.target.value)}
              className="field-input"
              placeholder="https://..."
              disabled={Boolean(form.propertyId)}
            />
            <span className="font-medium normal-case tracking-normal text-slate-400">
              {form.propertyId
                ? "This article automatically uses the selected property listing’s first image."
                : "General articles use this image as their cover."}
            </span>
            {form.image && (
              <PropertyImage
                src={form.image}
                alt="Cover preview"
                className="mt-2 h-52 w-full rounded-xl bg-slate-100 object-cover"
              />
            )}
          </label>
          <label className="field-label sm:col-span-2">
            Short excerpt
            <textarea
              required
              value={form.excerpt}
              onChange={(event) => update("excerpt", event.target.value)}
              className="field-input min-h-24"
              maxLength="300"
            />
          </label>
          <label className="field-label sm:col-span-2">
            Introduction
            <textarea
              required
              value={form.intro}
              onChange={(event) => update("intro", event.target.value)}
              className="field-input min-h-32"
            />
          </label>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Article sections</h3>
              <p className="mt-1 text-xs text-slate-400">
                Organise the article into clear headings and paragraphs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => update("sections", [...form.sections, ["", ""]])}
              className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold"
            >
              <Plus size={16} /> Add section
            </button>
          </div>
          <div className="mt-5 space-y-4">
            {form.sections.map((section, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Section {index + 1}
                  </span>
                  {form.sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          "sections",
                          form.sections.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        )
                      }
                      className="text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                <input
                  required
                  value={section[0]}
                  onChange={(event) =>
                    updateSection(index, 0, event.target.value)
                  }
                  className="field-input mt-3"
                  placeholder="Section heading"
                />
                <textarea
                  required
                  value={section[1]}
                  onChange={(event) =>
                    updateSection(index, 1, event.target.value)
                  }
                  className="field-input mt-3 min-h-28"
                  placeholder="Section content"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <label className="field-label">
            Publication status
            <select
              value={form.status}
              onChange={(event) => update("status", event.target.value)}
              className="field-input min-w-40"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>
          <div>
            {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
            <button
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white disabled:opacity-60"
            >
              <Save size={18} /> {saving ? "Saving…" : "Save article"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function ArticleManager({
  properties = [],
  selectedProperty = null,
  onBack,
}) {
  const [articles, setArticles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function loadArticles() {
    try {
      setArticles(await api("/admin/articles"));
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(loadArticles, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function removeArticle(article) {
    if (!window.confirm(`Delete “${article.title}”?`)) return;
    await api(`/admin/articles/${article.id}`, { method: "DELETE" });
    loadArticles();
  }

  const visibleArticles = selectedProperty
    ? articles.filter((article) => article.propertyId === selectedProperty.id)
    : articles;

  return (
    <>
      {onBack && (
        <button
          onClick={onBack}
          className="mb-5 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950"
        >
          <X size={16} /> Back to property listings
        </button>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            {selectedProperty
              ? `Articles for ${selectedProperty.title}`
              : "All articles"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {selectedProperty
              ? "Create, edit, publish or delete articles shown on this listing."
              : "Review articles across all property listings."}
          </p>
        </div>
        <button
          onClick={() =>
            setEditing({
              ...structuredClone(EMPTY_ARTICLE),
              propertyId: selectedProperty?.id || "",
            })
          }
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white"
        >
          <Plus size={17} /> New article
        </button>
      </div>
      {error && (
        <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}
      <div className="mt-6 grid gap-4">
        {visibleArticles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
          >
            <PropertyImage
              src={article.image}
              alt=""
              className="h-32 w-full rounded-xl bg-slate-100 object-cover sm:h-24 sm:w-36"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${article.status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
                >
                  {article.status}
                </span>
                <span className="text-xs text-slate-400">
                  {article.category}
                </span>
              </div>
              <h3 className="mt-2 truncate text-lg font-bold">
                {article.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                /{article.slug} · {article.read}
              </p>
              {article.propertyId && (
                <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                  Listing: {properties.find((item) => item.id === article.propertyId)?.title || article.propertyId}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {article.status === "published" && (
                <a
                  href={`/articles/${encodeURIComponent(article.slug)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600"
                  aria-label="View"
                >
                  <Eye size={17} />
                </a>
              )}
              <button
                onClick={() =>
                  setEditing({
                    ...article,
                    sections: article.sections.length
                      ? article.sections
                      : [["", ""]],
                  })
                }
                className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-[#2563EB]"
                aria-label="Edit"
              >
                <Pencil size={17} />
              </button>
              <button
                onClick={() => removeArticle(article)}
                className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500"
                aria-label="Delete"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
        {!visibleArticles.length && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <FileText className="mx-auto text-slate-300" size={40} />
            <h3 className="mt-4 font-bold">No database articles yet</h3>
            <p className="mt-1 text-sm text-slate-400">
              Create your first article or keep using the existing editorial
              content.
            </p>
          </div>
        )}
      </div>
      {editing && (
        <ArticleEditor
          article={editing}
          properties={properties}
          selectedProperty={selectedProperty}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            loadArticles();
          }}
        />
      )}
    </>
  );
}
