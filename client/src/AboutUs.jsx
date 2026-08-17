import {
  ArrowUpRight,
  BadgeCheck,
  HeartHandshake,
  MapPinned,
  Target,
} from "lucide-react";

export default function AboutUs({ onEnquire }) {
  const values = [
    [
      BadgeCheck,
      "Clarity before commitment",
      "We surface the details that matter, compare suitable options and keep the conversation straightforward.",
    ],
    [
      MapPinned,
      "Lucknow market intelligence",
      "Our research covers rents, yields, tenant demand, infrastructure and growth across Lucknow’s commercial corridors.",
    ],
    [
      HeartHandshake,
      "Relationships over transactions",
      "Responsive guidance continues from first discovery through visits, paperwork and handover.",
    ],
    [
      Target,
      "Relevant shortlists",
      "Your budget, purpose and preferred lifestyle shape every recommendation we make.",
    ],
  ];
  return (
    <main className="bg-slate-50 pt-20">
      <section className="relative overflow-hidden bg-[#10233f] py-24 text-white sm:py-32">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#60A5FA]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow text-[#60A5FA]">About Commercial Connect</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-.04em] sm:text-6xl lg:text-7xl">
            Local knowledge for serious commercial decisions.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            We help businesses and investors discover, compare and transact
            commercial property across Lucknow with clarity and confidence.
          </p>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1400"
              alt="Property advisory team"
              className="aspect-[4/3] rounded-[28px] object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="section-title">
              Advisory built around commercial outcomes.
            </h2>
            <p className="section-copy">
              The market can feel noisy. Our role is to make it understandable.
              We listen first, curate relevant options, share the facts clearly
              and arrange efficient visits—without pushing you toward a
              decision.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              From pre-leased investments and corporate offices to high-street
              retail and warehouses, every recommendation is matched to your
              return, occupancy or business objective.
            </p>
            <button
              onClick={() => onEnquire("About page consultation")}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-4 font-bold text-white"
            >
              Meet your property advisor <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {values.map(([Icon, title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 p-7 sm:p-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eff6ff] text-[#2563EB]">
                  <Icon />
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
