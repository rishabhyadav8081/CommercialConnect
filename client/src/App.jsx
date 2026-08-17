import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import Home from "./Home";
import PropertyDetail from "./Propertdetail";
import Navbar from "./Nav";
import PropertyLeadPopup from "./Popup";
import AboutUs from "./AboutUs";
import Footer from "./Footer";
import Privacy from "./Privacy";
import Articles from "./Articles";
import ArticleDetail from "./ArticleDetail";
import PropertyListings from "./PropertyListings";
import { UserLogin, UserProfile } from "./Account";

const Admin = lazy(() => import("./Admin"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadContext, setLeadContext] = useState("");

  const openLead = (context = "") => {
    setLeadContext(context);
    setLeadOpen(true);
  };
  const showMobileActions =
    pathname !== "/admin" &&
    !pathname.startsWith("/properties/") &&
    pathname !== "/login" &&
    pathname !== "/profile";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <ScrollManager />
      {pathname !== "/admin" && (
        <Navbar onEnquire={() => openLead("General website enquiry")} />
      )}
      <Suspense
        fallback={
          <main className="grid min-h-[70vh] place-items-center pt-20 text-slate-500">
            Loading…
          </main>
        }
      >
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/" element={<Home onEnquire={openLead} />} />
          <Route path="/properties" element={<PropertyListings />} />
          <Route path="/properties/:id" element={<PropertyDetail onEnquire={openLead} />} />
          <Route path="/propertyDetail/:id" element={<LegacyPropertyRoute />} />
          <Route path="/about" element={<AboutUs onEnquire={openLead} />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/PrivecyPolicy" element={<Navigate to="/privacy" replace />} />
          <Route path="/privacypolicy" element={<Navigate to="/privacy" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      {pathname !== "/admin" && (
        <Footer onEnquire={() => openLead("Footer enquiry")} />
      )}
      {pathname !== "/admin" && (
        <PropertyLeadPopup
          isOpen={leadOpen}
          context={leadContext}
          onClose={() => setLeadOpen(false)}
        />
      )}
      {showMobileActions && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur lg:hidden">
          <a
            href="tel:+919919944551"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white font-bold text-slate-800"
          >
            <Phone size={18} /> Call
          </a>
          <button
            onClick={() => openLead("Mobile quick enquiry")}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 font-bold text-white"
          >
            <MessageCircle size={18} /> Get advice
          </button>
        </div>
      )}
    </div>
  );
}

function LegacyPropertyRoute() {
  const id = useLocation().pathname.split("/").filter(Boolean).at(-1);
  return <Navigate to={`/properties/${encodeURIComponent(id || "")}`} replace />;
}
