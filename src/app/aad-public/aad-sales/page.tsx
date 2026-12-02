import type { Metadata } from "next";
import Link from "next/link";
import { Archive, Fingerprint, Clapperboard, Radio, UserRound, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Mostly Declassified | Aether After Dark",
  description: "Curiosity has no curfew. Discover Aether After Dark.",
  robots: { index: false, follow: false },
};

const pillars = [
  { number: "01", title: "The Archive", icon: Archive, subtitle: "Discover the unknown.", description: "Explore historical mysteries, declassified documents, unexplained phenomena, and unconventional theories. Discover external research sources and follow the leads that interest you." },
  { number: "02", title: "The Investigation", icon: Fingerprint, subtitle: "Follow the evidence.", description: "Work alongside Lyra, your AI research companion. Connect evidence, develop theories, explore contradictions, and assess the strength of your findings. Build upon published investigations, challenge individual claims, or connect seemingly unrelated mysteries." },
  { number: "03", title: "The Studio", icon: Clapperboard, subtitle: "Bring your discoveries to life.", description: "Transform your research into narrated documentaries, audio experiences, visual presentations, and written dossiers. Give your investigation a story worth sharing." },
  { number: "04", title: "The Feed", icon: Radio, subtitle: "See what others have uncovered.", description: "Explore investigations published by other users. Watch, listen, read, and discover new connections. Build upon their work, challenge their conclusions with evidence, or simply enjoy the mysteries." },
];

const actions = [
  { title: "Build Upon", text: "Take an existing investigation further with new evidence or a fresh line of inquiry." },
  { title: "Challenge", text: "Question a specific finding, present contradictory evidence, or propose an alternative explanation." },
  { title: "Connect", text: "Link separate investigations and explore whether the evidence supports a relationship." },
];

