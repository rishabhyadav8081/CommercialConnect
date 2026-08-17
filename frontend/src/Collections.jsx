import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Maximize2 } from "lucide-react";
import useProperties from "./useProperties";
import PropertyImage from "./PropertyImage";

function CollectionCard({ project }) {
  return (
    <Link
      to={`/properties/${encodeURIComponent(project.id)}`}
      className="group block w-[82vw] max-w-[330px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-blue-100 bg-white p-2 transition hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(37,99,235,.12)] sm:w-[320px]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-slate-100">
        <PropertyImage src={project.images?.[0]} alt={project.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
          {project.listingTag || project.status || "Available"}
        </span>
      </div>
      <div className="px-4 pb-4 pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[.14em] text-blue-700">{project.propertyType}</p>
        <h3 className="mt-2 line-clamp-1 text-lg font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-slate-500">
          <MapPin size={14} className="mt-0.5 shrink-0" />
          <span className="line-clamp-1">{project.location}</span>
        </p>
        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">From</p>
            <p className="mt-1 text-xl font-bold">₹{project.saleprice} <span className="text-sm">{project.salepricein}</span></p>
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-slate-500"><Maximize2 size={14} /> {project.Area} sq.ft.</span>
        </div>
      </div>
    </Link>
  );
}

function PropertyCarousel({ eyebrow, title, description, data, category }) {
  const rail = useRef(null);
  const move = (direction) => rail.current?.scrollBy({ left: direction * 352, behavior: "smooth" });
  return (
    <section className="py-10 sm:py-14">
      <div className="mb-7 flex items-end justify-between gap-5">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">{description}</p>
          <Link to={`/properties?category=${encodeURIComponent(category)}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700">
            View all {title.toLowerCase()} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button onClick={() => move(-1)} className="carousel-button" aria-label={`Previous ${title}`}><ChevronLeft size={20} /></button>
          <button onClick={() => move(1)} className="carousel-button" aria-label={`Next ${title}`}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={rail} className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:mx-0 sm:px-0">
        {data.map((project) => <CollectionCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}

function CategoryCollection(props) {
  const { properties, loading } = useProperties({ category: props.category, page: 1, limit: 12 });
  if (!loading && !properties.length) return null;
  return <PropertyCarousel {...props} data={properties} />;
}

export default function Collections() {
  const groups = [
    ["Pre-leased Retail", "Income from day one", "Pre-leased commercial spaces", "Operational retail assets with verified tenants, lease terms and attractive rental yields."],
    ["Pre-leased Office", "Stable corporate income", "Pre-leased office spaces", "Ready income-producing offices across Gomti Nagar and Lucknow’s emerging business districts."],
    ["Banking Space", "Institutional tenants", "Banking spaces", "High-visibility premises suited to banks, NBFCs and financial service brands."],
    ["Office Space", "Built for business", "Office spaces", "Plug-and-play suites and full floors for teams, headquarters and managed workspace operators."],
    ["Showroom", "High-street visibility", "Showrooms & retail", "Prominent storefronts with strong catchments, frontage and daily customer traffic."],
    ["Warehouse", "Logistics & distribution", "Warehouses", "Industrial and logistics facilities near Kanpur Road, airport and highway connections."],
  ];
  return (
    <div className="bg-[#f4f8ff] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="eyebrow">Explore by collection</p>
        <h2 className="section-title">Explore by how you want to invest.</h2>
        <p className="section-copy">Focused collections make it easier to compare Lucknow opportunities with similar tenant profiles, usage and return potential.</p>
        <div className="mt-8 divide-y divide-blue-100">
          {groups.map(([category, eyebrow, title, description]) => (
            <CategoryCollection key={category} category={category} eyebrow={eyebrow} title={title} description={description} />
          ))}
        </div>
      </div>
    </div>
  );
}
