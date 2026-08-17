import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
} from "lucide-react";
import useArticles from "./useArticles";
import PropertyImage from "./PropertyImage";

export default function Articles() {
  const articles = useArticles();
  const [featured, ...moreArticles] = articles;

  if (!featured) {
    return (
      <main className="grid min-h-[70vh] place-items-center px-5 pt-20 text-center text-slate-500">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">No articles published yet</h1>
          <p className="mt-2">Published dashboard articles will appear here.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 pt-20">
      <section className="relative overflow-hidden bg-[#10233f] py-16 text-white sm:py-20">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow text-sky-300">Lucknow commercial intelligence</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-[-.035em] text-white sm:text-5xl">
            Market insights for better property decisions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Research, transaction guides and local perspectives for commercial
            buyers, occupiers and investors in Lucknow.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Link
            to={`/articles/${featured.slug}`}
            className="group grid overflow-hidden rounded-[28px] border border-blue-100 bg-white p-2 shadow-[0_20px_60px_rgba(37,99,235,.08)] md:grid-cols-[1.2fr_.8fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-slate-100 md:aspect-auto md:min-h-[400px]">
              <PropertyImage
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-[#2563EB]">
                Featured · {featured.category}
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-.025em] sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 line-clamp-3 leading-7 text-slate-500">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} /> {featured.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 size={14} /> {featured.read}
                </span>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-950">
                Read article
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>

          {moreArticles.length > 0 && (
            <div className="mb-6 mt-12 border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Latest articles
              </h2>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreArticles.map((article) => (
              <article
                key={article.slug}
                className="group overflow-hidden rounded-[24px] border border-blue-100 bg-white p-2 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <Link to={`/articles/${article.slug}`} className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-slate-100">
                    <PropertyImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#2563EB]">
                      {article.category}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight">
                      {article.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} /> {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock3 size={14} /> {article.read}
                      </span>
                    </div>
                    <span className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-950">
                      Read article{" "}
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
