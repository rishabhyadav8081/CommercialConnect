import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import {
  FaInstagram as Instagram,
  FaLinkedinIn as Linkedin,
} from "react-icons/fa6";

export default function Footer({ onEnquire }) {
  return (
    <footer className="bg-[#10233f] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-5 sm:pb-8 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.7fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-3 text-white">
              <BrandLogo className="h-12 w-16" light />
              <span>
                <span className="block text-lg font-bold">
                  Commercial Connect
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">
                  Commercial Property Advisory
                </span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Verified offices, pre-leased assets, retail, banking spaces and
              warehouses across Lucknow, backed by clear advice and responsive service.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="social-link">
                <Instagram size={17} />
              </a>
              <a href="#" aria-label="LinkedIn" className="social-link">
                <Linkedin size={17} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="footer-title">Explore</h3>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/properties">Properties</Link>
              <Link to="/articles">Insights</Link>
              <button onClick={onEnquire}>Enquire</button>
            </div>
          </div>
          <div>
            <h3 className="footer-title">Company</h3>
            <div className="footer-links">
              <Link to="/about">About us</Link>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/#contact">Contact</Link>
              <Link to="/login" className="flex items-center gap-2">
                <UserRound size={13} /> Account
              </Link>
            </div>
          </div>
          <div>
            <h3 className="footer-title">Get in touch</h3>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href="tel:+919919944551"
                className="flex gap-3 hover:text-white"
              >
                <Phone size={17} className="mt-0.5 shrink-0 text-[#60A5FA]" />{" "}
                +91 99199 44551
              </a>
              <a
                href="mailto:hello@lucknowcommercial.in"
                className="flex gap-3 hover:text-white"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#60A5FA]" />{" "}
                hello@lucknowcommercial.in
              </a>
              <p className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#60A5FA]" />{" "}
                Lucknow
              </p>
            </div>
            <button
              onClick={onEnquire}
              className="mt-6 flex items-center gap-2 text-sm font-bold text-[#60A5FA]"
            >
              Talk to an advisor <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Commercial Connect. All rights
            reserved.
          </p>
          <p>
            Property details and prices are indicative and subject to
            availability.
          </p>
        </div>
      </div>
    </footer>
  );
}
