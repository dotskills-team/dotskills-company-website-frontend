"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";

import { useAuth } from "@/providers/auth-provider";
import { getErrorMessage } from "@/lib/api/errors";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await login({ email: email.trim(), password });

      router.push("/admin/blogs");
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err, "Login failed. Please try again."));
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-4">
      {/* Colorful Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.22),transparent_40%),radial-gradient(circle_at_0%_100%,rgba(6,182,212,0.18),transparent_35%),radial-gradient(circle_at_100%_100%,rgba(236,72,153,0.18),transparent_35%)]" />

        {/* Blue glow */}
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/30 blur-[110px]" />

        {/* Purple glow */}
        <div className="absolute left-[35%] -top-40 h-[400px] w-[400px] rounded-full bg-violet-500/25 blur-[120px]" />

        {/* Pink glow */}
        <div className="absolute -right-32 top-[15%] h-[430px] w-[430px] rounded-full bg-pink-500/25 blur-[120px]" />

        {/* Cyan glow */}
        <div className="absolute -bottom-40 left-[15%] h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-[120px]" />

        {/* Orange glow */}
        <div className="absolute -bottom-40 -right-20 h-[400px] w-[400px] rounded-full bg-orange-400/15 blur-[120px]" />

        {/* Colorful grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* Decorative circles */}
        <div className="absolute left-[8%] top-[20%] h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.9)]" />

        <div className="absolute right-[12%] top-[18%] h-3 w-3 rounded-full bg-pink-400 shadow-[0_0_25px_rgba(244,114,182,0.9)]" />

        <div className="absolute bottom-[22%] left-[15%] h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_25px_rgba(167,139,250,0.9)]" />

        <div className="absolute bottom-[15%] right-[18%] h-4 w-4 rounded-full bg-blue-400 shadow-[0_0_25px_rgba(96,165,250,0.9)]" />

        {/* Decorative rings */}
        <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-cyan-400/10" />

        <div className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-blue-400/10" />

        <div className="absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full border border-pink-400/10" />

        <div className="absolute -right-16 top-[38%] h-72 w-72 rounded-full border border-violet-400/10" />

        {/* Small floating squares */}
        <div className="absolute left-[20%] top-[12%] h-2 w-2 rotate-45 bg-purple-400/70" />

        <div className="absolute right-[25%] top-[32%] h-2 w-2 rotate-45 bg-cyan-400/70" />

        <div className="absolute bottom-[30%] right-[10%] h-2 w-2 rotate-45 bg-pink-400/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Brand */}
        <div className="mb-6 text-center">
          {/* <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 shadow-[0_0_40px_rgba(59,130,246,0.45)]">
            <span className="text-xl font-black text-white">D</span>
          </div> */}

          <h2 className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-sm font-bold tracking-[0.25em] text-transparent">
            DOTSKILLS
          </h2>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          noValidate={false}
          className="space-y-5 rounded-3xl border border-white/15 bg-white/[0.09] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8"
        >
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Admin Login
            </h1>

            <p className="mt-1.5 text-sm text-slate-300">
              Sign in to manage your content
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@dotskills.com"
              required
              autoComplete="email"
              disabled={loading}
              className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white/[0.1] focus:ring-4 focus:ring-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
                disabled={loading}
                className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 pr-11 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-violet-400/60 focus:bg-white/[0.1] focus:ring-4 focus:ring-violet-400/10 disabled:cursor-not-allowed disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-all hover:-translate-y-0.5 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 hover:shadow-[0_15px_35px_rgba(99,102,241,0.4)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Signing in..." : "Sign in"}
          </button>

          
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} DotSkills. All rights reserved.
        </p>
      </div>
    </div>
  );
}