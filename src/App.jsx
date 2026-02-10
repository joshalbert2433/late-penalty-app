import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Pages
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import AddPenaltyPage from "./pages/AddPenaltyPage";
import PenaltyListPage from "./pages/PenaltyListPage";
import AssignPenaltyPage from "./pages/AssignPenaltyPage";
import AddUserPage from "./pages/AddUserPage";
import PenaltyPage from "./pages/PenaltyPage";

// Layout
import DashboardLayout from "./layout/DashboardLayout";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check session on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <div className="h-screen flex justify-center items-center">Loading...</div>;

  // Protect routes with user
  if (!user) return <AuthPage onLogin={setUser} />;

  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/add-penalty" element={<AddPenaltyPage />} />
          <Route path="/penalty-list" element={<PenaltyListPage />} />
          <Route path="/assign-penalty" element={<AssignPenaltyPage />} />
          <Route path="/add-user" element={<AddUserPage />} />
          <Route path="/penalties" element={<PenaltyPage />} />
          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}
