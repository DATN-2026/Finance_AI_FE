import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import authService from "../../services/authService";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      showToast.error("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showToast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await authService.register(formData.name, formData.email, formData.password);
      showToast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      showToast.error(parseError(error, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      description="Start with the essentials: transactions, categories, budgets, and a dashboard that keeps the month understandable."
      eyebrow="Create your workspace"
      title="Build a financial routine you can actually maintain."
    >
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b5cff]">
          Get started
        </p>
        <h2 className="mt-2 font-headline text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[2.15rem]">
          Create your account
        </h2>
        <p className="mt-2 text-sm leading-5 text-slate-500">
          Set up your VaultAI workspace with a few details.
        </p>

        <form className="mt-5 space-y-3" onSubmit={handleRegister}>
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-700" htmlFor="register-name">
              Full name
            </label>
            <input
              autoComplete="name"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
              id="register-name"
              name="name"
              onChange={handleChange}
              placeholder="Your full name"
              type="text"
              value={formData.name}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-700" htmlFor="register-email">
              Email address
            </label>
            <input
              autoComplete="email"
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
              id="register-email"
              name="email"
              onChange={handleChange}
              placeholder="name@example.com"
              type="email"
              value={formData.email}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700" htmlFor="register-password">
                Password
              </label>
              <input
                autoComplete="new-password"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
                id="register-password"
                name="password"
                onChange={handleChange}
                placeholder="Create password"
                type="password"
                value={formData.password}
              />
            </div>
            <div className="space-y-1.5">
              <label
                className="block text-sm font-bold text-slate-700"
                htmlFor="register-confirm-password"
              >
                Confirm password
              </label>
              <input
                autoComplete="new-password"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
                id="register-confirm-password"
                name="confirmPassword"
                onChange={handleChange}
                placeholder="Repeat password"
                type="password"
                value={formData.confirmPassword}
              />
            </div>
          </div>

          <button
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0b5cff] px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(11,92,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Creating account..." : "Create account"}
            {!loading ? (
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            ) : null}
          </button>
        </form>

        <div className="mt-4 border-t border-slate-200 pt-4 text-center">
          <p className="text-sm text-slate-500">
            Already have an account?{" "}
            <Link className="font-extrabold text-[#0b5cff] hover:underline" to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AuthShell>
  );
};

export default Register;
