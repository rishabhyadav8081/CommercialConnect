import {
  ArrowUpRight,
  BadgeCheck,
  Handshake,
  MapPinned,
  ShieldCheck,
} from "lucide-react";

export default function AboutSection({ onEnquire }) {
  const values = [
    {
      icon: ShieldCheck,
      title: "Verified inventory",
      text: "Every listing is reviewed for clarity, availability and essential project details.",
    },
    {
      icon: MapPinned,
      title: "Market intelligence",
      text: "Focused knowledge of rents, yields, connectivity and growth corridors across Lucknow.",
    },
    {
      icon: Handshake,
      title: "Buyer-first advice",
      text: "Clear comparisons and patient guidance without unnecessary pressure.",
    },
  ];
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1400"
            alt="Real estate consultant discussing a property"
            className="aspect-[4/5] w-full rounded-[32px] object-cover shadow-[0_25px_70px_rgba(37,99,235,.12)] sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div className="absolute -bottom-6 right-4 max-w-[250px] rounded-2xl border border-blue-100 bg-white p-5 text-slate-900 shadow-2xl sm:right-8">
            <BadgeCheck className="text-blue-600" />
            <p className="mt-4 text-lg font-bold">
              Local advice. Confident decisions.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              From first shortlist to final site visit.
            </p>
          </div>
        </div>
        <div className="lg:pl-8">
          <p className="eyebrow">Why choose us</p>
          <h2 className="section-title">
            Real estate guidance built around you.
          </h2>
          <p className="section-copy">
            Commercial property decisions depend on rent, tenant quality,
            catchment, access and documentation. We make those factors easier
            to compare before you commit.
          </p>
          <div className="mt-9 space-y-6">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </span>
                <div>
                  <h3 className="font-bold text-slate-950">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => onEnquire("Speak with a property advisor")}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Speak with an advisor <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
