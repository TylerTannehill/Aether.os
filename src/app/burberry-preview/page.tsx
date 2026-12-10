"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const field = "mt-2 w-full rounded-sm border border-[#a98a58] bg-[#fff8e8]/95 px-4 py-3 text-base text-[#24170d] outline-none focus:ring-2 focus:ring-[#8a292c]";
const button = "inline-flex items-center justify-center rounded-sm border border-[#a77b39] bg-[#741c22] px-7 py-3.5 text-base font-bold !text-[#fff4db] transition hover:bg-[#541419] focus-visible:ring-2 focus-visible:ring-[#741c22]";

function Ornament() {
  return <div aria-hidden="true" className="mx-auto flex w-full max-w-md items-center gap-3 text-[#60401f]"><span className="h-px flex-1 bg-current"/><span className="text-xl">❦</span><span className="h-px flex-1 bg-current"/></div>;
}

export default function BurberryPreviewPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const message = [
      `Destination: ${value("destination") || "Undecided"}`,
      `Approximate travel dates: ${value("dates") || "Flexible"}`,
      `Travelers: ${value("travelers") || "Not specified"}`,
      `Estimated budget: ${value("budget") || "Not specified"}`,
      "", "Additional details:", value("details") || "None provided",
    ].join("\n");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "burberry", name: value("name"), email: value("email"), phone: value("phone"), message }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen font-semibold text-[#24170d]" style={{ backgroundColor: "#f1dfb5", backgroundImage: "url('/burberry-parchment.webp')", backgroundSize: "cover", backgroundPosition: "center", color: "#24170d", fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-8 sm:py-8 lg:[zoom:0.75]">
        <div className="p-1.5 sm:p-2">
          <div className="px-4 sm:px-10">
            <header className="relative pt-5 text-center sm:pt-8">
              <div className="flex justify-end"><a href="/client-dashboard-preview" className="rounded-sm border border-[#b48b46] bg-[#741c22] px-4 py-2.5 text-sm font-bold !text-[#fff4db] hover:bg-[#541419]" style={{ color: "#fff4db" }}>Employee Login</a></div>
              <Image src="/burberry-logo.png" alt="Burberry Travel wax seal" width={220} height={220} priority className="mx-auto h-36 w-36 object-contain mix-blend-multiply sm:h-52 sm:w-52" />
              <p className="mt-2 text-3xl font-bold text-[#741c22] sm:text-5xl">Burberry Travel</p>
              <p className="mt-2 text-lg italic text-[#392719]">Travel Bridges Borders</p>
            </header>
            <section className="mx-auto max-w-3xl py-10 text-center sm:py-16">
              <Ornament />
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#392719]">Personal Travel Planning</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-[#541419] sm:text-6xl">The world is waiting.</h1>
              <p className="mt-4 text-xl italic sm:text-2xl">Where will your next adventure take you?</p>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg">Every great journey begins with a conversation. Tell us where you dream of going, and Bob will help you explore your options and find a trip that fits your plans.</p>
              <a href="#journey" style={{ color: "#fff4db" }} className={`${button} mt-8 w-full sm:w-auto`}>Begin Your Journey</a>
            </section>
            <Ornament />
            <section className="py-10 text-center sm:py-14">
              <h2 className="text-3xl font-bold text-[#741c22]">Dream. Discover. Depart.</h2>
              <div className="mt-8 grid gap-7 sm:grid-cols-3">
                {[["✧", "Dream", "Tell us where you would love to go."], ["✥", "Discover", "Explore travel options with personal guidance."], ["✦", "Depart", "Prepare for your next adventure."]].map(([symbol, title, copy]) => <div key={title}><div aria-hidden="true" className="text-4xl text-[#60401f]">{symbol}</div><h3 className="mt-2 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed">{copy}</p></div>)}
              </div>
            </section>
            <Ornament />
            <section id="journey" className="mx-auto max-w-2xl scroll-mt-6 py-10 sm:py-14">
              <h2 className="text-center text-3xl font-bold text-[#741c22] sm:text-4xl">Begin Your Journey</h2>
              <p className="mt-3 text-center leading-relaxed">Tell us a little about the trip you have in mind.</p>
              <form onSubmit={submit} className="mt-8 space-y-5 border border-[#a98a58] bg-[#fff4db]/75 p-4 sm:p-7">
                <fieldset disabled={status === "sending"} className="space-y-5">
                  <label className="block font-semibold">Full name<input name="name" autoComplete="name" required maxLength={150} className={field}/></label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block font-semibold">Email address<input name="email" type="email" autoComplete="email" required maxLength={254} className={field}/></label>
                    <label className="block font-semibold">Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={50} className={field}/></label>
                  </div>
                  <label className="block font-semibold">Where would you like to go?<input name="destination" maxLength={200} placeholder="A destination or somewhere new..." className={field}/></label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block font-semibold">Approximate travel dates<input name="dates" maxLength={150} placeholder="Flexible dates are welcome" className={field}/></label>
                    <label className="block font-semibold">Number of travelers<input name="travelers" type="number" min={1} max={100} className={field}/></label>
                  </div>
                  <label className="block font-semibold">Estimated budget (optional)<input name="budget" maxLength={100} placeholder="Your approximate trip budget" className={field}/></label>
                  <label className="block font-semibold">Tell us about your dream vacation<textarea name="details" rows={5} maxLength={3000} className={field} placeholder="Interests, preferences, gift certificate inquiries or anything else..."/></label>
                  <p className="text-sm leading-relaxed">Preview only: use test information. Inquiries are delivered to the Aether team inbox, not directly to Burberry Travel. This is not a confirmed booking.</p>
                  <button type="submit" style={{ color: "#fff4db" }} className={`${button} w-full disabled:opacity-60`} disabled={status === "sending"}>{status === "sending" ? "Sending your inquiry…" : "Send Travel Inquiry"}</button>
                </fieldset>
                <div aria-live="polite">
                  {status === "success" && <p className="border border-[#607344] bg-[#f4f4d9] p-3 text-[#365125]">Your inquiry was successfully submitted to the preview inbox. Thank you!</p>}
                  {status === "error" && <p role="alert" className="border border-[#741c22] bg-[#fff4db] p-3 text-[#741c22]">We couldn't send your inquiry. Please try again.</p>}
                </div>
              </form>
            </section>
            <Ornament />
            <section className="py-10 text-center sm:py-14">
              <h2 className="text-3xl font-bold text-[#741c22]">Give the Gift of Adventure</h2>
              <p className="mx-auto mt-4 max-w-lg leading-relaxed">Give someone the opportunity to explore somewhere new. Ask about Burberry Travel gift certificates.</p>
              <a href="#journey" className="mt-5 inline-block border-b border-[#741c22] pb-1 font-bold !text-[#541419]">Inquire About Gift Certificates</a>
            </section>
            <Ornament />
            <section className="py-10 text-center">
              <h2 className="text-3xl font-bold text-[#741c22]">Adventure Awaits.</h2>
              <p className="mt-3">Contact Bob Steiger</p>
              <a href="tel:+14192153062" className="mt-3 inline-block text-2xl font-bold !text-[#541419] underline decoration-[#a98a58] underline-offset-4">419-215-3062</a>
              <p className="mt-2 text-sm">Or send a travel inquiry using the form above.</p>
            </section>
            <section className="pb-8 text-center" aria-labelledby="other-businesses">
              <h2 id="other-businesses" className="text-2xl font-bold text-[#741c22] sm:text-3xl">See How Else We Can Help You</h2>
              <div className="mx-auto mt-5 grid max-w-2xl gap-3 sm:grid-cols-2">
                <a href="/ifetchu-preview" style={{ color: "#fff4db" }} className={`${button} flex flex-col items-center justify-center`}>
                  <span>iFetchU</span>
                  <span className="text-xs font-semibold">Private Transportation</span>
                </a>
                <a href="/lanai-preview" style={{ color: "#fff4db" }} className={button}>
                  Lanai Water Be Gone
                </a>
              </div>
            </section>
            <footer className="py-7 text-center text-base font-bold !text-[#24170d] sm:text-lg">
              <p>© {new Date().getFullYear()} Burberry Travel. All rights reserved.</p>
              <p className="mt-2">Webpage presented by <a href="https://aetheros.pro" className="font-extrabold !text-[#541419] underline decoration-2 underline-offset-4">Aether Systems LLC</a></p>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
