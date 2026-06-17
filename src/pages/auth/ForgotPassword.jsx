import { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import authService from "../../services/authService";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

const maskEmail = (email) => {
  const [name, domain] = email.split("@");
  if (!name || !domain) return email;

  const visibleName = name.slice(0, Math.min(2, name.length));
  return `${visibleName}${"*".repeat(Math.max(3, name.length - visibleName.length))}@${domain}`;
};

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      showToast.error("Please enter your email address.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.forgotPassword(email.trim());
      setSubmittedEmail(email.trim());
      showToast.success(result?.message || "A new password has been sent to your email.");
    } catch (error) {
      const isAccountLookupError =
        error.response?.status === 404 ||
        error.response?.data?.code === 1002 ||
        error.code === 1002;

      showToast.error(
        isAccountLookupError
          ? "Unable to send a new password. Check the email address or contact the administrator."
          : parseError(error, "Unable to send a new password. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      description="Request a new password by email, then sign in and replace it with a password only you know."
      eyebrow="Account access"
      title="A clear path back to your workspace."
    >
      {submittedEmail ? (
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <span className="material-symbols-outlined text-[24px]">mark_email_read</span>
          </span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-600">
            Email sent
          </p>
          <h2 className="mt-2 font-headline text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[2.15rem]">
            Check your inbox
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            A new password was generated and sent to{" "}
            <strong className="font-extrabold text-slate-800">{maskEmail(submittedEmail)}</strong>.
          </p>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined mt-0.5 text-[19px] text-[#0b5cff]">
                shield
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-900">What to do next</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Check your Inbox or Spam folder, sign in with the password in the email, then
                  change it from Settings.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Link
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0b5cff] px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(11,92,255,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0]"
              to="/login"
            >
              Continue to sign in
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-extrabold text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#0b5cff]"
              to="/"
            >
              Back to home
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0b5cff]">
            <span className="material-symbols-outlined text-[24px]">lock_reset</span>
          </span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0b5cff]">
            Password recovery
          </p>
          <h2 className="mt-2 font-headline text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[2.15rem]">
            Get a new password
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Enter the email address associated with your VaultAI account.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-slate-700" htmlFor="recovery-email">
                Email address
              </label>
              <input
                autoComplete="email"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0b5cff] focus:bg-white focus:ring-4 focus:ring-blue-100"
                id="recovery-email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                required
                type="email"
                value={email}
              />
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined mt-0.5 text-[19px] text-amber-700">
                  warning
                </span>
                <p className="text-xs leading-5 text-amber-900">
                  Sending this request immediately replaces your current password. Use the new
                  password delivered by email for your next sign-in.
                </p>
              </div>
            </div>

            <button
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0b5cff] px-5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(11,92,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={loading}
              type="submit"
            >
              {loading ? "Sending new password..." : "Email me a new password"}
              {!loading ? (
                <span className="material-symbols-outlined text-[18px]">outgoing_mail</span>
              ) : null}
            </button>
          </form>

          <div className="mt-5 border-t border-slate-200 pt-5 text-center">
            <Link className="text-sm font-extrabold text-[#0b5cff] hover:underline" to="/login">
              Back to sign in
            </Link>
          </div>
        </div>
      )}
    </AuthShell>
  );
};

export default ForgotPassword;
