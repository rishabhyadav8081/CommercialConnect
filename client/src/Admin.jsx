import { useCallback, useEffect, useState } from "react";
import {
  Building2,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone, 
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { api, downloadAdminFile } from "./api";
import PropertyImage from "./PropertyImage";
import ArticleManager from "./ArticleManager";
import BrandLogo from "./BrandLogo";

const EMPTY_PROPERTY = {
  title: "",
  city: "Lucknow",
  location: "",
  reraNumber: "",
  possession: "",
  category: "Office Space",
  propertyType: "Commercial Office",
  intent: "Buy",
  saleprice: "",
  salepricein: "Lakhs",
  Area: "",
  bhk: "",
  furnishing: "",
  floor: "",
  facing: "",
  units: "",
  status: "Available",
  listingTag: "Fresh",
  images: "",
  description: "",
  amenities: "",
  active: true,
};

const PROPERTY_FIELDS = [
  ["title", "Title", true],
  ["city", "City"],
  ["location", "Location in Lucknow", true],
  ["reraNumber", "RERA registration number"],
  ["possession", "Possession"],
  ["category", "Category"],
  ["propertyType", "Property type"],
  ["intent", "Listing intent (Buy, Lease, Invest)"],
  ["saleprice", "Price", true],
  ["salepricein", "Price unit"],
  ["Area", "Area (sq.ft.)"],
  ["bhk", "Configuration"],
  ["furnishing", "Furnishing"],
  ["floor", "Floor"],
  ["facing", "Facing"],
  ["units", "Development / units"],
  ["status", "Status"],
  ["listingTag", "Listing tag (e.g. Pre-leased, Fresh)"],
];

const FIELD_OPTIONS = {
  city: ["Lucknow"],
  category: [
    "Office Space",
    "Pre-leased Office",
    "Pre-leased Retail",
    "Banking Space",
    "Showroom",
    "Retail Shop",
    "Food Court",
    "Warehouse",
    "Commercial Land",
    "Commercial Building",
  ],
  propertyType: [
    "Commercial Office",
    "Grade A Office",
    "Managed Workspace",
    "Ground Floor Retail",
    "High Street Store",
    "Retail Shop",
    "Double Height Showroom",
    "Road Facing Showroom",
    "Bank-leased Property",
    "Pre-fitted Bank Space",
    "QSR / Food Court",
    "Industrial Warehouse",
    "Storage / Godown",
    "Logistics Facility",
    "Hotel / Commercial Plot",
    "Multi-floor Commercial",
  ],
  intent: ["Buy", "Lease", "Invest", "Buy, Lease"],
  salepricein: ["Lakhs", "Cr"],
  bhk: ["", "Studio", "1bhk", "2bhk", "3bhk", "Full floor", "Custom"],
  furnishing: ["", "Bare shell", "Warm shell", "Semi furnished", "Fully furnished"],
  floor: ["", "Lower ground", "Ground floor", "First floor", "Second floor", "Upper floor", "Multiple floors"],
  facing: ["", "Road facing", "Corner", "North facing", "East facing", "South facing", "West facing"],
  status: ["Available", "Pre-leased", "Sold", "On Hold", "Hidden"],
  listingTag: [
    "Fresh",
    "Pre-leased",
    "Exclusive",
    "New Launch",
    "Ready to Move",
    "Bank Ready",
    "High Street",
    "Corner Unit",
    "Hot Property",
    "Investment",
    "Distress Deal",
    "Budget Pick",
  ],
};

function AdminLogin({ onLogin, unified = true }) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (unified) return <Navigate to="/login" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await api("/admin/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      localStorage.setItem("adminToken", result.token);
      onLogin();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#10233f] px-5">
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-white p-8 shadow-2xl sm:p-10"
      >
        <BrandLogo className="h-14 w-20" />
        <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-[#2563EB]">
          Secure workspace
        </p>
        <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage listings and customer leads.
        </p>

        <label className="field-label mt-7">
          Email
          <input
            type="email"
            autoComplete="username"
            required
            className="field-input"
            value={credentials.email}
            onChange={(event) =>
              setCredentials({ ...credentials, email: event.target.value })
            }
          />
        </label>
        <label className="field-label mt-4">
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            className="field-input"
            value={credentials.password}
            onChange={(event) =>
              setCredentials({ ...credentials, password: event.target.value })
            }
          />
        </label>

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}
        <button
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-bold disabled:opacity-60"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
        <Link
          to="/"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-950"
        >
          <Home size={16} /> Return to website
        </Link>
      </form>
    </main>
  );
}

