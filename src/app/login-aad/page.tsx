"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { ArrowLeft, Fingerprint, Eye, EyeOff, Lock } from "lucide-react";

export default function AfterDarkLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const supabase = createClient();
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const changeMode = (next: typeof mode) => {
    setMode(next);
    setNotice("");
    setPassword("");
    setShowPassword(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setNotice("");
    const normalizedEmail = email.trim().toLowerCase();
    try {
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
          redirectTo: `${window.location.origin}/update-password`,
        });
        if (error) throw error;
        setNotice("If an account exists, a recovery link will be sent to your email.");
        return;
      }
      const { data, error } = mode === "register"
        ? await supabase.auth.signUp({ email: normalizedEmail, password })
        : await supabase.auth.signInWithPassword({ email: normalizedEmail, password });
      if (error) throw error;
      if (!data.session || !data.user) {
        if (mode !== "register") throw new Error("Unable to verify your session.");
        changeMode("login");
        setNotice("Check your email for a confirmation link, then return here to authenticate.");
        return;
      }
      const response = await fetch("/api/auth/select-campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: "aad" }),
      });
      if (!response.ok) throw new Error("Unable to prepare your After Dark identity. Please try again.");
      router.replace("/aad/dashboard");
      router.refresh();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#090a0b] text-sm text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(ellipse at 50% 35%, #42191c 0%, transparent 60%), repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #ffffff05 6px)" }} />
      <header className="relative mx-auto grid w-full max-w-5xl items-center gap-3 border-b border-[#292929] px-6 py-5 md:grid-cols-3 md:px-10">
        <Link href="/aad-public" className="inline-flex items-center gap-2 text-xs tracking-wider text-[#aaaaaa] hover:text-white"><ArrowLeft size={15} /> RETURN TO TRANSMISSION</Link>
        <div className="text-center"><div className="text-2xl font-black tracking-[0.32em] text-[#eeeeee] md:text-4xl">AETHER</div><div className="mt-2 text-xs font-bold tracking-[0.35em] text-[#a34848] md:text-base">AFTER DARK</div></div>
      </header>
      <section className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#b96868]">TRANSMISSION 003 — RESTRICTED ACCESS</p>
          <Fingerprint className="mx-auto my-4 text-[#a34848]" size={38} strokeWidth={1.4} />
          <h1 className="text-3xl font-black tracking-tight text-[#eeeeee]">Identify yourself.</h1>
          <p className="mt-3 text-[#aaaaaa]">Your identity is required. Its disclosure is not.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-[#794044] bg-[#151213] p-5 sm:p-6">
          <p className="mb-5 font-mono text-xs tracking-widest text-[#b96868]">{mode === "register" ? "REQUEST CLEARANCE" : mode === "reset" ? "CREDENTIAL RECOVERY" : "IDENTITY VERIFICATION"}</p>
          <label htmlFor="aad-email" className="block text-xs tracking-wider text-[#aaaaaa]">EMAIL ADDRESS</label>
          <input id="aad-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} disabled={loading} placeholder="Enter your email address" className="mt-2 w-full rounded-md border border-[#444444] bg-[#090a0b] px-3 py-3 text-sm outline-none focus:border-[#b96868]" />
          {mode !== "reset" && <>
          <label htmlFor="aad-password" className="mt-4 block text-xs tracking-wider text-[#aaaaaa]">PASSWORD</label>
          <div className="relative mt-2"><input id="aad-password" type={showPassword ? "text" : "password"} autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={mode === "register" ? 6 : undefined} value={password} onChange={(event) => setPassword(event.target.value)} disabled={loading} placeholder="••••••••••••" className="w-full rounded-md border border-[#444444] bg-[#090a0b] py-3 pl-3 pr-12 text-sm outline-none focus:border-[#b96868]" /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center px-3 text-[#999999]">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </>}
          {mode === "login" && <div className="mt-3 text-right"><button type="button" disabled={loading} onClick={() => changeMode("reset")} className="text-xs text-[#b96868] hover:text-white">Forgot credentials?</button></div>}
          <button type="submit" disabled={loading} className="mt-5 w-full rounded-md border border-[#934044] bg-[#792d31] px-4 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-[#943b40] disabled:opacity-50">{loading ? "PROCESSING…" : mode === "register" ? "REQUEST CLEARANCE" : mode === "reset" ? "SEND RECOVERY LINK" : "AUTHENTICATE"}</button>
          <div className="mt-5 border-t border-[#38282a] pt-4 text-center"><p className="text-xs text-[#aaaaaa]">{mode === "login" ? "No existing clearance?" : "Already have clearance?"}</p><button type="button" disabled={loading} onClick={() => changeMode(mode === "login" ? "register" : "login")} className="mt-2 text-xs font-bold tracking-wider text-[#b96868] hover:text-white">{mode === "login" ? "REQUEST CLEARANCE" : "RETURN TO AUTHENTICATION"}</button></div>
          {notice && <p role="status" className="mt-4 text-center text-xs leading-5 text-[#aaaaaa]">{notice}</p>}
          <p className="mt-4 text-center text-[10px] text-[#999999]">By continuing, you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
        </form>
        <div className="mt-5 text-center"><Lock size={15} className="mx-auto mb-2 text-[#888888]"/><p className="font-mono text-[10px] tracking-widest text-[#999999]">PUBLIC IDENTITY: REDACTED</p><div aria-label="Information redacted" className="mx-auto mt-2 h-3 w-28 bg-[#eeeeee]"/></div>
      </section>
      <footer className="relative mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-[#292929] px-6 py-5 font-mono text-[10px] tracking-wider text-[#999999] md:px-10"><span>FILE: AAD-003</span><span aria-label="Information redacted" className="h-3 w-24 bg-[#eeeeee]"/><span>END TRANSMISSION</span></footer>
    </main>
  );
}
