import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { supabase } from "../../lib/supabaseClient";
import { Button } from "../../Components/Button/Button";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      toast.error(error.message, { position: "bottom-center", theme: "dark", transition: Slide });
      return;
    }

    navigate("/admin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg text-ink px-4 transition-colors duration-300">
      <ToastContainer />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-line p-8 rounded-2xl space-y-4"
      >
        <h1 className="text-2xl font-display font-semibold text-ink text-center mb-2">
          Admin Login
        </h1>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
        />
        {!supabase && <p className="text-sm text-muted">Konfigurasi Supabase diperlukan untuk login admin.</p>}
        <Button type="submit" disabled={loading || !supabase} className="w-full justify-center">
          {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </div>
  );
}
