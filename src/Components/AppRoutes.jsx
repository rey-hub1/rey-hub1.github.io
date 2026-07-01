import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import Home from "../Pages/Home";
import NotFound from "../Pages/NotFound";
import AuthGuard from "./Admin/AuthGuard";

const AdminLogin = lazy(() => import("../Pages/Admin/AdminLogin"));
const AdminDashboard = lazy(() => import("../Pages/Admin/AdminDashboard"));

function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-screen bg-bg">
          <ClipLoader color="hsl(var(--accent))" />
        </div>
      }
    >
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
    </Suspense>
  );
}

export default AppRoutes;
