import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import supabase from "../../supabase/supabaseClient";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate("/dashboard");
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;

        if (data.session) {
          navigate("/dashboard");
        } else {
          setMessage("Your account is ready. Check your email to confirm your address.");
          setMessageType("success");
        }
      }
    } catch (error) {
      setMessage(error.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin((current) => !current);
    setMessage("");
    setMessageType("");
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:py-14">
      <div className="hidden rounded-[2rem] bg-slate-950 p-10 text-white shadow-xl shadow-slate-950/10 lg:block xl:p-12">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <path d="M4 19V9m5 10V5m5 14v-7m5 7V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="mt-10 text-sm font-black uppercase tracking-[0.16em] text-indigo-300">A calmer job search</p>
        <h2 className="mt-4 max-w-md text-4xl font-black leading-tight tracking-tight xl:text-5xl">
          Keep every opportunity moving forward.
        </h2>
        <p className="mt-5 max-w-md text-lg leading-8 text-slate-300">
          Find roles, keep your applications organized, and remember what needs a follow-up.
        </p>
        <div className="mt-9 space-y-3">
          {[
            ["01", "Discover roles that fit"],
            ["02", "Track each application"],
            ["03", "Stay on top of next steps"],
          ].map(([number, label]) => (
            <div key={number} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-sm font-black text-indigo-300">{number}</span>
              <span className="font-semibold text-slate-100">{label}</span>
            </div>
          ))}
        </div>
        <Link to="/jobs" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-indigo-300">
          Explore open roles
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(51,65,85,0.10)] sm:p-9">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-indigo-600">
            {isLogin ? "Welcome back" : "Join ApplyFlow"}
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            {isLogin ? "Login to your account" : "Create your account"}
          </h1>
          <p className="mt-3 text-base leading-6 text-slate-500">
            {isLogin
              ? "Pick up where you left off with your job search."
              : "Start organizing your job search in one place."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="auth-email" className="mb-2 block text-sm font-bold text-slate-700">
            Email address
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="mb-5 h-12 w-full rounded-xl border border-slate-200 px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />

          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="auth-password" className="text-sm font-bold text-slate-700">
              Password
            </label>
            {!isLogin && <span className="text-xs font-medium text-slate-400">At least 6 characters</span>}
          </div>
          <div className="relative mb-5">
            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              className="h-12 w-full rounded-xl border border-slate-200 px-4 pr-16 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute inset-y-0 right-0 rounded-r-xl px-4 text-sm font-bold text-slate-500 hover:text-indigo-700"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-950 px-4 text-base font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Create account"}
          </button>
        </form>

        {message && (
          <p
            role={messageType === "error" ? "alert" : "status"}
            className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium leading-5 ${
              messageType === "error"
                ? "border border-red-100 bg-red-50 text-red-700"
                : "border border-emerald-100 bg-emerald-50 text-emerald-800"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-slate-600 sm:text-base">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            type="button"
            onClick={switchMode}
            className="ml-2 font-bold text-indigo-600 hover:text-indigo-800"
          >
            {isLogin ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </section>
  );
}

export default Auth;
