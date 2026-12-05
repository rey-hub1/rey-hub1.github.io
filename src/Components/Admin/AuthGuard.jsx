import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { supabase } from "../../lib/supabaseClient";

export default function AuthGuard({ children }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return <Navigate to="/admin/login" replace />;
  }

  if (session === undefined) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg transition-colors duration-300">
        <ClipLoader color="#22c55e" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
