import { ArrowRight, CalendarDays, MessageCircle, Sparkles } from "lucide-react";

export default function Cta({ onEnquire }) {
  return (
    <section className="bg-white px-5 py-12 lg:px-8 lg:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-600 to-sky-500 px-6 py-14 text-white shadow-[0_30px_80px_rgba(37,99,235,.22)] sm:px-12 lg:px-16 lg:py-20">
        <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[60px] border-white/10" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-blue-100"><Sparkles size={15} /> Personalised shortlist</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Tell us the return you want. We’ll find the right asset.</h2>
            <p className="mt-5 max-w-xl leading-7 text-blue-50">Share your budget, preferred location and investment goal. Our Lucknow team will prepare a clear, focused shortlist.</p>
          </div>
          <div className="flex flex-col gap-3">
            <button onClick={() => onEnquire("Schedule a commercial property consultation")} className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-blue-700 transition hover:bg-blue-50"><CalendarDays size={19} /> Schedule a call</button>
            <a href="https://wa.me/919919944551?text=Hello%2C%20I%27m%20looking%20for%20commercial%20property%20in%20Lucknow." target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-4 font-bold transition hover:bg-white/10"><MessageCircle size={19} /> WhatsApp us <ArrowRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
