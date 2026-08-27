import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./auth";

export function RequireAuth() {
  const { user, ready } = useAuth();
  if (!ready) return <div className="splash"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
