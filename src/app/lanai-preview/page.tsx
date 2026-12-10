"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const steps = [
  ["01", "Rain enters.", "Heavy rain can leave standing water inside your screened enclosure."],
  ["02", "Gravity takes over.", "The aluminum drainage device channels water out through openings at the base of the enclosure."],
  ["03", "Enjoy your lanai.", "Spend less time dealing with standing water and more time enjoying your outdoor space."],
];
const features = [
  ["Durable aluminum", "Built with aluminum for outdoor use."],
  ["No electricity", "Passive drainage without pumps or power."],
  ["Low-profile design", "Designed to sit at the base of your screen enclosure."],
  ["Simple operation", "Uses gravity to help move standing water outside."],
  ["Made for outdoor living", "Designed around the challenges of rainy weather."],
  ["Personalized solutions", "Talk with Bob about the right setup for your lanai."],
];
const photos = ["Standing water", "After heavy rain", "Drainage device", "Product detail", "Installed system", "Drainage results"];
const primary = "inline-flex items-center justify-center rounded-full bg-[#2469c7] px-7 py-3.5 font-semibold !text-white transition hover:bg-[#1855a9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400";
const secondary = "inline-flex items-center justify-center rounded-full border border-slate-500 px-7 py-3.5 font-semibold !text-white transition hover:bg-white/10";
const field = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base !text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default function LanaiPreviewPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lanaiwaterbgone", name: value("name"), email: value("email"), phone: value("phone"), message: value("message") }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch { setStatus("error"); }
  }
  return (
    <main className="min-h-screen overflow-hidden bg-[#080f1c] text-white" style={{ fontFamily: "Arial, Helvetica, sans-serif", color: "white" }}>
      <header className="bg-white text-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 sm:px-8">
          <Image src="/water-b-gone-logo.png" alt="Water b Gone" width={280} height={100} priority className="h-auto w-[155px] object-contain sm:w-[240px]" />
          <a href="/client-dashboard-preview" className="shrink-0 rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold !text-slate-800 hover:bg-slate-100 sm:px-5 sm:text-sm">Employee Login</a>
        </div>
      </header>
      <section className="relative isolate overflow-hidden px-5 py-20 text-center sm:py-28" style={{ background: "radial-gradient(ellipse at 50% 100%, #174775 0%, #101e32 48%, #080f1c 85%)" }}>
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300 sm:text-sm">Lanai drainage, reimagined</p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.06] tracking-tight !text-white sm:text-7xl">Let it rain.<span className="mt-2 block text-[#8fc8ff]">Enjoy your lanai.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">A simple, engineered solution to standing water. No pumps. No electricity. Just gravity.</p>
          <a href="#quote" className={`${primary} mt-8`}>Request a Quote</a>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1200 180" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-40 sm:h-40" fill="none"><path d="M0 100 Q150 0 300 100 T600 100 T900 100 T1200 100" stroke="#60a5fa" strokeWidth="2"/><path d="M0 130 Q150 30 300 130 T600 130 T900 130 T1200 130" stroke="#38bdf8"/><path d="M0 160 Q150 60 300 160 T600 160 T900 160 T1200 160" stroke="#60a5fa"/></svg>
      </section>
      <section className="bg-[#f5f7fa] px-5 py-16 !text-slate-900 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center"><p className="text-xs font-bold uppercase tracking-widest text-blue-700">How it works</p><h2 className="mt-3 text-3xl font-bold tracking-tight !text-slate-900 sm:text-5xl">Simple by design.</h2></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{steps.map(([number, title, description]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><p className="text-4xl font-bold text-blue-600">{number}</p><h3 className="mt-4 text-xl font-bold !text-slate-900">{title}</h3><p className="mt-2 leading-relaxed text-slate-600">{description}</p></article>)}</div>
          <div className="mt-20 text-center"><p className="text-xs font-bold uppercase tracking-widest text-blue-700">Product gallery</p><h2 className="mt-3 text-3xl font-bold tracking-tight !text-slate-900 sm:text-5xl">See the difference.</h2><p className="mt-3 text-slate-600">From standing water to a practical drainage solution.</p></div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">{photos.map((photo, index) => <figure key={photo} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-blue-100 text-slate-500"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/></svg><span className="text-xs">Photo {index + 1} · Coming soon</span></div><figcaption className="p-3 text-sm font-semibold text-slate-800 sm:p-4">{photo}</figcaption></figure>)}</div>
        </div>
      </section>
      <section className="px-5 py-16 sm:py-20" style={{ background: "radial-gradient(ellipse at top right, #183b60, #080f1c 65%)" }}>
        <div className="mx-auto max-w-6xl"><div className="text-center"><p className="text-xs font-bold uppercase tracking-widest text-sky-300">Engineered for everyday living</p><h2 className="mt-3 text-3xl font-bold tracking-tight !text-white sm:text-5xl">Built for rain. Built to last.</h2></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(([title, description]) => <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"><span aria-hidden="true" className="text-xl font-bold text-[#9bd34a]">✓</span><h3 className="mt-3 text-xl font-bold !text-white">{title}</h3><p className="mt-2 leading-relaxed text-slate-300">{description}</p></article>)}</div></div>
      </section>
      <section id="quote" className="scroll-mt-6 bg-[#f5f7fa] px-5 py-16 !text-slate-900 sm:py-20">
        <div className="mx-auto max-w-2xl"><div className="text-center"><p className="text-xs font-bold uppercase tracking-widest text-blue-700">Get a custom quote</p><h2 className="mt-3 text-3xl font-bold tracking-tight !text-slate-900 sm:text-5xl">Let's talk about your lanai.</h2><p className="mt-4 leading-relaxed text-slate-600">Tell Bob about your enclosure and the drainage issues you're experiencing.</p></div>
          <form onSubmit={submit} className="mt-8 space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <label className="block text-sm font-semibold text-slate-800">Your name<input name="name" autoComplete="name" required maxLength={120} className={field} placeholder="Full name" /></label>
            <label className="block text-sm font-semibold text-slate-800">Email address<input name="email" type="email" autoComplete="email" required maxLength={254} className={field} placeholder="you@example.com" /></label>
            <label className="block text-sm font-semibold text-slate-800">Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} placeholder="Your phone number" /></label>
            <label className="block text-sm font-semibold text-slate-800">Tell us about your lanai<textarea name="message" required maxLength={4000} rows={5} className={field} placeholder="Describe your enclosure, standing water and any other details..." /></label>
            <button type="submit" disabled={status === "sending"} className={`${primary} w-full disabled:opacity-60`}>{status === "sending" ? "Sending..." : "Request a Quote"}</button>
            {status === "success" && <p role="status" className="rounded-xl bg-green-50 p-4 font-semibold text-green-800">Your inquiry was successfully submitted to the preview inbox. Thank you!</p>}
            {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 font-semibold text-red-800">We couldn't send your inquiry. Please try again or call Bob directly.</p>}
          </form>
        </div>
      </section>
      <section className="bg-[#101e32] px-5 py-14 text-center"><p className="text-xs font-bold uppercase tracking-widest text-sky-300">Let's get in touch</p><h2 className="mt-3 text-3xl font-bold !text-white sm:text-4xl">Contact Bob Steiger</h2><a href="tel:+14192153062" className="mt-5 inline-block text-3xl font-bold !text-white sm:text-4xl">419-215-3062</a><div className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center"><a href="tel:+14192153062" className={primary}>Call Us</a><a href="sms:+14192153062" className={secondary}>Text Us</a></div><div className="mx-auto mt-12 max-w-xl"><h3 className="text-xl font-bold !text-white">See How Else We Can Help You</h3><div className="mt-5 grid gap-3 sm:grid-cols-2"><a href="/ifetchu-preview" className={secondary}>iFetchU</a><a href="/burberry-preview" className={secondary}>Burberry Travel</a></div></div></section>
      <footer className="bg-[#080f1c] px-5 py-7 text-center text-sm font-medium text-slate-300"><p>© 2026 Water b Gone. All rights reserved.</p><p className="mt-2">Webpage presented by <a href="https://aetheros.pro" className="font-bold !text-sky-300 hover:underline">Aether Systems LLC</a></p></footer>
    </main>
  );
}
