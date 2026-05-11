import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Basic Validation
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
    <div className="route-soft-enter route-soft-enter-slow relative flex h-dvh items-center justify-center overflow-x-hidden overflow-y-hidden bg-surface p-6 font-body text-on-background">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-tertiary/5 blur-[120px]" />
      </div>

      <main className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="hidden flex-col gap-8 pr-12 md:flex">
          <div className="space-y-4">
            <div className="font-headline text-2xl font-black tracking-tighter text-primary">
              The Atelier
            </div>
            <h1 className="font-headline text-5xl font-extrabold leading-tight tracking-tight text-on-surface">
              Join <span className="text-primary">The Atelier.</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-on-secondary-container">
              Curating your financial future with precision. Experience the premier circle for
              mindful wealth management.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest p-8 shadow-[0_8px_32px_rgba(25,27,35,0.04)] md:p-12">
            <div className="mb-10 text-center md:text-left">
              <h2 className="mb-2 font-headline text-3xl font-bold text-on-surface">
                Create Account
              </h2>
              <p className="text-on-secondary-container">Enter your details to join the studio.</p>
            </div>

            <form className="space-y-5" onSubmit={handleRegister}>
              <div className="space-y-2">
                <label className="block px-1 font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Full Name
                </label>
                <input
                  name="name"
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="Julian Vane"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="block px-1 font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Email Address
                </label>
                <input
                  name="email"
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="curator@theatelier.com"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  name="password"
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="Password"
                  type="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <input
                  name="confirmPassword"
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="Confirm"
                  type="password"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>

              <button
                className="w-full rounded-xl bg-gradient-to-br from-primary to-primary-container py-4 font-headline text-lg font-bold text-white shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm text-on-secondary-container">
                Already have an account?{" "}
                <Link
                  className="font-bold text-primary decoration-2 underline-offset-4 hover:underline"
                  to="/login"
                >
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
