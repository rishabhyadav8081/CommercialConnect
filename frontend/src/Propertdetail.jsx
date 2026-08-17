import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PropertyImage, { PROPERTY_PLACEHOLDER } from "./PropertyImage";
import { api } from "./api";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  HelpCircle,
  Home,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sofa,
  Users,
  Zap,
} from "lucide-react";

const amenityIcons = {
  "24x7 Security": ShieldCheck,
  "Power Backup": Zap,
  "Car Parking": Car,
};

export default function PropertyDetail({ onEnquire }) {
  const { id } = useParams();
  const [projectResult, setProjectResult] = useState({
    id: null,
    project: undefined,
  });
  const project =
    projectResult.id === id ? projectResult.project : undefined;
  const [activeImage, setActiveImage] = useState(0);
  const [listingArticles, setListingArticles] = useState([]);

  useEffect(() => {
    if (!id) return;
    api(`/properties/${encodeURIComponent(id)}`, { auth: "public" })
      .then((result) => setProjectResult({ id, project: result }))
      .catch(() => setProjectResult({ id, project: null }));
    api(`/articles?propertyId=${encodeURIComponent(id)}`, { auth: "public" })
      .then(setListingArticles)
      .catch(() => setListingArticles([]));
  }, [id]);

  if (project === undefined)
    return (
      <main className="grid min-h-[70vh] place-items-center pt-24 text-slate-500">
        Loading property…
      </main>
    );

  if (!project)
    return (
      <main className="grid min-h-[70vh] place-items-center px-5 pt-24 text-center">
        <div>
          <Building2 size={48} className="mx-auto text-slate-300" />
          <h1 className="mt-5 text-3xl font-bold">Property not found</h1>
          <p className="mt-3 text-slate-500">
            This listing may no longer be available.
          </p>
          <Link
            to="/properties"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold text-white"
          >
            <ArrowLeft size={17} /> Browse properties
          </Link>
        </div>
      </main>
    );

  const availableImages = project.images?.filter(Boolean) || [];
  const images = availableImages.length
    ? availableImages
    : [PROPERTY_PLACEHOLDER];
  const details = [
    [Home, "Property type", project.propertyType],
    [ShieldCheck, "RERA registration", project.reraNumber],
    [CalendarDays, "Possession", project.possession],
    [Building2, "Configuration", project.bhk],
    [Maximize2, "Area", project.Area && `${project.Area} sq.ft.`],
    [Sofa, "Furnishing", project.furnishing],
    [Layers, "Floor", project.floor],
    [Compass, "Facing", project.facing],
    [Users, "Development", project.units],
  ].filter(([, , value]) => value);
  const faqItems = [
    {
      question: `What are the key details of ${project.title}?`,
      points: [
        project.propertyType && `Property type: ${project.propertyType}`,
        project.category && `Category: ${project.category}`,
        project.location && `Location: ${project.location}`,
        project.reraNumber && `RERA registration: ${project.reraNumber}`,
        project.possession && `Possession: ${project.possession}`,
        project.bhk && `Configuration: ${project.bhk}`,
        project.Area && `Area: ${project.Area} sq.ft.`,
        project.status && `Current status: ${project.status}`,
      ].filter(Boolean),
    },
    {
      question: `What is the price of ${project.title}?`,
      points: [
        project.saleprice &&
          `Starting price: ₹${project.saleprice} ${project.salepricein || ""}`.trim(),
      ].filter(Boolean),
    },
    {
      question: `What amenities are available at ${project.title}?`,
      points: project.amenities?.filter(Boolean) || [],
    },
    {
      question: `What else should buyers know about ${project.title}?`,
      points: project.about?.filter(Boolean) || [],
    },
  ].filter((item) => item.points.length > 0);
  const whatsapp = `https://wa.me/919919944551?text=${encodeURIComponent(`Hello, I'm interested in ${project.title}. Please share the latest price and availability.`)}`;
  const next = () => setActiveImage((activeImage + 1) % images.length);
  const prev = () =>
    setActiveImage((activeImage - 1 + images.length) % images.length);

  return (
    <main className="bg-slate-50 pb-24 pt-16 lg:pb-16 lg:pt-20">
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-5 sm:pt-6 lg:px-8 lg:pt-9">
        <Link
          to="/properties"
          className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950 sm:mb-5"
        >
          <ArrowLeft size={17} /> Back to properties
        </Link>
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 sm:rounded-[28px]">
          <PropertyImage
            src={images[activeImage]}
            alt={`${project.title} view ${activeImage + 1}`}
            className="h-[390px] w-full object-cover sm:h-[580px] lg:h-[650px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-black/20" />
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-950 shadow"
                aria-label="Previous image"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-950 shadow"
                aria-label="Next image"
              >
                <ChevronRight />
              </button>
            </>
          )}
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-9 lg:p-12">
            <span className="rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white">
              {project.listingTag || project.status || "Available"}
            </span>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:mt-4 sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.location)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex max-w-2xl items-start gap-2 text-sm text-white/80 hover:text-white sm:text-base"
            >
              <MapPin size={18} className="mt-0.5 shrink-0" />{" "}
              {project.location}{" "}
              <ExternalLink size={14} className="mt-1 shrink-0" />
            </a>
          </div>
          <div className="absolute right-5 top-5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            {activeImage + 1} / {images.length}
          </div>
        </div>
        {images.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {images.map((image, index) => (
              <button
                key={image}
                onClick={() => setActiveImage(index)}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 ${activeImage === index ? "border-[#60A5FA]" : "border-transparent opacity-70"}`}
              >
                <PropertyImage
                  src={image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:px-5 sm:py-10 lg:grid-cols-[1fr_370px] lg:gap-8 lg:px-8 lg:py-14">
        <div className="min-w-0 space-y-6 lg:space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-[24px] sm:p-9">
            <p className="eyebrow">Project overview</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Commercial asset overview.
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
              {project.about?.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Property snapshot
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-3">
              {details.map(([Icon, label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-blue-100 bg-white p-4 sm:rounded-[24px] sm:p-5"
                >
                  <Icon size={21} className="text-[#2563EB]" />
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-[24px] sm:p-9">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eff6ff] text-[#2563EB]">
                <HelpCircle size={22} />
              </span>
              <div>
                <p className="eyebrow">Property FAQ</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  What you should know about {project.title}
                </h2>
              </div>
            </div>
            <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
              {faqItems.map((item, index) => (
                <details
                  key={item.question}
                  className="group py-1"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-slate-900">
                    <span>{item.question}</span>
                    <ChevronDown
                      size={19}
                      className="shrink-0 text-slate-400 transition group-open:rotate-180"
                    />
                  </summary>
                  <ul className="space-y-3 pb-6 text-sm leading-6 text-slate-600 sm:text-base">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <Check
                          size={17}
                          className="mt-1 shrink-0 text-[#2563EB]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
          {project.amenities?.length > 0 && (
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-9">
              <h2 className="text-2xl font-bold tracking-tight">
                Amenities & features
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.amenities.map((item) => {
                  const Icon = amenityIcons[item] || Check;
                  return (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3.5 text-sm font-semibold"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eff6ff] text-[#2563EB]">
                        <Icon size={16} />
                      </span>
                      {item}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {listingArticles.length > 0 && (
            <section>
              <p className="eyebrow">Property insights</p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">
                Articles about this listing
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {listingArticles.map((article) => (
                  <Link
                    key={article.id || article.slug}
                    to={`/articles/${article.slug}`}
                    className="group overflow-hidden rounded-[24px] border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <PropertyImage
                      src={article.image || project.images?.[0]}
                      alt={article.title}
                      className="h-52 w-full bg-slate-100 object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                          {article.category}
                        </p>
                        <span className="text-xs text-slate-400">{article.read}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 leading-7 text-slate-500">
                        {article.excerpt}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#2563EB]">
                        Read article <ExternalLink size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
          <div className="rounded-[24px] bg-[#10233f] p-6 text-white sm:p-9">
            <Download className="text-[#60A5FA]" />
            <h2 className="mt-4 text-2xl font-bold">
              Need the complete project brief?
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-400">
              Request current floor plans, payment schedule, available inventory
              and the latest price list from our advisor.
            </p>
            <button
              onClick={() => onEnquire(`Request brochure for ${project.title}`)}
              className="mt-6 rounded-full bg-blue-600 px-6 py-3.5 font-bold text-white"
            >
              Request project details
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,.09)]">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Starting price
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight">
              ₹{project.saleprice}{" "}
              <span className="text-xl">{project.salepricein}</span>
            </p>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Final pricing depends on unit, floor, facing and current
              inventory.
            </p>
            <button
              onClick={() => onEnquire(`Site visit for ${project.title}`)}
              className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-bold text-white"
            >
              Schedule a site visit
            </button>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-4 font-bold text-white"
            >
              <MessageCircle size={18} /> WhatsApp advisor
            </a>
            <a
              href="tel:+919919944551"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-4 font-bold text-slate-700"
            >
              <Phone size={18} /> Call +91 99199 44551
            </a>
            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-white">
                  <ShieldCheck size={19} />
                </span>
                <div>
                  <p className="text-sm font-bold">
                    Independent buyer assistance
                  </p>
                  <p className="text-xs text-slate-400">
                    Responsive, transparent and client-first
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-3 shadow-2xl lg:hidden">
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-bold text-white"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <button
          onClick={() => onEnquire(`Site visit for ${project.title}`)}
          className="rounded-xl bg-blue-600 py-3.5 font-bold text-white"
        >
          Book visit
        </button>
      </div>
    </main>
  );
}
