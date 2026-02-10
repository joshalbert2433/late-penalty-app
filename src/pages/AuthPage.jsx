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
    <div className="relative h-screen w-screen flex items-center justify-center">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1591696331116-8f13c178f63e?auto=format&fit=crop&w=1470&q=80')" }}
      />
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Login Form */}
      <div className="relative z-10 bg-white/90 backdrop-blur-sm p-10 rounded-3xl shadow-xl w-full max-w-md flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="p-3 border border-gray-300 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-3 border border-gray-300 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 w-full transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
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
