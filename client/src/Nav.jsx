import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, Phone, UserRound, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const links = [
  ["Home", "/"],
  ["Properties", "/properties"],
  ["About", "/about"],
  ["Insights", "/articles"],
];

export default function Navbar({ onEnquire }) {
  const [open, setOpen] = useState(false);
  const userLoggedIn = Boolean(localStorage.getItem("userToken"));
  const adminLoggedIn = Boolean(localStorage.getItem("adminToken"));
  const accountPath = adminLoggedIn ? "/admin" : userLoggedIn ? "/profile" : "/login";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 lg:h-[76px] lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2" aria-label="Commercial Connect home">
          <BrandLogo className="h-10 w-14 lg:h-12 lg:w-16" />
          <span>
            <span className="block text-[15px] font-extrabold leading-none tracking-tight text-[#10233f] sm:text-[17px]">Commercial Connect</span>
            <span className="mt-1 block text-[8px] font-bold uppercase tracking-[.2em] text-blue-600 sm:mt-1.5 sm:text-[9px]">Lucknow Property Advisory</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full bg-slate-50 p-1 lg:flex">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-950"}`}>
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a href="tel:+919919944551" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:text-blue-700" aria-label="Call us"><Phone size={17} /></a>
          <Link to={accountPath} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:text-blue-700" aria-label="Account"><UserRound size={17} /></Link>
          <button onClick={onEnquire} className="ml-1 flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            Get advice <ArrowRight size={16} />
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm lg:hidden" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 shadow-2xl lg:hidden">
          {links.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-slate-100 py-4 font-semibold text-slate-700">{label}<ArrowRight size={16} /></Link>)}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href="tel:+919919944551" className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 font-semibold"><Phone size={17} /> Call</a>
            <Link to={accountPath} onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 font-semibold"><UserRound size={17} /> Account</Link>
            <button onClick={() => { setOpen(false); onEnquire(); }} className="col-span-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white">Get advice</button>
          </div>
        </div>
      )}
    </header>
  );
}
