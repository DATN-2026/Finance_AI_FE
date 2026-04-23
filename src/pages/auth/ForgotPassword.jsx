import { Link } from "react-router-dom";

const ForgotPassword = () => (
  <div className="route-soft-enter route-soft-enter-slow relative flex h-dvh items-center justify-center overflow-hidden bg-surface p-6 font-body text-on-surface">
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -left-[10%] -top-[10%] h-[50%] w-[50%] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute -bottom-[10%] -right-[10%] h-[50%] w-[50%] rounded-full bg-tertiary/5 blur-[120px]" />
    </div>

    <main className="relative z-10 grid h-full max-h-[calc(100dvh-3rem)] w-full max-w-[1080px] grid-cols-1 overflow-hidden rounded-[2.5rem] bg-surface-container-low shadow-2xl shadow-on-surface/5 md:grid-cols-2">
      <div className="relative hidden h-full min-h-[700px] overflow-hidden md:block">
        <img
          alt="Modern minimalist workspace"
          className="absolute inset-0 h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkcifD7R70_4aFMK8Ajj9k-Mabnkt7J1Ynetx_kSwH1HxYpwNwKC93YeROoFhm-AFfi3XgJqFwqsxnuiN2aPz6KDd3qqQuRDrrPbXlKQhDGX17zN0ecAi9Y6Elx5o7qcQmG-dFImXQ_6TF2sd0S571mFwD-o2VV8dOPfklCB-IsTeO-Obz2WZ7IiAGdNt1mwAYhditT5SnAgp0t8bLXNCHa273TqFF5wZIDeHXee1yZVe5o9ejQjRPdwDFxEZnYFcetxhuSNbyxdM"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
      </div>

      <div className="flex flex-col justify-center bg-surface-container-lowest px-8 py-16 md:px-16 lg:px-24">
        <div className="mb-12">
          <h1 className="mb-4 font-headline text-4xl font-extrabold tracking-tight text-on-surface md:whitespace-nowrap">
            Forgot Your Password?
          </h1>
          <p className="text-lg leading-relaxed text-on-surface-variant">
            Enter your email address and we will send you a new password
          </p>
        </div>

        <form className="space-y-8" onSubmit={(event) => event.preventDefault()}>
          <div className="space-y-3">
            <label
              className="ml-1 block font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              className="w-full rounded-xl border-0 bg-surface-container-low px-4 py-4 font-medium text-on-surface transition-all placeholder:text-outline/50 focus:bg-white focus:ring-2 focus:ring-primary/20"
              id="email"
              name="email"
              placeholder="name@example.com"
              type="email"
            />
          </div>

          <button
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-primary to-primary-container px-6 py-4 font-headline text-lg font-bold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
            type="submit"
          >
            Send New Password
          </button>
        </form>

        <div className="mt-12 flex flex-col items-center gap-6">
          <Link
            className="group flex items-center gap-2 font-bold text-primary transition-colors hover:text-primary-container"
            to="/login"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </main>
  </div>
);

export default ForgotPassword;
