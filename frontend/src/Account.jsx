import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  LogOut,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { api } from "./api";
import BrandLogo from "./BrandLogo";

const EMPTY_FORM = { name: "", email: "", phone: "", password: "" };

export function UserLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (localStorage.getItem("adminToken"))
    return <Navigate to="/admin" replace />;
  if (localStorage.getItem("userToken"))
    return <Navigate to="/profile" replace />;

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await api(`/auth/${mode}`, {
        method: "POST",
        auth: "user",
        body: JSON.stringify(form),
      });
      const role = result.account?.role || result.user?.role || "user";
      if (role === "admin") {
        localStorage.removeItem("userToken");
        localStorage.setItem("adminToken", result.token);
        navigate("/admin");
      } else {
        localStorage.removeItem("adminToken");
        localStorage.setItem("userToken", result.token);
        navigate("/profile");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-slate-50 pt-20 lg:grid-cols-2">
      <section className="hidden bg-[#10233f] p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <BrandLogo className="h-12 w-16" light />
          <b>Commercial Connect</b>
        </Link>
        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#60A5FA]">
            Your property journey
          </p>
          <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight">
            A personal space for your property search.
          </h1>
          <p className="mt-5 leading-8 text-slate-400">
            Create an account to maintain your details and enjoy a smoother
            experience when speaking with our property advisors.
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={17} /> Your information stays private and secure.
        </p>
      </section>
      <section className="grid place-items-center px-5 py-12">
        <form
          onSubmit={submit}
          className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9"
        >
          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-950"
          >
            <ArrowLeft size={16} /> Back to website
          </Link>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#2563EB]">
            Secure account access
          </p> 
          <h2 className="mt-2 text-3xl font-bold">
            {mode === "login" ? "Welcome back" : "Create your profile"}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {mode === "login"
              ? "Use your account credentials to continue."
              : "It only takes a minute to get started."}
          </p>
          <div className="mt-7 space-y-4">
            {mode === "register" && (
              <label className="field-label">
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="field-input"
                  placeholder="Your full name"
                />
              </label>
            )}
            <label className="field-label">
              Email address
              <input
                required
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="field-input"
                placeholder="you@example.com"
              />
            </label>
            {mode === "register" && (
              <label className="field-label">
                Phone number
                <input
                  type="tel"
                  maxLength="10"
                  value={form.phone}
                  onChange={(e) =>
                    update("phone", e.target.value.replace(/\D/g, ""))
                  }
                  className="field-input"
                  placeholder="10-digit number"
                />
              </label>
            )}
            <label className="field-label">
              Password
              <input
                required
                minLength="8"
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                className="field-input"
                placeholder="Minimum 8 characters"
              />
            </label>
          </div>
          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-bold text-white disabled:opacity-60"
          >
            {loading
              ? "Please wait…"
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </button>
          <p className="mt-6 text-center text-sm text-slate-500">
            {mode === "login"
              ? "New to Commercial Connect?"
              : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="font-bold text-[#2563EB]"
            >
              {mode === "login" ? "Create account" : "Log in"}
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export function UserProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api("/auth/me", { auth: "user" })
      .then(setUser)
      .catch(() => {
        localStorage.removeItem("userToken");
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  async function save(event) {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      const updated = await api("/auth/profile", {
        method: "PUT",
        auth: "user",
        body: JSON.stringify({ name: user.name, phone: user.phone }),
      });
      setUser(updated);
      setSaved(true);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function logout() {
    localStorage.removeItem("userToken");
    navigate("/");
  }
  if (!user)
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50">
        <p className="text-slate-500">Loading your profile…</p>
      </main>
    );

  return (
    <main className="min-h-screen bg-[#F5F7FA] px-5 pb-16 pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[28px] bg-[#10233f] p-7 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <div>
                <p className="text-sm text-slate-400">Customer profile</p>
                <h1 className="mt-1 text-3xl font-bold">{user.name}</h1>
                <span className="mt-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold capitalize text-[#60A5FA]">
                  {user.role}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-bold text-slate-300 hover:bg-white/10"
            >
              <LogOut size={17} /> Log out
            </button>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
          <form
            onSubmit={save}
            className="rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="text-xl font-bold">Personal information</h2>
            <p className="mt-1 text-sm text-slate-500">
              Keep your contact details up to date.
            </p>
            <div className="mt-6 space-y-5">
              <label className="field-label">
                Full name
                <input
                  required
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="field-input"
                />
              </label>
              <label className="field-label">
                Email address
                <input
                  disabled
                  value={user.email}
                  className="field-input bg-slate-50 text-slate-500"
                />
              </label>
              <label className="field-label">
                Phone number
                <input
                  value={user.phone || ""}
                  maxLength="10"
                  onChange={(e) =>
                    setUser({
                      ...user,
                      phone: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className="field-input"
                />
              </label>
            </div>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            {saved && (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <CheckCircle2 size={17} /> Profile updated
              </p>
            )}
            <button className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white">
              <Save size={17} /> Save changes
            </button>
          </form>
          <aside className="h-fit rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm">
            <UserRound className="text-[#2563EB]" />
            <h3 className="mt-4 font-bold">Account details</h3>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Role
            </p>
            <p className="mt-1 font-semibold capitalize">{user.role}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Member since
            </p>
            <p className="mt-1 font-semibold">
              {new Date(`${user.created_at}Z`).toLocaleDateString()}
            </p>
            <p className="mt-5 text-xs leading-5 text-slate-400">
              Customer accounts cannot access the administration dashboard.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
