import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  Maximize2,
  Share2,
} from "lucide-react";
import useArticles, { useArticle } from "./useArticles";
import PropertyImage from "./PropertyImage";
import { api } from "./api";

function FeaturedProperty({ property }) {
  return (
    <aside className="mb-12 overflow-hidden rounded-[24px] border border-blue-100 bg-white">
      <div className="grid sm:grid-cols-[220px_1fr]">
        <PropertyImage
          src={property.images?.[0]}
          alt={property.title}
          loading="lazy"
          className="h-52 w-full object-cover sm:h-full"
        />
        <div className="p-6 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[.18em] text-[#2563EB]">
            Property featured in this article
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">
            {property.title}
          </h2>
          <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-slate-500">
            <MapPin size={16} className="mt-1 shrink-0 text-[#2563EB]" />
            {[property.city, property.location].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1.5">
              <Building2 size={15} /> Commercial Property
            </span>
            {property.bhk && (
              <span className="flex items-center gap-1.5">
                <BedDouble size={15} /> {property.bhk}
              </span>
            )}
            {property.Area && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={15} /> {property.Area} sq.ft.
              </span>
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Starting from
              </p>
              <p className="mt-1 text-xl font-bold">
                ₹{property.saleprice} {property.salepricein}
              </p>
            </div>
            <Link
              to={`/properties/${encodeURIComponent(property.id)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 min-[420px]:w-auto"
            >
              View property <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const articles = useArticles();
  const { article, loading } = useArticle(slug);
  const [propertyResult, setPropertyResult] = useState({
    id: null,
    property: null,
  });
  const property =
    article?.propertyId && propertyResult.id === article.propertyId
      ? propertyResult.property
      : null;

  useEffect(() => {
    if (!article?.propertyId) return;
    const propertyId = article.propertyId;
    let active = true;
    api(`/properties/${encodeURIComponent(propertyId)}`, { auth: "public" })
      .then((result) => {
        if (active) setPropertyResult({ id: propertyId, property: result });
      })
      .catch(() => {
        if (active) setPropertyResult({ id: propertyId, property: null });
      });
    return () => {
      active = false;
    };
  }, [article?.propertyId]);
  if (loading)
    return (
      <main className="grid min-h-[70vh] place-items-center pt-20 text-slate-500">
        Loading article…
      </main>
    );
  if (!article)
    return (
      <main className="grid min-h-[70vh] place-items-center px-5 pt-20 text-center">
        <div>
          <h1 className="text-3xl font-bold">Article not found</h1>
          <Link
            to="/articles"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white"
          >
            <ArrowLeft size={17} /> All insights
          </Link>
        </div>
      </main>
    );
  const related = articles.filter((item) => item.slug !== slug).slice(0, 3);
  const share = async () => {
    if (navigator.share)
      await navigator.share({
        title: article.title,
        url: window.location.href,
      });
    else await navigator.clipboard.writeText(window.location.href);
  };
  return (
    <main className="bg-slate-50 pt-20">
      <article>
        <header className="bg-[#10233f] py-12 text-white sm:py-16">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              <ArrowLeft size={17} /> All insights
            </Link>
            <p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">
              {article.category}
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-.035em] text-white sm:text-5xl lg:text-[56px]">
              {article.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {article.excerpt}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-5 text-xs font-semibold text-slate-300 sm:text-sm">
              <span className="text-white">{article.author}</span>
              <span className="flex items-center gap-1.5">
                <CalendarDays size={16} /> {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 size={16} /> {article.read}
              </span>
              <button
                onClick={share}
                className="flex items-center gap-1.5 font-bold text-[#2563EB]"
              >
                <Share2 size={16} /> Share
              </button>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-5 pt-8 lg:px-8">
          <PropertyImage
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] max-h-[560px] w-full rounded-[28px] bg-slate-100 object-cover shadow-[0_24px_70px_rgba(15,23,42,.14)]"
          />
        </div>
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 sm:py-14 lg:grid-cols-[190px_minmax(0,720px)] lg:px-8">
          <aside className="hidden lg:block">
            <div className="sticky top-28 border-l border-slate-200 pl-5">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">
                In this article
              </p>
              <nav className="mt-4 space-y-3">
                {article.sections.map(([title], index) => (
                  <a
                    key={title}
                    href={`#section-${index + 1}`}
                    className="block border-l-2 border-slate-200 pl-3 text-sm leading-5 text-slate-500 transition hover:border-[#60A5FA] hover:text-slate-950"
                  >
                    {title}
                  </a>
                ))}
              </nav>
              <button
                onClick={share}
                className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-600"
              >
                <Share2 size={15} /> Share article
              </button>
            </div>
          </aside>

          <div>
            {property && <FeaturedProperty property={property} />}
            <p className="text-lg leading-8 text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-bold first-letter:leading-[.75] first-letter:text-[#2563EB] sm:text-xl sm:leading-9">
              {article.intro}
            </p>
            {article.sections.map(([title, body], index) => (
              <section
                id={`section-${index + 1}`}
                key={title}
                className="scroll-mt-28 border-t border-slate-200 pt-8 first-of-type:mt-10 mt-10"
              >
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-600 sm:text-[17px]">
                  {body}
                </p>
              </section>
            ))}
            <div className="mt-12 rounded-[24px] border border-blue-100 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-950">
                Need help with your property search?
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-500">
                Explore verified commercial properties or speak with an advisor
                for a focused shortlist based on your budget and preferred city.
              </p>
              <Link
                to={
                  article.propertyId
                    ? `/properties/${encodeURIComponent(article.propertyId)}`
                    : "/properties"
                }
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold text-white sm:w-auto"
              >
                {article.propertyId
                  ? "View featured property"
                  : "Explore properties"}{" "}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </article>
      <section className="border-t border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow">Keep exploring</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Continue reading
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/articles/${item.slug}`}
                className="group overflow-hidden rounded-[24px] border border-blue-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <PropertyImage
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
