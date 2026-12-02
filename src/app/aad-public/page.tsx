
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aether After Dark",
  description: "Curiosity has no curfew.",
  robots: {
    index: false,
    follow: false,
  },
};


function EvidenceBoard() {
  const papers = [
    { x: 7, y: 22, angle: -12, title: "FIELD REPORT", code: "AAD / 001" },
    { x: 86, y: 23, angle: 9, title: "INTERCEPT LOG", code: "AAD / 003" },
    { x: 12, y: 76, angle: 8, title: "INTERNAL MEMO", code: "AAD / 007" },
    { x: 89, y: 78, angle: -10, title: "CASE SUMMARY", code: "AAD / 009" },
  ];
  const photos = [
    { x: 19, y: 43, angle: 8, kind: "tower", label: "FIG. 01 — SIGNAL" },
    { x: 80, y: 47, angle: -9, kind: "sky", label: "FIG. 02 — UNKNOWN" },
    { x: 29, y: 87, angle: -7, kind: "mountain", label: "FIG. 03 — LOCATION" },
    { x: 71, y: 88, angle: 11, kind: "tower", label: "FIG. 04 — OBSERVATION" },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, #292021 0%, #090a0b 72%)" }} />
      <div className="absolute inset-0 opacity-25 lg:opacity-75">
        {papers.map((p) => (
          <div key={p.code} className="absolute w-[150px] border border-[#a39b8b] bg-[#c4bca9] p-3 font-mono text-[#292624] shadow-[5px_10px_22px_#000] sm:w-[190px]" style={{left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) rotate(${p.angle}deg)`}}>
            <div className="absolute left-1/2 top-1 h-2.5 w-2.5 rounded-full bg-[#a52d32] shadow-[1px_2px_3px_#000]" />
            <div className="mt-2 text-[8px] tracking-widest">{p.code} · RESTRICTED</div>
            <div className="mt-1 border-b border-[#625d54] pb-1 text-[11px] font-bold">{p.title}</div>
            <div className="mt-3 space-y-1.5">
              {[92, 68, 100, 81, 96, 55, 88, 74, 100, 61].map((w,i) => <div key={i} className="flex items-center gap-1"><span className="text-[5px] leading-none">{i % 2 ? "REF" : "LOG"}</span><span className="h-[5px] bg-[#171717]" style={{width: `${w}%`}} /></div>)}
            </div>
            <div className="mt-3 rotate-[-9deg] border-2 border-[#8b3030] text-center text-[12px] font-black tracking-widest text-[#8b3030]">CLASSIFIED</div>
          </div>
        ))}
        {photos.map((p) => (
          <div key={p.label} className="absolute w-[145px] bg-[#c7c3b8] p-2 pb-3 shadow-[4px_9px_20px_#000] sm:w-[190px]" style={{left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) rotate(${p.angle}deg)`}}>
            <div className="absolute left-1/2 top-0.5 z-10 h-2.5 w-2.5 rounded-full bg-[#a52d32] shadow-[1px_2px_3px_#000]" />
            <svg viewBox="0 0 180 112" className="block w-full" xmlns="http://www.w3.org/2000/svg">
              <rect width="180" height="112" fill="#777b7b" />
              <path d="M0 76 L32 54 53 72 91 39 132 69 155 49 180 67 V112 H0Z" fill="#414647" />
              <path d="M0 92 Q45 75 90 91 T180 86 V112 H0Z" fill="#242728" />
              {p.kind === "tower" && <g stroke="#191c1d" strokeWidth="2" fill="none"><path d="M70 94 L91 17 112 94 M77 70 H105 M82 50 H100 M86 34 H96 M77 70 L100 50 M82 50 L105 70 M91 17 V5 M75 27 H107"/><path d="M30 95 V66 H55 V95 M33 72 H51 M122 96 V79 H160 V96" fill="#282b2c"/></g>}
              {p.kind === "sky" && <g><ellipse cx="112" cy="31" rx="19" ry="4" fill="#292b2b"/><ellipse cx="112" cy="29" rx="8" ry="4" fill="#3c4040"/><path d="M91 19 H98 M91 19 V26 M133 19 H126 M133 19 V26 M91 43 H98 M91 43 V36 M133 43 H126 M133 43 V36" stroke="#c4c4c4" fill="none"/></g>}
              {p.kind === "mountain" && <path d="M0 83 L45 22 76 65 110 13 180 88 V112 H0Z" fill="#333738"/>}
              {Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i*4} H180`} stroke="#fff" strokeOpacity=".06" />)}
              <rect x="4" y="4" width="172" height="104" fill="none" stroke="#bbb" strokeOpacity=".4" />
            </svg>
            <div className="mt-2 text-[8px] font-mono font-bold tracking-tight text-[#292929]">{p.label}</div>
          </div>
        ))}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none">
          <g stroke="#a52b32" strokeWidth="1.7" opacity=".85" strokeLinecap="round" vectorEffect="non-scaling-stroke">
            <path d="M70 145 L190 350 L120 685 L290 790 L70 145 M860 155 L800 390 L890 705 L710 800 L860 155 M190 350 L800 390 M120 685 L890 705 M290 790 L710 800" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-0" style={{background: "radial-gradient(ellipse at center, #090a0b 0%, rgba(9,10,11,.98) 27%, rgba(9,10,11,.82) 40%, rgba(9,10,11,.15) 69%, rgba(9,10,11,.48) 100%)"}} />
    </div>
  );
}

export default function AfterDarkPublicPage() {
  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#090a0b] text-[#e5e5e5]">

      <EvidenceBoard />

      {/* Header */}
      <header className="relative z-10 mx-6 flex flex-col items-center gap-5 border-b border-[#292929] py-6 md:mx-12 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
        <div className="hidden md:block" aria-hidden="true" />
        <div className="text-center">
          <div className="text-3xl font-bold tracking-[0.32em] md:text-5xl">AETHER</div>
          <div className="mt-2 text-base font-semibold tracking-[0.35em] text-[#a34848] md:text-xl">AFTER DARK</div>
        </div>
        <Link
          href="/login-aad"
          aria-label="Enter After Dark"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#934044] bg-[#792d31] px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:border-[#b35357] hover:bg-[#943b40] hover:shadow-[0_0_25px_rgba(148,59,64,0.18)] md:justify-self-end"
        >
          ENTER <span aria-hidden="true" className="inline-block bg-[#090a0b] px-1 text-transparent">AFTER DARK</span>
        </Link>
      </header>

      {/* Main Transmission */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">

        <div className="mb-6 text-xs font-medium tracking-[0.18em] text-[#999999] md:text-sm">
          TRANSMISSION 001 — PUBLIC ACCESS
        </div>

        {/* Fingerprint */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="46"
          height="46"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#a34848"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mb-8"
          aria-hidden="true"
        >
          <path d="M2 12a10 10 0 0 1 18-6" />
          <path d="M2 16h.01" />
          <path d="M21.8 16c.2-2 .2-5-.2-6" />
          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 12 0c0 1 0 3-.5 5" />
          <path d="M8.5 22c.5-1 1.5-3 1.5-6" />
          <path d="M14 13c0 2 0 6-1 9" />
          <path d="M10 12a2 2 0 0 1 4 0" />
          <path d="M17.5 21c.5-1 .8-2 1-3" />
        </svg>

        {/* Headline */}
        <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-[#eeeeee] md:text-5xl">
          Are you ready to believe?
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#aaaaaa] md:text-lg">
          Every secret leaves a trace. Every mystery leaves a trail.
          How far are you willing to follow it?
        </p>

        {/* Four Pillars */}
        <p className="mt-7 text-sm tracking-wide text-[#858585]">
          Discover. Investigate. Create. Publish.
        </p>

        {/* Learn More — redacted */}
        <Link
          href="/aad-public/aad-sales"
          aria-label="Learn more"
          className="mt-6 inline-flex min-h-14 min-w-[250px] items-center justify-center gap-2 rounded-md border border-[#934044] bg-[#792d31] px-8 py-4 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:border-[#b35357] hover:bg-[#943b40] hover:shadow-[0_0_25px_rgba(148,59,64,0.18)]"
        >
          LEARN <span aria-hidden="true" className="inline-block bg-[#090a0b] px-1 text-transparent">MORE</span>
        </Link>


      </section>

      {/* Footer */}
      <footer className="relative z-10 mx-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292929] py-6 text-[10px] tracking-wider text-[#999999] md:mx-12 md:text-xs">

        <span>EST. 12.02.2026</span>

        {/* Redacted Information */}
        <div
          className="h-3 w-28 bg-[#b5b5b5]"
          aria-label="Information redacted"
        />

        <span>END TRANSMISSION</span>

      </footer>

    </main>
  );
}
