import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import NotFound from "../Pages/NotFound";
import AdminLogin from "../Pages/Admin/AdminLogin";
import AdminDashboard from "../Pages/Admin/AdminDashboard";
import AuthGuard from "./Admin/AuthGuard";

function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="admin/login" element={<AdminLogin />} />
      <Route
        path="admin"
        element={
          <AuthGuard>
            <AdminDashboard />
          </AuthGuard>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
