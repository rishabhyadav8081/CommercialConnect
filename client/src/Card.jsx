import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useProperties from "./useProperties";
import PropertyImage from "./PropertyImage";
import {
  ArrowRight,
  BedDouble,
  Building2,
  CalendarDays,
  MapPin,
  Maximize2,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

function PropertyCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42, ease: "easeOut" }}
      className="group overflow-hidden rounded-2xl border border-blue-100 bg-white p-1.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_65px_rgba(37,99,235,.12)] sm:rounded-[24px] sm:p-2"
    >
      <Link to={`/properties/${encodeURIComponent(project.id)}`} className="block">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[14px] bg-slate-100 sm:aspect-[4/3] sm:rounded-[18px]">
          <PropertyImage
            src={project.images?.[0]}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
            <span className="rounded-full bg-white/95 px-2.5 py-1.5 text-[10px] font-bold text-blue-700 shadow-sm backdrop-blur sm:px-3 sm:text-[11px]">
              {project.listingTag || project.status || "Available"}
            </span>
            <span className="max-w-[52%] truncate rounded-full bg-blue-600/90 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur sm:px-3 sm:text-[11px]">
              {project.category}
            </span>
          </div>
        </div>
        <div className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4 sm:pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#2563EB] sm:text-xs sm:tracking-[.14em]">
                {project.propertyType}
              </p>
              <h3 className="mt-1.5 line-clamp-2 text-lg font-bold tracking-tight text-slate-950 sm:mt-2 sm:text-xl">
                {project.title}
              </h3>
            </div>
            <ArrowRight
              size={20}
              className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#2563EB]"
            />
          </div>
          <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-slate-500 sm:mt-3">
            <MapPin size={16} className="mt-1 shrink-0 text-[#2563EB]" />{" "}
            <span className="line-clamp-2">{project.location}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 border-y border-slate-100 py-3 text-xs font-semibold text-slate-600 sm:mt-5 sm:gap-4 sm:py-4">
            {project.bhk && (
              <span className="flex items-center gap-1.5">
                <BedDouble size={16} /> {project.bhk}
              </span>
            )}
            {project.Area && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={15} /> {project.Area} sq.ft.
              </span>
            )}
            {project.reraNumber && (
              <span className="flex items-center gap-1.5 text-emerald-700">
                <ShieldCheck size={15} /> RERA registered
              </span>
            )}
            {project.possession && (
              <span className="flex items-center gap-1.5">
                <CalendarDays size={15} /> {project.possession}
              </span>
            )}
          </div>
          <div className="mt-4 flex items-end justify-between gap-3 sm:mt-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Starting from
              </p>
              <p className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                ₹{project.saleprice}{" "}
                <span className="text-base">{project.salepricein}</span>
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-[#2563EB]">
              View details
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function PropertyExplorer({
  standalone = false,
  initialSearch = "",
  initialCategory = "",
  initialBudget = "",
  initialIntent = "",
}) {
  const [query, setQuery] = useState(initialSearch);
  const [search, setSearch] = useState(initialSearch);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQuery(initialSearch);
    setSearch(initialSearch);
    setPage(1);
  }, [initialSearch, initialCategory, initialBudget, initialIntent]);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [query]);
  const { properties: projects, pagination, loading } = useProperties({
    page: standalone ? page : 1,
    limit: 12,
    category: initialCategory,
    search,
    budget: initialBudget,
    intent: initialIntent,
  });
  const heading = initialCategory
    ? `${initialCategory} in Lucknow`
    : initialSearch
      ? `Commercial property near ${initialSearch}`
      : initialBudget
        ? `Commercial property in ${initialBudget}`
      : "Find a commercial property that fits your strategy.";

  return (
    <section
      id="properties"
      className={`scroll-mt-24 bg-white py-14 sm:py-28 ${standalone ? "pt-24 sm:pt-36" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{standalone ? "All opportunities" : "Featured listings"}</p>
            <h2 className="section-title capitalize">{heading}</h2>
            <p className="section-copy">
              {standalone
                ? "Browse every verified investment and end-use space available across Lucknow."
                : "A handpicked selection of commercial spaces for brands, investors and business owners."}
            </p>
          </div>
          <div className="relative w-full lg:w-[360px]">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by project or location"
              className="h-12 w-full rounded-2xl border border-blue-100 bg-[#f7faff] pl-12 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100 sm:h-14"
              aria-label="Search properties"
            />
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {Array.from({ length: standalone ? 6 : 3 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[4/5] animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        ) : projects.length ? (
          <>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
              {projects.map((project) => (
                <PropertyCard key={project.id} project={project} />
              ))}
            </div>
            {!standalone && (
              <div className="mt-12 text-center">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-slate-950"
                >
                  <SlidersHorizontal size={17} /> Explore all properties
                </Link>
              </div>
            )}
            {standalone && pagination?.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm font-semibold text-slate-500">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((value) => value + 1)}
                  className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <Building2 className="mx-auto text-slate-300" size={44} />
            <h3 className="mt-5 text-xl font-bold">No matching properties</h3>
            <p className="mt-2 text-slate-500">
              Try another location, project name, or category.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              className="mt-5 font-bold text-[#2563EB]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
