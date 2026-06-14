import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";
import { useTheme } from "../../context/ThemeContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setForcedTheme } = useTheme();

  useEffect(() => {
    // Force light mode on this page, ignoring global user settings
    setForcedTheme("light");
    return () => setForcedTheme(null);
  }, [setForcedTheme]);

  const handleLogin = async (e) => {
    e.preventDefault();

    // Basic Validation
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
              Refined finance for the <span className="text-primary">modern curator.</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-on-secondary-container">
              Experience a digital concierge for your capital. Elegant, intuitive, and designed to
              breathe.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest p-8 shadow-[0_8px_32px_rgba(25,27,35,0.04)] md:p-12">
            <div className="mb-10 text-center md:text-left">
              <h2 className="mb-2 font-headline text-3xl font-bold text-on-surface">
                Welcome Back
              </h2>
              <p className="text-on-secondary-container">
                Please enter your details to access your studio.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="block px-1 font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Email Address
                </label>
                <input
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="curator@theatelier.com"
                  type="email"
                  name="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <label className="font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                    Password
                  </label>
                  <Link
                    className="text-[10px] font-bold uppercase tracking-wider text-primary transition-colors hover:text-primary-container"
                    to="/forgot-password"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <input
                  className="w-full rounded-xl bg-surface-container-low px-5 py-4 outline-none ring-1 ring-outline-variant/20 transition-all placeholder:text-outline-variant focus:bg-white focus:ring-2 focus:ring-primary/40"
                  placeholder="••••••••"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                className="w-full rounded-xl bg-gradient-to-br from-primary to-primary-container py-4 font-headline text-lg font-bold text-white shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm text-on-secondary-container">
                Don&apos;t have an account?{" "}
                <Link
                  className="font-bold text-primary decoration-2 underline-offset-4 hover:underline"
                  to="/register"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
