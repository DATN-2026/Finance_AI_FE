import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import authService from "../../services/authService";

const ProtectedRoute = ({ requireAdmin = false }) => {
  const location = useLocation();
  const token = localStorage.getItem("accessToken");
  const [state, setState] = useState({
    error: "",
    loading: requireAdmin,
    user: null,
  });

  useEffect(() => {
    let isMounted = true;

    if (!token || !requireAdmin) {
      return undefined;
    }

    authService
      .getCurrentUser()
      .then((user) => {
        if (isMounted) {
          setState({ error: "", loading: false, user });
        }
      })
      .catch(() => {
        if (isMounted) {
          setState({
            error: "Unable to verify administrator permission.",
            loading: false,
            user: null,
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [requireAdmin, token]);

  if (!token) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  if (!requireAdmin) {
    return <Outlet />;
  }

  if (state.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d1b] text-slate-200">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-5 shadow-2xl shadow-blue-950/30">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 animate-pulse rounded-full bg-blue-400" />
            <span className="text-sm font-semibold tracking-wide">Verifying admin access</span>
          </div>
        </div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d1b] px-6 text-slate-200">
        <div className="max-w-md rounded-3xl border border-red-400/20 bg-red-500/10 p-8 text-center shadow-2xl shadow-red-950/20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-300">
            Access check failed
          </p>
          <h1 className="mt-3 text-2xl font-black text-white">{state.error}</h1>
          <p className="mt-3 text-sm text-slate-300">
            Please sign in again or contact an administrator.
          </p>
        </div>
      </div>
    );
  }

  if (state.user?.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d1b] px-6 text-slate-200">
        <div className="max-w-md rounded-3xl border border-amber-300/20 bg-amber-400/10 p-8 text-center shadow-2xl shadow-amber-950/20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-200">403</p>
          <h1 className="mt-3 text-3xl font-black text-white">Admin access required</h1>
          <p className="mt-3 text-sm text-slate-300">
            Your account does not have permission to open the admin console.
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