export default function AfterDarkSalesPage() {
  return (
    <main className="relative min-h-screen text-sm overflow-hidden bg-[#090a0b] text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(ellipse at 50% 10%, #42191c 0%, transparent 45%), repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #ffffff05 6px)" }} />
      <header className="relative mx-auto grid max-w-5xl grid-cols-2 items-center gap-3 border-b border-[#292929] px-6 py-5 md:grid-cols-3 md:px-10">
        <Link href="/aad-public" className="inline-flex items-center gap-2 text-xs tracking-wider text-[#aaaaaa] hover:text-white"><ArrowLeft size={15} /> RETURN TO TRANSMISSION</Link>
        <div className="col-span-2 row-start-1 text-center md:col-span-1 md:col-start-2">
          <div className="text-2xl font-black tracking-[0.32em] text-[#eeeeee] md:text-4xl">AETHER</div>
          <div className="mt-2 text-xs font-bold tracking-[0.35em] text-[#a34848] md:text-base">AFTER DARK</div>
        </div>
        <Link href="/login-aad" aria-label="Enter After Dark" className="justify-self-end rounded-md border border-[#934044] bg-[#792d31] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#943b40] md:col-start-3 md:row-start-1 md:px-6">ENTER <span aria-hidden="true" className="ml-1 inline-block h-3 w-16 bg-[#090a0b] align-middle" /></Link>
      </header>
      <div className="relative mx-auto max-w-4xl px-5 md:px-7">
        <section className="border-b border-[#292929] py-12 text-center md:py-16">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#b96868]">TRANSMISSION 002 — MOSTLY DECLASSIFIED</p>
          <Fingerprint className="mx-auto my-4 text-[#a34848]" size={36} strokeWidth={1.4} />
          <h1 className="text-3xl font-black tracking-tight text-[#eeeeee] md:text-4xl">Curiosity has no curfew.</h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-5 text-[#aaaaaa] md:text-base">Explore <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">the unexplained</span>. Investigate <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">the unknown</span>. Share <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">what you discover</span>.</p>
          <div className="mt-5 inline-block rotate-[-5deg] border-2 border-[#934044] px-4 py-1 font-mono text-xs font-bold tracking-[0.25em] text-[#b96868]">MOSTLY DECLASSIFIED</div>
        </section>
        <section className="border-b border-[#292929] py-5">
          <p className="font-mono text-xs tracking-widest text-[#b96868]">ACCESS AUTHORIZATION</p>
          <div className="mt-3 w-full rounded-xl border border-[#934044] bg-[#151011] px-4 py-4 sm:px-5">
            <div className="grid items-center gap-4 text-center md:grid-cols-[auto_minmax(0,1fr)_auto] md:text-left">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#b96868]">AFTER DARK MEMBERSHIP</p>
                <div className="mt-1 whitespace-nowrap"><span className="text-4xl font-black text-white">$2.99</span><span className="ml-2 text-xs text-[#aaaaaa]">/ month</span></div>
              </div>
              <div className="md:border-l md:border-[#38282a] md:pl-4">
                <p className="text-sm font-semibold">One membership. Four experiences. Endless mysteries.</p>
                <p className="mt-1 text-xs leading-5 text-[#aaaaaa]"><span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">Whether you investigate, create, or simply explore what others have discovered, there is a place for your curiosity.</span></p>
              </div>
              <Link href="/login-aad" className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-md border border-[#934044] bg-[#792d31] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition hover:bg-[#943b40]">REQUEST CLEARANCE</Link>
            </div>
            <p className="mt-3 border-t border-[#38282a] pt-2 text-center text-[10px] leading-4 text-[#999999]">Planned membership pricing and features. Availability and usage limits will be confirmed at launch.</p>
          </div>
        </section>
        <section className="border-b border-[#292929] py-8">
          <p className="font-mono text-xs tracking-widest text-[#b96868]">SECTION 01 — WHAT IS AFTER DARK?</p>
          <h2 className="mt-3 text-2xl font-bold">For the <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">naturally</span> curious.</h2>
          <p className="mt-3 max-w-3xl leading-6 text-[#b5b5b5]">Aether After Dark is an AI-powered research <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">and creative</span> environment designed for exploring conspiracy theories, historical mysteries, unexplained <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">phenomena</span>, and unconventional ideas. <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">Follow the</span> evidence. Challenge assumptions. Develop your own theories. Draw your own conclusions.</p>
          <p className="mt-3 max-w-3xl leading-5 text-[#999999]">Lyra helps you <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">distinguish</span> evidence <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">from speculation</span>, consider alternative explanations, and identify gaps in your research. An assessment of evidentiary support is not proof that a theory is true.</p>
        </section>
        <section className="border-b border-[#292929] py-8">
          <p className="font-mono text-xs tracking-widest text-[#b96868]">SECTION 02 — YOUR CLEARANCE</p>
          <h2 className="mt-3 text-2xl font-bold">Four ways to explore.</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {pillars.map(({ number, title, icon: Icon, subtitle, description }) => (
              <article key={number} className="relative overflow-hidden rounded-lg border border-[#38282a] bg-[#121213] p-4">
                <span className="absolute right-5 top-5 font-mono text-xs text-[#777777]">FILE / {number}</span>
                <Icon size={24} strokeWidth={1.5} className="mb-3 text-[#b96868]" />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm font-semibold text-[#b96868]">{subtitle}</p>
                <p className="mt-3 text-sm leading-5 text-[#b5b5b5]">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="border-b border-[#292929] py-8">
          <p className="font-mono text-xs tracking-widest text-[#b96868]">SECTION 03 — THE CONNECTIONS</p>
          <h2 className="mt-3 text-2xl font-bold">Every <span className="bg-[#eeeeee] text-transparent select-none [box-decoration-break:clone]">investigation</span> is a thread.</h2>
          <p className="mt-2 text-lg font-semibold text-[#b96868]">What happens when you connect them?</p>
          <p className="mt-3 max-w-3xl leading-5 text-[#b5b5b5]">One discovery can become someone else's starting point. Published investigations can inspire new branches, rebuttals, and connections while preserving the original author's work.</p>
          <div className="relative mx-auto mt-5 max-w-lg rounded-lg border border-[#38282a] bg-[#101011] p-3 sm:p-4">
            <svg viewBox="0 0 360 260" className="w-full" role="img" aria-label="Illustrative investigation network showing a published case branching into supporting research and a challenge, which connect into a new hypothesis">
              <g fill="none" stroke="#a34848" strokeWidth="1.5"><path d="M180 57 L88 101 M180 57 L272 101 M88 153 L180 204 M272 153 L180 204" /></g>
              <g fill="#191719" stroke="#794044"><rect x="105" y="7" width="150" height="50" rx="4"/><rect x="8" y="101" width="160" height="52" rx="4"/><rect x="192" y="101" width="160" height="52" rx="4"/><rect x="100" y="204" width="160" height="50" rx="4"/></g>
              <g fill="#b96868" fontSize="10" textAnchor="middle" fontFamily="monospace"><text x="180" y="24">████ USER 001</text><text x="88" y="118">████ USER 027</text><text x="272" y="118">████ USER 043</text><text x="180" y="221">████ USER 089</text></g>
              <g fill="#eeeeee" fontSize="11" textAnchor="middle"><text x="180" y="42"><tspan fill="transparent">Original</tspan> investigation</text><text x="88" y="137"><tspan fill="transparent">Supporting</tspan> research</text><text x="272" y="137">Contradictory evidence</text><text x="180" y="240">A new hypothesis</text></g>
              <g fill="#eeeeee" aria-hidden="true"><rect x="129" y="32" width="39" height="12"/><rect x="38" y="127" width="54" height="12"/></g>
              <g fill="#aaaaaa" fontSize="9" textAnchor="middle"><text x="105" y="78">Builds upon</text><text x="255" y="78">Challenges</text><text x="180" y="183">Connects</text></g>
              <g fill="#b96868"><circle cx="180" cy="57" r="3"/><circle cx="88" cy="101" r="3"/><circle cx="272" cy="101" r="3"/><circle cx="180" cy="204" r="3"/></g>
            </svg>
            <p className="mt-3 text-center font-mono text-[10px] tracking-wider text-[#888888]">ILLUSTRATIVE INVESTIGATION NETWORK</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">{actions.map(action => <article key={action.title} className="border-l-2 border-[#934044] bg-[#141414] p-4"><h3 className="font-bold">{action.title}</h3><p className="mt-2 text-sm leading-6 text-[#aaaaaa]">{action.text}</p></article>)}</div>
        </section>
        <section className="border-b border-[#292929] py-8">
          <p className="font-mono text-xs tracking-widest text-[#b96868]">SECTION 04 — IDENTITY PROTECTION</p>
          <div className="mt-4 grid items-center gap-4 md:grid-cols-[1fr_1.5fr]">
            <div className="rounded-lg border border-[#38282a] bg-[#141414] p-5 text-center"><UserRound className="mx-auto mb-3 text-[#888888]" size={32}/><div className="text-lg font-bold">████████ User 001</div><p className="mt-3 font-mono text-[10px] tracking-widest text-[#b96868]">PUBLIC IDENTITY: REDACTED</p></div>
            <div><h2 className="text-xl font-bold">Your identity is not the story.</h2><p className="mt-3 leading-5 text-[#b5b5b5]">Your public identity is a numbered pseudonym. Investigations are designed to remain private until you choose to publish them. Your account and billing information are not part of your public profile.</p></div>
          </div>
        </section>

      </div>
      <footer className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-[#292929] px-6 py-5 font-mono text-[10px] tracking-wider text-[#999999] md:px-10 md:text-xs"><span>FILE: AAD-002</span><span aria-label="Information redacted" className="h-3 w-24 bg-[#b5b5b5]"/><span>END TRANSMISSION</span></footer>
    </main>
  );
}
