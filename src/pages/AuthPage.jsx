import { useState } from "react";
import { supabase } from "../supabaseClient";
import toast, { Toaster } from "react-hot-toast";

export default function AuthPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Login successful!");
      onLogin(data.user);
    }
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#1f2937_0,_#0b1020_45%,_#070a14_75%)]" />
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-cyan-400/30 blur-3xl" />
      <div className="absolute -bottom-36 -right-40 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,_rgba(255,255,255,0.05)_0,_rgba(255,255,255,0.02)_30%,_rgba(0,0,0,0)_60%)]" />

      {/* Login Form */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-lg p-6 sm:p-10 rounded-3xl shadow-[0_25px_60px_rgba(15,23,42,0.35)] border border-white/60 flex flex-col gap-6">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Late App</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Welcome back</h2>
            <p className="text-sm text-slate-500 mt-1">Sign in to manage schedules and penalties.</p>
          </div>
        <input
          type="email"
          placeholder="Email"
          className="p-3 border border-slate-200 rounded-xl w-full bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:border-blue-300"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-3 border border-slate-200 rounded-xl w-full bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:border-blue-300"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          disabled={loading}
          className="btn-3d w-full text-white px-6 py-3 rounded-xl font-bold transition disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span className="inline-flex items-center justify-center gap-3">
            {loading && <span className="loader" aria-hidden="true" />}
            {loading ? "Logging in..." : "Login"}
          </span>
        </button>
          <p className="text-xs text-slate-500 text-center">
            Protected access for authorized team members only.
          </p>
        </div>
      </div>

      {/* Toast container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { background: "#fff", color: "#111", padding: "12px 20px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
        }}
      />
    </div>
  );
}
