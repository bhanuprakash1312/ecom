import { useState } from "react";
import { ChevronLeft, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { api } from "../services/api";

export default function LoginPage({ onBack, onAuthSuccess }) {
  const [authMode, setAuthMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password || (authMode === "signup" && !form.name)) {
      setAuthError("Please fill in every field.");
      return;
    }
    setAuthError("");
    setLoading(true);
    try {
      let data;
      if (authMode === "login") {
        data = await api.login(form.email, form.password);
      } else {
        data = await api.signup(form.name, form.email, form.password);
      }
      onAuthSuccess(data.name, authMode);
    } catch (err) {
      setAuthError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="px-4 py-10 flex justify-center">
      <div className="w-full max-w-md">
        <button onClick={onBack} className="flex items-center gap-1 text-sm text-slate-600 font-medium mb-5">
          <ChevronLeft size={16} /> Back to shopping
        </button>

        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-7 sm:p-8">
          <div className="flex gap-2 mb-6 bg-slate-50 rounded-lg p-1">
            <button
              onClick={() => { if (!loading) { setAuthMode("login"); setAuthError(""); } }}
              disabled={loading}
              className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${authMode === "login" ? "bg-white shadow text-teal-650" : "text-slate-500"}`}
            >
              Log In
            </button>
            <button
              onClick={() => { if (!loading) { setAuthMode("signup"); setAuthError(""); } }}
              disabled={loading}
              className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${authMode === "signup" ? "bg-white shadow text-teal-650" : "text-slate-500"}`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="font-display font-bold text-xl text-slate-800 mb-1">
            {authMode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            {authMode === "login" ? "Log in to track orders and deals." : "Join Mela for personalised deals."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === "signup" && (
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Full name</label>
                <div className="flex items-center border border-slate-200 rounded-lg px-3 focus-within:border-teal-400">
                  <User size={16} className="text-slate-400" />
                  <input
                    type="text"
                    disabled={loading}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Priya Sharma"
                    className="flex-1 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
            )}
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Email</label>
              <div className="flex items-center border border-slate-200 rounded-lg px-3 focus-within:border-teal-400">
                <Mail size={16} className="text-slate-400" />
                <input
                  type="email"
                  disabled={loading}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="flex-1 px-3 py-2.5 text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Password</label>
              <div className="flex items-center border border-slate-200 rounded-lg px-3 focus-within:border-teal-400">
                <Lock size={16} className="text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  disabled={loading}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="flex-1 px-3 py-2.5 text-sm outline-none"
                />
                <button type="button" disabled={loading} onClick={() => setShowPassword((s) => !s)} className="text-slate-400">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError && <p className="text-xs text-red-500 font-medium">{authError}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm py-3 rounded-lg mt-2 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>
                  <span>Please wait...</span>
                </>
              ) : (
                authMode === "login" ? "Log In" : "Create Account"
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-slate-200 flex-1" />
            <span className="text-xs text-slate-400">or continue with</span>
            <div className="h-px bg-slate-200 flex-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" disabled={loading} className="border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50">Google</button>
            <button type="button" disabled={loading} className="border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50">Facebook</button>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            {authMode === "login" ? (
              <>New here?{" "}
                <button onClick={() => !loading && setAuthMode("signup")} className="text-teal-600 font-semibold disabled:opacity-50">Create an account</button>
              </>
            ) : (
              <>Already have an account?{" "}
                <button onClick={() => !loading && setAuthMode("login")} className="text-teal-600 font-semibold disabled:opacity-50">Log in</button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
