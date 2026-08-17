import { Link } from "react-router-dom";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import useProperties from "./useProperties";
import PropertyImage from "./PropertyImage";

export default function MarketOverview() {
  const { properties, loading } = useProperties({ page: 1, limit: 48 });
  const categoryCounts = properties.reduce((counts, property) => {
    const category = property.category || property.propertyType;
    if (category) counts[category] = (counts[category] || 0) + 1;
    return counts;
  }, {});
  const localityMap = properties.reduce((localities, property) => {
    const name = String(property.location || "").split(",")[0].trim();
    if (!name) return localities;
    if (!localities[name]) {
      localities[name] = { name, count: 0, image: property.images?.[0] };
    }
    localities[name].count += 1;
    if (!localities[name].image) localities[name].image = property.images?.[0];
    return localities;
  }, {});
  const categories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const localities = Object.values(localityMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  if (!loading && !properties.length) return null;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Browse commercial property</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10233f] sm:text-4xl">What are you looking for?</h2>
          </div>
          <Link to="/properties" className="hidden items-center gap-2 text-sm font-bold text-blue-700 sm:flex">View all properties <ArrowRight size={17} /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {categories.map(([title, count]) => (
            <Link key={title} to={`/properties?category=${encodeURIComponent(title)}`} className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Building2 size={21} /></span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-xs text-slate-500">{count} {count === 1 ? "property" : "properties"}</p>
            </Link>
          ))}
        </div>

        {!!localities.length && (
          <>
            <div className="mt-16">
              <p className="eyebrow">Top commercial localities</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10233f] sm:text-4xl">Explore Lucknow’s business districts.</h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {localities.map(({ name, count, image }) => (
                <Link key={name} to={`/properties?search=${encodeURIComponent(name)}`} className="group relative min-h-48 overflow-hidden rounded-2xl bg-slate-900 p-5 text-white">
                  <PropertyImage src={image} alt={name} className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
                  <div className="relative flex h-full min-h-40 flex-col justify-end">
                    <p className="flex items-center gap-1.5 text-xs text-white/70"><MapPin size={14} /> Lucknow</p>
                    <h3 className="mt-2 text-xl font-bold">{name}</h3>
                    <p className="mt-1 text-xs text-white/70">{count} {count === 1 ? "listing" : "listings"}</p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
