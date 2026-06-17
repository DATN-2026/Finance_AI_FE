import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import authService from "../../services/authService";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      showToast.error("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.login(email, password);
      showToast.success("Login successfully!");

      const isAdmin = result.user?.role === "admin";
      navigate(isAdmin ? "/admin/dashboard" : "/dashboard");
    } catch (error) {
      showToast.error(parseError(error, "Login failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      description="Track transactions, manage monthly budgets, and ask questions about your financial data in one focused workspace."
      eyebrow="Welcome back"
      title="Return to a clearer view of your money."
    >
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b5cff]">Sign in</p>
        <h2 className="mt-3 font-headline text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-4xl">
          Welcome back
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Enter your account details to continue to VaultAI.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700" htmlFor="login-email">
              Email address
            </label>
            <input
              autoComplete="username"
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
              id="login-email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@example.com"
              type="email"
              value={email}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <label className="text-sm font-bold text-slate-700" htmlFor="login-password">
                Password
              </label>
              <Link
                className="text-xs font-bold text-[#0b5cff] transition-colors hover:text-[#0049c7] hover:underline"
                to="/forgot-password"
              >
                Forgot password?
              </Link>
            </div>
            <input
              autoComplete="current-password"
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
              id="login-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              type="password"
              value={password}
            />
          </div>

          <button
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0b5cff] px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(11,92,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Signing in..." : "Sign in"}
            {!loading ? (
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            ) : null}
          </button>
        </form>

        <div className="mt-7 border-t border-slate-200 pt-6 text-center">
          <p className="text-sm text-slate-500">
            New to VaultAI?{" "}
            <Link className="font-extrabold text-[#0b5cff] hover:underline" to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </AuthShell>
  );
};

export default Login;
