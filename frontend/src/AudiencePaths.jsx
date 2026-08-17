import { ArrowUpRight, Building2, KeyRound, Store } from "lucide-react";
import { motion } from "framer-motion";

const paths = [
  {
    eyebrow: "For growing brands",
    title: "Brand looking for spaces",
    copy: "Tell us your preferred location, size and budget. We’ll shortlist high-visibility retail, office and commercial spaces that fit your expansion plan.",
    action: "Share space requirement",
    context: "Brand looking for commercial space",
    icon: Store,
    accent: "bg-blue-600 text-white",
    iconStyle: "bg-white/15 text-sky-200",
  },
  {
    eyebrow: "For property owners",
    title: "Landowner looking for lease",
    copy: "Own a commercial property? Connect with verified brands and businesses looking to lease in Lucknow’s most active commercial corridors.",
    action: "List property for lease",
    context: "Landowner looking to lease property",
    icon: KeyRound,
    accent: "bg-[#10233f] text-white",
    iconStyle: "bg-white/10 text-amber-300",
  },
];

export default function AudiencePaths({ onEnquire }) {
  return (
    <section className="relative bg-white py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">How can we help?</p>
            <h2 className="section-title">The right space. The right tenant.</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-slate-500">
            Whether you are expanding your brand or unlocking the value of a property, our local team helps you move with clarity.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
          {paths.map(({ eyebrow, title, copy, action, context, icon: Icon, accent, iconStyle }) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-2xl p-5 shadow-[0_16px_48px_rgba(15,35,63,.12)] sm:rounded-[30px] sm:p-10 ${accent}`}
            >
              <Building2 className="absolute -bottom-14 -right-10 h-64 w-64 rotate-6 opacity-[.06]" strokeWidth={1} />
              <div className={`grid h-12 w-12 place-items-center rounded-2xl sm:h-14 sm:w-14 ${iconStyle}`}>
                <Icon size={25} />
              </div>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[.16em] text-white/60 sm:mt-9 sm:text-xs sm:tracking-[.18em]">{eyebrow}</p>
              <h3 className="mt-2 max-w-md text-2xl font-bold sm:mt-3 sm:text-4xl">{title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 sm:mt-4 sm:text-base sm:leading-7">{copy}</p>
              <button
                type="button"
                onClick={() => onEnquire(context)}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition group-hover:gap-3 sm:mt-8"
              >
                {action} <ArrowUpRight size={17} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