function PropertyEditor({ property, onClose, onSave, onManageArticles }) {
  const [form, setForm] = useState(property);
  const [saving, setSaving] = useState(false);

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#10233f]/70 p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto my-6 max-w-3xl rounded-3xl bg-white p-6 sm:p-8"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {form.id ? "Edit" : "Add"} property
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100"
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PROPERTY_FIELDS.map(([key, label, required]) => (
            <label key={key} className="field-label">
              {label}
              {FIELD_OPTIONS[key] ? (
                <select
                  required={required}
                  value={form[key] ?? ""}
                  onChange={(event) => update(key, event.target.value)}
                  className="field-input"
                >
                  {!FIELD_OPTIONS[key].includes(form[key] ?? "") && (
                    <option value={form[key] ?? ""}>{form[key]}</option>
                  )}
                  {FIELD_OPTIONS[key].map((option) => (
                    <option key={option || `${key}-blank`} value={option}>
                      {option || "Select"}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  required={required}
                  value={form[key] ?? ""}
                  onChange={(event) => update(key, event.target.value)}
                  className="field-input"
                />
              )}
            </label>
          ))}
          <label className="field-label sm:col-span-2">
            Image URLs (one per line)
            <textarea
              value={form.images || ""}
              onChange={(event) => update("images", event.target.value)}
              className="field-input min-h-28"
              placeholder="https://example.com/image.jpg"
            />
            <span className="font-medium normal-case tracking-normal text-slate-400">
              Use a direct public image URL. Google Drive and Dropbox share
              links are converted automatically.
            </span>
            {form.images?.split?.("\n").find((url) => url.trim()) && (
              <PropertyImage
                src={form.images.split("\n").find((url) => url.trim())}
                alt="Image URL preview"
                className="mt-2 h-40 w-full rounded-xl bg-slate-100 object-cover"
              />
            )}
          </label>
          <label className="field-label sm:col-span-2">
            Description
            <textarea
              value={form.description || ""}
              onChange={(event) => update("description", event.target.value)}
              className="field-input min-h-24"
            />
          </label>
          <label className="field-label sm:col-span-2">
            Amenities (comma-separated)
            <input
              value={form.amenities || ""}
              onChange={(event) => update("amenities", event.target.value)}
              className="field-input"
            />
          </label>
          <label className="flex items-center gap-3 font-semibold">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) => update("active", event.target.checked)}
            />
            Visible on website
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <button
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold disabled:opacity-60"
          >
            <Save size={18} /> {saving ? "Saving…" : "Save property"}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => onManageArticles(form)}
              className="flex items-center gap-2 rounded-xl bg-[#10233f] px-6 py-4 font-bold text-white"
            >
              <FileText size={18} /> Manage articles
            </button>
          )}
        </div>
        {!form.id && (
          <p className="mt-3 text-sm text-slate-400">
            Save this property first, then reopen it to add listing articles.
          </p>
        )}
      </form>
    </div>
  );
}

function formatLeadDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
}

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(
    Boolean(localStorage.getItem("adminToken")),
  );
  const [tab, setTab] = useState("overview");
  const [summary, setSummary] = useState({});
  const [properties, setProperties] = useState([]);
  const [leads, setLeads] = useState([]);
  const [editing, setEditing] = useState(null);
  const [articleProperty, setArticleProperty] = useState(null);
  const [downloadingId, setDownloadingId] = useState("");
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      const [summaryData, propertyData, leadData] = await Promise.all([
        api("/admin/summary"),
        api("/admin/properties"),
        api("/admin/leads"),
      ]);
      setSummary(summaryData);
      setProperties(propertyData);
      setLeads(leadData);
      setError("");
    } catch (requestError) {
      if (/login|expired|admin access/i.test(requestError.message)) {
        localStorage.removeItem("adminToken");
        setLoggedIn(false);
      } else {
        setError(requestError.message);
      }
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) return undefined;

    const timer = window.setTimeout(loadDashboard, 0);
    return () => window.clearTimeout(timer);
  }, [loggedIn, loadDashboard]);

  function logout() {
    localStorage.removeItem("adminToken");
    setLoggedIn(false);
  }

  async function downloadPropertyPdf(property) {
    setDownloadingId(property.id);
    setError("");
    try {
      const blob = await downloadAdminFile(
        `/admin/properties/${encodeURIComponent(property.id)}/pdf`,
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${property.title || "property"}-listing.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDownloadingId("");
    }
  }

  async function saveProperty(form) {
    try {
      const payload = {
        ...form,
        images:
          typeof form.images === "string"
            ? form.images.split("\n")
            : form.images,
        amenities:
          typeof form.amenities === "string"
            ? form.amenities.split(",")
            : form.amenities,
      };
      await api(
        form.id ? `/admin/properties/${form.id}` : "/admin/properties",
        {
          method: form.id ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      setEditing(null);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function deleteProperty(id) {
    if (!window.confirm("Delete this property listing?")) return;
    await api(`/admin/properties/${id}`, { method: "DELETE" });
    await loadDashboard();
  }

  async function updateLead(id, status) {
    await api(`/admin/leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    await loadDashboard();
  }

  async function deleteLead(id) {
    if (!window.confirm("Delete this lead?")) return;
    await api(`/admin/leads/${id}`, { method: "DELETE" });
    await loadDashboard();
  }

  if (!loggedIn) return <AdminLogin onLogin={() => setLoggedIn(true)} />;

  const navigation = [
    ["overview", LayoutDashboard, "Overview"],
    ["properties", Building2, "Properties"],
    ["articles", FileText, "Articles"],
    ["leads", Users, "Leads"],
  ];

  const metricCards = [
    [
      "Total listings",
      summary.properties,
      Building2,
      "All properties in your catalogue",
      "bg-indigo-50 text-indigo-600",
    ],
    [
      "Live listings",
      summary.activeProperties,
      Eye,
      "Visible to website visitors",
      "bg-emerald-50 text-emerald-600",
    ],
    [
      "All leads",
      summary.leads,
      Users,
      "Customer enquiries received",
      "bg-blue-50 text-blue-600",
    ],
    [
      "New leads",
      summary.newLeads,
      TrendingUp,
      "Waiting for your response",
      "bg-amber-50 text-amber-600",
    ],
  ];

  const statusStyle = {
    New: "bg-blue-50 text-blue-700 ring-blue-600/10",
    Contacted: "bg-amber-50 text-amber-700 ring-amber-600/10",
    Qualified: "bg-violet-50 text-violet-700 ring-violet-600/10",
    Closed: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  };

  return (
    <main className="min-h-screen bg-[#F5F7FA]">
      <div className="mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-[260px_1fr]">
        <aside className="bg-[#10233f] p-4 text-white lg:sticky lg:top-0 lg:h-screen lg:p-5">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-2xl px-3 py-4"
          >
            <BrandLogo className="h-11 w-16" light />
            <span>
              <b className="block">Commercial Connect</b>
              <small className="text-slate-500">Administration</small>
            </span>
          </Link>
          <p className="mb-2 mt-6 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-600">
            Workspace
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:block">
            {navigation.map(([key, Icon, label]) => (
              <button
                key={key}
                onClick={() => {
                  setTab(key);
                  if (key === "articles") setArticleProperty(null);
                }}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition lg:mt-1 lg:justify-start ${tab === key ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
          <div className="mt-6 hidden rounded-2xl border border-white/10 bg-white/5 p-4 lg:block">
            <Sparkles size={19} className="text-sky-300" />
            <p className="mt-3 text-sm font-bold">Keep leads moving</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Update every enquiry after contacting the customer.
            </p>
          </div>
          <button
            onClick={logout}
            className="mt-6 flex items-center gap-3 border-t border-white/10 px-3 pt-5 text-sm text-slate-400 hover:text-white"
          >
            <LogOut size={17} /> Log out
          </button>
        </aside>

        <section className="min-w-0 p-5 sm:p-8 lg:p-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#2563EB]">
                Management console
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Good day, Administrator
              </h1>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDashboard}
                className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="Refresh dashboard"
              >
                <RefreshCw size={18} />
              </button>
              <Link
                to="/"
                target="_blank"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700"
              >
                View website <ArrowUpRight size={16} />
              </Link>
            </div>
          </header>
          {error && (
            <p className="mb-4 rounded-xl bg-red-50 p-4 text-red-700">
              {error}
            </p>
          )}

          {tab === "overview" && (
            <>
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Business overview</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    A live snapshot of listings and customer activity.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metricCards.map(
                  ([label, value, Icon, description, iconStyle]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
                    >
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-xl ${iconStyle}`}
                      >
                        <Icon size={20} />
                      </div>
                      <p className="mt-5 text-3xl font-bold">{value ?? 0}</p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {label}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {description}
                      </p>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold">Recent enquiries</h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Latest customer activity
                      </p>
                    </div>
                    <button
                      onClick={() => setTab("leads")}
                      className="text-sm font-bold text-[#2563EB]"
                    >
                      View all
                    </button>
                  </div>
                  <div className="mt-5 divide-y divide-slate-100">
                    {leads.slice(0, 5).map((lead) => (
                      <div
                        key={lead.id}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 font-bold text-slate-600">
                            {lead.name.charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">
                              {lead.name}
                            </p>
                            <p className="truncate text-xs text-slate-400">
                              {[lead.phone, lead.source]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${statusStyle[lead.status]}`}
                        >
                          {lead.status}
                        </span>
                      </div>
                    ))}
                    {!leads.length && (
                      <p className="py-10 text-center text-sm text-slate-400">
                        No enquiries yet.
                      </p>
                    )}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#10233f] p-6 text-white shadow-sm">
                  <CheckCircle2 className="text-sky-300" />
                  <h3 className="mt-5 text-xl font-bold">Quick actions</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Keep your catalogue current and respond to new
                    opportunities.
                  </p>
                  <button
                    onClick={() => {
                      setTab("properties");
                      setEditing({ ...EMPTY_PROPERTY });
                    }}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white"
                  >
                    <Plus size={17} /> Add new property
                  </button>
                  <button
                    onClick={() => setTab("leads")}
                    className="mt-3 w-full rounded-xl border border-white/15 py-3.5 text-sm font-bold"
                  >
                    Review new leads
                  </button>
                </div>
              </div>
            </>
          )}

          {tab === "properties" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Property catalogue</h2>
                  <p className="mt-1 text-slate-500">
                    Images are external URLs only.
                  </p>
                </div>
                <button
                  onClick={() => setEditing({ ...EMPTY_PROPERTY })}
                  className="flex items-center gap-2 rounded-xl bg-[#10233f] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-950/10"
                >
                  <Plus size={18} /> Add property
                </button>
              </div>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b bg-slate-50/70 text-xs uppercase tracking-wider text-slate-400">
                      <th className="p-5">Property</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((property) => (
                      <tr
                        key={property.id}
                        className="border-b transition last:border-0 hover:bg-slate-50/60"
                      >
                        <td className="p-5">
                          <div className="flex min-w-[260px] items-center gap-3">
                            <PropertyImage
                              src={property.images?.[0]}
                              alt=""
                              className="h-12 w-16 rounded-lg bg-slate-100 object-cover"
                            />
                            <div>
                              <b>{property.title}</b>
                              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                <MapPin size={12} />
                                {[property.city, property.location]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td>
                          ₹{property.saleprice} {property.salepricein}
                        </td>
                        <td>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-bold ${property.active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
                          >
                            {property.active ? property.status : "Hidden"}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => downloadPropertyPdf(property)}
                            disabled={downloadingId === property.id}
                            className="mr-2 inline-flex items-center gap-1 rounded-lg px-3 py-2 font-bold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
                          >
                            <Download size={14} /> {downloadingId === property.id ? "Preparing…" : "PDF"}
                          </button>
                          <button
                            onClick={() => {
                              setArticleProperty(property);
                              setTab("articles");
                            }}
                            className="mr-2 inline-flex items-center gap-1 rounded-lg px-3 py-2 font-bold text-indigo-600 hover:bg-indigo-50"
                          >
                            <FileText size={14} /> Articles
                          </button>
                          <button
                            onClick={() =>
                              setEditing({
                                ...property,
                                images: property.images.join("\n"),
                                description: property.about?.join("\n"),
                                amenities: property.amenities?.join(", "),
                              })
                            }
                            className="mr-2 inline-flex items-center gap-1 rounded-lg px-3 py-2 font-bold text-[#2563EB] hover:bg-amber-50"
                          >
                            <Pencil size={14} /> Edit
                          </button>
                          <button
                            onClick={() => deleteProperty(property.id)}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            aria-label={`Delete ${property.title}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!properties.length && (
                  <div className="px-6 py-16 text-center">
                    <Building2 className="mx-auto text-slate-300" size={38} />
                    <h3 className="mt-4 font-bold">No properties added</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Create your first listing to publish it on the website.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          {tab === "articles" && (
            <ArticleManager
              properties={properties}
              selectedProperty={articleProperty}
              onBack={
                articleProperty
                  ? () => {
                      setArticleProperty(null);
                      setTab("properties");
                    }
                  : undefined
              }
            />
          )}

          {tab === "leads" && (
            <>
              <div>
                <h2 className="text-2xl font-bold">Lead inbox</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Track every enquiry from first contact to close.
                </p>
              </div>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                {leads.length ? (
                  <table className="w-full min-w-[1080px] text-left text-sm">
                    <thead>
                      <tr className="border-b bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
                        <th className="p-4">Name</th>
                        <th className="p-4">Source</th>
                        <th className="p-4">Contact</th>
                        <th className="p-4">Message</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="border-b align-top last:border-0 hover:bg-slate-50/70"
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#10233f] text-sm font-bold text-sky-300">
                                {(lead.name || "W").charAt(0).toUpperCase()}
                              </span>
                              <b className="text-slate-950">
                                {lead.name || "Website visitor"}
                              </b>
                            </div>
                          </td>
                          <td className="p-4 font-semibold text-slate-500">
                            {lead.source || "Website"}
                          </td>
                          <td className="space-y-1 p-4 font-semibold text-slate-600">
                            {lead.phone ? (
                              <a
                                href={`tel:${lead.phone}`}
                                className="flex items-center gap-1.5 hover:text-slate-950"
                              >
                                <Phone size={15} />
                                {lead.phone}
                              </a>
                            ) : (
                              <span>-</span>
                            )}
                            {lead.email && (
                              <a
                                href={`mailto:${lead.email}`}
                                className="flex items-center gap-1.5 hover:text-slate-950"
                              >
                                <Mail size={15} />
                                {lead.email}
                              </a>
                            )}
                          </td>
                          <td className="max-w-md whitespace-pre-line p-4 leading-6 text-slate-600">
                            {lead.message || "Callback requested"}
                          </td>
                          <td className="p-4 text-slate-500">
                            {formatLeadDate(lead.created_at)}
                          </td>
                          <td className="p-4">
                            <select
                              value={lead.status}
                              onChange={(event) =>
                                updateLead(lead.id, event.target.value)
                              }
                              className={`h-10 rounded-xl border-0 px-3 text-sm font-bold ring-1 ring-inset ${statusStyle[lead.status]}`}
                            >
                              <option>New</option>
                              <option>Contacted</option>
                              <option>Qualified</option>
                              <option>Closed</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => deleteLead(lead.id)}
                              className="inline-grid h-10 w-10 place-items-center rounded-lg text-red-500 hover:bg-red-50"
                              aria-label={`Delete lead from ${lead.name || "website visitor"}`}
                              title="Delete lead"
                            >
                              <Trash2 size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="py-16 text-center">
                    <Users className="mx-auto text-slate-300" size={38} />
                    <h3 className="mt-4 font-bold">No leads yet</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      New website enquiries will appear here automatically.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      {editing && (
        <PropertyEditor
          property={editing}
          onClose={() => setEditing(null)}
          onSave={saveProperty}
          onManageArticles={(property) => {
            setEditing(null);
            setArticleProperty(property);
            setTab("articles");
          }}
        />
      )}
    </main>
  );
}
