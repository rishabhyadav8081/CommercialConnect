import { useState } from "react";
import { CheckCircle2, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { api } from "./api";

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fields = new FormData(e.currentTarget);
    try {
      await api("/leads", {
        method: "POST",
        body: JSON.stringify({
          name: fields.get("name"),
          phone: fields.get("phone"),
          email: fields.get("email"),
          message: `${fields.get("propertyType")}: ${fields.get("message") || "Callback requested"}`,
          source: "Contact form",
        }),
      });
      setSent(true);
    } catch {
      setError(
        "We couldn't send your enquiry. Please call or WhatsApp us instead.",
      );
    } finally {
      setLoading(false);
    }
  };

  const info = [
    [Phone, "Call us", "+91 99199 44551", "tel:+919919944551"],
    [
      Mail,
      "Email",
      "hello@lucknowcommercial.in",
      "mailto:hello@lucknowcommercial.in",
    ],
    [MapPin, "Service area", "Lucknow, Uttar Pradesh", null],
    [Clock3, "Availability", "Monday–Saturday, 9 AM–7 PM", null],
  ];
  return (
    <section id="contact" className="bg-white py-16 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let’s find your next property.</h2>
          <p className="section-copy">
            Speak with our property team for availability, pricing, floor plans
            or a personalised shortlist.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {info.map(([Icon, label, value, href]) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-700">
                  <Icon size={19} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block font-bold text-slate-900 hover:text-[#2563EB]"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-bold text-slate-900">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-blue-100 bg-[#f4f8ff] p-5 shadow-[0_20px_60px_rgba(37,99,235,.08)] sm:p-9">
          {sent ? (
            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
              <CheckCircle2 size={54} className="text-emerald-600" />
              <h3 className="mt-5 text-2xl font-bold">
                Thanks for reaching out.
              </h3>
              <p className="mt-3 max-w-sm leading-7 text-slate-500">
                Your enquiry has been sent. Our team will contact you shortly.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-7 font-bold text-[#2563EB]"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold tracking-tight">
                Request a callback
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Share a few details and our team will contact you.
              </p>
              <form
                onSubmit={submit}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                <label className="field-label">
                  Full name
                  <input
                    name="name"
                    required
                    className="field-input"
                    placeholder="Your name"
                  />
                </label>
                <label className="field-label">
                  Phone number
                  <input
                    name="phone"
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    className="field-input"
                    placeholder="10-digit number"
                  />
                </label>
                <label className="field-label sm:col-span-2">
                  Email address
                  <input
                    name="email"
                    type="email"
                    className="field-input"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="field-label sm:col-span-2">
                  What are you looking for?
                  <select name="propertyType" className="field-input">
                    <option>Pre-leased commercial space</option>
                    <option>Pre-leased office</option>
                    <option>Banking space</option>
                    <option>Showroom / retail</option>
                    <option>Warehouse</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label className="field-label sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    className="field-input min-h-28 resize-none"
                    placeholder="Budget, preferred Lucknow area, or any questions"
                  />
                </label>
                {error && (
                  <p className="sm:col-span-2 text-sm text-red-600">{error}</p>
                )}
                <button
                  disabled={loading}
                  className="sm:col-span-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Request callback"} <Send size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
