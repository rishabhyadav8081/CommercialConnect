import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import useProperties from "./useProperties";

const modes = ["Buy", "Lease", "Invest"];

export default function HeroSection({ onEnquire }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("Buy");
  const [type, setType] = useState("All commercial");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const { properties, pagination } = useProperties({ page: 1, limit: 48 });
  const propertyTypes = [
    "All commercial",
    ...new Set(
      properties
        .map((property) => property.category || property.propertyType)
        .filter(Boolean),
    ),
  ];
  const popularAreas = [
    ...new Set(
      properties
        .map((property) => String(property.location || "").split(",")[0].trim())
        .filter(Boolean),
    ),
  ].slice(0, 3);

  const search = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set("search", location.trim());
    if (type !== "All commercial") params.set("category", type);
    if (mode) params.set("intent", mode.toLowerCase());
    if (budget) params.set("budget", budget);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[640px] overflow-hidden bg-slate-900 pt-16 lg:min-h-[720px] lg:pt-[76px]">
      <img
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=88&w=2200"
        alt="Commercial towers and business district"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,25,50,.86)_0%,rgba(7,25,50,.62)_48%,rgba(7,25,50,.2)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071932]/80 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[576px] max-w-7xl items-center px-4 py-10 sm:px-5 sm:py-14 lg:min-h-[644px] lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="w-full max-w-5xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-bold text-white backdrop-blur sm:px-4 sm:text-xs">
            <BadgeCheck size={16} className="text-sky-300" />
            Verified commercial inventory across Lucknow
          </div>
          <h1 className="mt-5 max-w-4xl text-[40px] font-bold leading-[1.03] text-white sm:text-6xl lg:mt-6 lg:text-[72px]">
            Find commercial property
            <span className="block text-sky-300">that works for your business.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:text-lg sm:leading-7 lg:mt-5">
            Offices, retail, pre-leased investments, banking spaces and
            warehouses—researched and verified by a local Lucknow team.
          </p>

          <div className="mt-7 overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_rgba(0,0,0,.28)] lg:mt-9">
            <div className="grid grid-cols-3 border-b border-slate-200 px-2 sm:flex sm:px-6">
              {modes.map((item) => (
                <button
                  key={item}
                  onClick={() => setMode(item)}
                  className={`relative px-2 py-3 text-sm font-bold transition sm:px-5 sm:py-4 ${
                    mode === item ? "text-blue-700" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {item}
                  {mode === item && <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-blue-600" />}
                </button>
              ))}
            </div>
            <form onSubmit={search} className="grid gap-2 p-3 sm:grid-cols-[1.3fr_1fr_.8fr_auto] sm:gap-0 sm:p-4">
              <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 sm:rounded-none sm:bg-transparent sm:border-r">
                <MapPin size={20} className="shrink-0 text-blue-600" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Location</span>
                  <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Area or landmark in Lucknow" className="mt-1 w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:font-medium placeholder:text-slate-400" />
                </span>
              </label>
              <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 sm:rounded-none sm:bg-transparent sm:border-r">
                <SlidersHorizontal size={19} className="shrink-0 text-blue-600" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Property type</span>
                  <span className="relative mt-1 block">
                    <select value={type} onChange={(e) => setType(e.target.value)} className="w-full appearance-none bg-transparent pr-5 text-sm font-semibold text-slate-800 outline-none">
                      {propertyTypes.map((item) => <option key={item}>{item}</option>)}
                    </select>
                    <ChevronDown size={15} className="pointer-events-none absolute right-0 top-0.5 text-slate-400" />
                  </span>
                </span>
              </label>
              <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 sm:rounded-none sm:bg-transparent">
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Budget</span>
                  <select value={budget} onChange={(e) => setBudget(e.target.value)} className="mt-1 w-full bg-transparent text-sm font-semibold text-slate-800 outline-none">
                    <option value="">Any budget</option>
                    <option>Under ₹1 Cr</option>
                    <option>₹1–2 Cr</option>
                    <option>₹2–5 Cr</option>
                    <option>₹5 Cr+</option>
                  </select>
                </span>
              </label>
              <button className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700">
                <Search size={18} /> Search
              </button>
            </form>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:hidden">
            {popularAreas.map((area) => (
              <button
                key={area}
                onClick={() => setLocation(area)}
                className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur"
              >
                {area}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/80 sm:text-sm">
            <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-sky-300" /> Title & lease checks</span>
            {pagination?.total > 0 && (
              <span>{pagination.total} {pagination.total === 1 ? "opportunity" : "opportunities"}</span>
            )}
            <button onClick={() => onEnquire("Custom property requirement")} className="font-bold text-white underline decoration-sky-300 underline-offset-4">Post requirement</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
