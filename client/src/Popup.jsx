import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Phone, ShieldCheck, X } from "lucide-react";
import { api } from "./api";

export default function PropertyLeadPopup({ isOpen, onClose, context = "" }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    const close = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [isOpen, onClose]);

  const closePopup = () => {
    setSuccess(false);
    setError("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api("/leads", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          message: [
            context && `Context: ${context}`,
            formData.message && `Requirement: ${formData.message}`,
          ]
            .filter(Boolean)
            .join("\n") || "Callback requested",
          source: "Enquiry popup",
        }),
      });
      setSuccess(true);
      setFormData({ name: "", phone: "", message: "" });
    } catch {
      setError(
        "We couldn't submit the form. Please call or WhatsApp us instead.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] grid items-start justify-items-center overflow-y-auto p-3 py-5 overscroll-contain sm:place-items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Property enquiry"
        >
          <motion.button
            aria-label="Close enquiry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 h-full w-full bg-[#10233f]/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="relative my-auto w-full max-w-lg overflow-hidden rounded-[22px] bg-white shadow-2xl sm:rounded-[28px]"
          >
            <button
              onClick={closePopup}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              aria-label="Close"
            >
              <X size={19} />
            </button>
            {success ? (
              <div className="px-5 py-12 text-center sm:px-8 sm:py-16">
                <CheckCircle2 size={58} className="mx-auto text-emerald-600" />
                <h2 className="mt-5 text-3xl font-bold">Enquiry received.</h2>
                <p className="mt-3 leading-7 text-slate-500">
                  A property advisor will contact you shortly.
                </p>
                <button
                  onClick={onClose}
                  className="mt-7 rounded-full bg-blue-600 px-7 py-3.5 font-bold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="bg-[#10233f] px-5 pb-6 pt-7 text-white sm:px-9 sm:pb-7 sm:pt-8">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#60A5FA]">
                    <ShieldCheck size={16} /> Private consultation
                  </div>
                  <h2 className="mt-4 pr-10 text-2xl font-bold tracking-tight sm:text-3xl">
                    Get expert property advice.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Share your requirements and we’ll help with current
                    availability, prices and site visits.
                  </p>
                </div>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 p-5 sm:p-9"
                >
                  <label className="field-label">
                    Full name
                    <input
                      autoFocus
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="field-input"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="field-label">
                    Phone number
                    <input
                      required
                      type="tel"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value.replace(/\D/g, ""),
                        })
                      }
                      className="field-input"
                      placeholder="10-digit number"
                    />
                  </label>
                  <label className="field-label">
                    Requirement
                    <textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="field-input min-h-24 resize-none"
                      placeholder="Property type, budget or preferred area"
                    />
                  </label>
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <button
                    disabled={loading}
                    className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white disabled:opacity-60"
                  >
                    {loading ? "Submitting…" : "Request a callback"}
                  </button>
                  <a
                    href="tel:+919919944551"
                    className="flex items-center justify-center gap-2 text-sm font-bold text-slate-600"
                  >
                    <Phone size={16} /> Or call +91 99199 44551
                  </a>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
