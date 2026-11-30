"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const guides = [
  {
    "category": "Getting Started",
    "id": "welcome",
    "title": "Welcome to Aether Personal",
    "intro": "Aether Personal brings personal goals, notes, conversations and selected connected context together. Lyra helps you make sense of that information and consider practical next steps.",
    "subhead": "Start with what matters to you",
    "details": [
      "Open your Personal Dashboard.",
      "Create a meaningful goal.",
      "Start a conversation with Lyra.",
      "Connect other Aether products only if useful."
    ]
  },
  {
    "category": "Getting Started",
    "id": "dashboard",
    "title": "Personal Dashboard & Conversations",
    "intro": "The Dashboard brings My Goals, Progress Meter, Notes to Self, Connections and your available personal context into view. Personal Conversations provides a dedicated space to talk with Lyra alongside your goals and notes.",
    "subhead": "Two complementary experiences",
    "details": [
      "Use the Dashboard to review your current picture.",
      "Use Conversations to explore ideas and work through decisions."
    ]
  },
  {
    "category": "Meet Lyra",
    "id": "lyra",
    "title": "Meet Lyra — Personality & Conversation",
    "intro": "Lyra is the conversational AI assistant within Aether Personal. Her personality is designed to be approachable, supportive, thoughtful and candid, making conversations feel natural rather than like filling out a form.",
    "subhead": "Conversation with a purpose",
    "details": [
      "Ask for help organizing thoughts, exploring options or breaking down a goal.",
      "Tell Lyra when you prefer a different tone or level of detail.",
      "Treat suggestions as possibilities, not instructions."
    ]
  },
  {
    "category": "Memory & Context",
    "id": "memory",
    "title": "What Lyra Remembers",
    "intro": "Lyra can use retained conversational context to help future conversations build on earlier ones. The memory view lets you inspect what Lyra remembers about you rather than relying on an assumption that everything has been retained.",
    "subhead": "Review your remembered context",
    "details": [
      "Review the information shown in Lyra’s memory or notebook view.",
      "Tell Lyra when a remembered detail is inaccurate or outdated.",
      "Do not assume every conversation detail is permanently remembered."
    ]
  },
  {
    "category": "Memory & Context",
    "id": "notes",
    "title": "Notes to Self",
    "intro": "Notes to Self provides a place to record thoughts, reminders and information you want to keep visible. These notes are shared with the Personal conversation experience as context.",
    "subhead": "Make notes useful",
    "details": [
      "Record priorities, ideas or reminders in your own words.",
      "Revisit notes as circumstances change."
    ]
  },
  {
    "category": "Personal Goals",
    "id": "goals",
    "title": "My Goals & Progress Tracking",
    "intro": "Personal goals give you a way to define what you want to achieve and review progress through the Progress Meter. Goals can be personal, professional or simply about building better everyday habits.",
    "subhead": "Make progress visible",
    "details": [
      "Create a goal that reflects an outcome you care about.",
      "Break larger ambitions into manageable steps.",
      "Keep your recorded progress aligned with what you have actually accomplished."
    ]
  },
  {
    "category": "Connected Ecosystem",
    "id": "connections",
    "title": "Clarity Through Connection",
    "intro": "Personal can use selected context from other Aether products when you choose to connect them. Connections add useful signals without turning Personal into another organizational workspace.",
    "subhead": "Connect what matters",
    "details": [
      "Review Connections on the Personal Dashboard.",
      "Choose the products relevant to your life.",
      "Review the available context in the You area."
    ]
  },
  {
    "category": "Connected Ecosystem",
    "id": "work",
    "title": "Political & Business — Understanding Your Workday",
    "intro": "Connecting Aether Political or Aether Business gives Lyra context about the time you have spent working today, based on recorded profile-status activity in the connected product.",
    "subhead": "Understand the work signal",
    "details": [
      "Review time spent in your connected Political or Business workspace.",
      "Use that context when discussing your workload and personal priorities."
    ]
  },
  {
    "category": "Connected Ecosystem",
    "id": "social",
    "title": "Aether Social — Personal & Professional Context",
    "intro": "A Social connection adds selected context about your social activity and professional background. This helps Lyra understand more than just your workday or the information you type into a conversation.",
    "subhead": "Supported context",
    "details": [
      "Aggregate likes and comments and counts of new messages or notifications.",
      "Professional profile information, including experience and education.",
      "Supported job postings from Aether Social."
    ]
  },
  {
    "category": "Trust & Control",
    "id": "control",
    "title": "Your Context, Your Decisions",
    "intro": "Personal is intended to help you make informed choices using the context available to it. Connections and remembered information should be reviewed deliberately.",
    "subhead": "Stay in control",
    "details": [
      "Review connected products and the context available to Lyra.",
      "Share only information you are comfortable providing.",
      "Verify important information before acting on AI-generated suggestions."
    ]
  }
];

const expandedChapters: Record<string, { heading: string; body: string }[]> = {
  "welcome": [
    {
      "heading": "Your own pace",
      "body": "You do not need to connect another product to begin. Start with a conversation or a goal and build context over time."
    },
    {
      "heading": "A practical first session",
      "body": "Tell Lyra what you want to accomplish, what is getting in the way, and what a realistic next step might look like."
    }
  ],
  "dashboard": [
    {
      "heading": "A daily routine",
      "body": "Review your goals and notes, then discuss priorities with Lyra. Return to your Dashboard as your plans change."
    }
  ],
  "lyra": [
    {
      "heading": "Support without judgment",
      "body": "You can discuss a difficult day, celebrate progress or explore an idea. Lyra can offer encouragement and constructive questions without requiring every conversation to be about productivity."
    },
    {
      "heading": "A distinct role",
      "body": "Unlike A.B.E., which interprets operational records through defined rules, Lyra is a generative conversational assistant. Her responses can be mistaken and should be checked when accuracy matters."
    },
    {
      "heading": "You remain in charge",
      "body": "Lyra is not a human relationship or a substitute for qualified professional support. You decide which suggestions to act on."
    }
  ],
  "memory": [
    {
      "heading": "Why memory matters",
      "body": "If you have discussed a career transition or a long-term goal, retained context can help Lyra respond without requiring you to explain the entire situation again."
    },
    {
      "heading": "Memory is not perfect",
      "body": "Remembered information can be incomplete or outdated. Review what is displayed and clarify important details before relying on them."
    }
  ],
  "notes": [
    {
      "heading": "Notes versus memory",
      "body": "Notes are information you deliberately write down. Lyra’s remembered context is a separate source of continuity. Both can help a conversation, but neither is a guarantee of perfect recall."
    }
  ],
  "goals": [
    {
      "heading": "From ambition to action",
      "body": "If your goal is to find a new job, discuss your experience with Lyra and identify practical steps such as updating your resume, researching roles and preparing for interviews."
    },
    {
      "heading": "Understand the Progress Meter",
      "body": "The 0–100% progress indicator reflects recorded goal progress, not an independent assessment of your life or likelihood of success."
    },
    {
      "heading": "Adjust when life changes",
      "body": "Revisit goals when priorities or circumstances shift. A change in plan is not necessarily a failure."
    }
  ],
  "connections": [
    {
      "heading": "Context, not unrestricted access",
      "body": "Political and Business connections provide selected personal activity signals rather than detailed organizational records. Social contributes supported profile and activity information."
    },
    {
      "heading": "Optional by design",
      "body": "You can use Personal without connecting Political, Business or Social. Available context depends on your connections and recorded information."
    }
  ],
  "work": [
    {
      "heading": "A realistic example",
      "body": "After a long recorded workday, Lyra can help you consider whether to tackle another goal, prepare for tomorrow or leave time for rest."
    },
    {
      "heading": "What the signal means",
      "body": "Recorded status time is an estimate of activity in Aether, not a verified payroll timesheet or a complete measure of work performed outside the platform."
    },
    {
      "heading": "Organizational boundaries",
      "body": "Lyra does not receive detailed campaign or business records through these connections."
    }
  ],
  "social": [
    {
      "heading": "Personal activity",
      "body": "Activity counts can help frame a conversation about your social experience. They do not tell Lyra what a private message says or how you feel about an interaction."
    },
    {
      "heading": "Professional background",
      "body": "Review the resume information available to Lyra in the You area. Keep your Social professional profile current so career conversations reflect your actual experience."
    },
    {
      "heading": "Job searching with Lyra",
      "body": "Discuss the kind of role you want, then ask Lyra to help identify relevant opportunities from available Social job postings. Lyra can help compare requirements, prepare application materials and practice interview questions. Verify listings and apply through the appropriate channel yourself."
    },
    {
      "heading": "Context has limits",
      "body": "Social signals may be incomplete or delayed. Lyra should not infer the meaning of a relationship or private conversation from activity counts alone."
    }
  ],
  "control": [
    {
      "heading": "Understand the boundaries",
      "body": "A connection does not imply access to every record in another product. Review the published privacy and security information for applicable data practices."
    },
    {
      "heading": "Continue learning",
      "body": "Visit the shared Academy for articles, blog updates and patch notes as Personal evolves. The browser release is available; the mobile application is in development."
    }
  ]
};

export default function PersonalAcademyPage() {
  const [clicks, setClicks] = useState(0);
  const [showPotato, setShowPotato] = useState(false);
  const backToTop = () => setClicks((previous) => { const next = previous + 1; if (next >= 33) { setShowPotato(true); return 0; } return next; });
  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-[#07111f] text-white">
      {/* Personal Academy hero — mirrors the shared Academy */}
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.12),transparent_34%),linear-gradient(180deg,#10233e_0%,#0a1728_52%,#07111f_100%)]" />
        <div className="absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-400/10 blur-3xl" />
        <div className="absolute -left-28 top-44 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-cyan-400/5 blur-3xl" />
        <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pt-5 pb-10 text-center sm:pt-6 sm:pb-12 lg:px-[18px] lg:pt-4 lg:pb-8">
          <div className="-mb-10 flex items-center justify-center sm:-mb-12 lg:-mb-14">
            <Image src="/aether-logo-full.png" alt="Aether" width={420} height={140} priority className="h-auto w-80 sm:w-96 lg:w-[420px] drop-shadow-[0_0_24px_rgba(139,92,246,0.35)]" />
          </div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-violet-300 lg:mb-3 lg:px-3 lg:py-1.5 lg:text-[10px]">Official Learning Center · Personal</div>
          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-5xl">Aether Personal Academy</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl lg:mt-5 lg:text-base lg:leading-7">Meet Lyra, understand your personal context, and discover how Aether Personal can help you work toward the life you want.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:mt-7 lg:gap-3">
            <a href="#library" className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-7 py-3.5 font-bold text-white shadow-[0_14px_40px_rgba(139,92,246,0.22)] transition hover:-translate-y-0.5 hover:bg-violet-500 lg:px-5">Learning Library — Personal</a>
            <Link href="/aether-academy" className="inline-flex items-center justify-center rounded-xl border border-violet-400/40 bg-violet-400/10 px-7 py-3.5 font-semibold text-violet-200 transition hover:-translate-y-0.5 hover:border-violet-300 lg:px-5">← Back to Academy</Link>
            <Link href="/login-personal" className="inline-flex items-center justify-center rounded-xl border border-violet-400/40 bg-violet-400/10 px-7 py-3.5 font-semibold text-violet-300 transition hover:-translate-y-0.5 hover:border-violet-300 lg:px-5">Enter Personal</Link>
            <Link href="/personal-public" className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/10 lg:px-5">Back to Personal</Link>
          </div>
        </div>
      </section>
      {/* Academy Navigation — centered segmented toggle */}
      <nav aria-label="Personal Academy sections" className="sticky top-0 z-40 border-b border-white/10 bg-[#07111f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl justify-center px-4 py-3 sm:px-6">
          <div className="inline-flex max-w-full items-center gap-1 rounded-2xl border border-violet-400/40 bg-white/[0.045] p-1 shadow-[0_10px_30px_rgba(139,92,246,0.08)]">
            <a href="#library" aria-current="page" className="rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-violet-500 sm:px-6">Learning Library — Personal</a>
          </div>
        </div>
      </nav>
      <section className="mx-auto max-w-7xl px-6 pt-12">
        <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-400/10 via-white/[0.04] to-blue-400/[0.06] p-8 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">Welcome to the Personal Academy</p>
          <h2 className="mt-4 text-3xl font-black">Clarity. Focus. Execution.</h2>
          <p className="mt-4 max-w-4xl leading-8 text-slate-300">Aether Personal is built around you. Bring your goals, conversations, notes, and selected context from across Aether into one place, with Lyra helping you reflect, plan, and move forward.</p>
          <p className="mt-4 max-w-4xl leading-8 text-slate-300">This library explains what Personal can do, how its connections work, and how to use Lyra thoughtfully. You remain responsible for your choices and the goals you pursue.</p>
        </div>
      </section>
      <section id="library" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-14">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">Start here</p>
        <h2 className="mt-3 text-4xl font-black">Learning Library — Personal</h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-300">Choose a subject below. Each guide is part of this page, so you can jump straight to the information you need.</p>
        <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Start here</p><h3 className="mt-2 text-xl font-black">Getting Started</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Getting Started").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Your AI assistant</p><h3 className="mt-2 text-xl font-black">Meet Lyra</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Meet Lyra").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Understanding you</p><h3 className="mt-2 text-xl font-black">Memory &amp; Context</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Memory & Context").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Moving forward</p><h3 className="mt-2 text-xl font-black">Personal Goals</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Personal Goals").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Life in context</p><h3 className="mt-2 text-xl font-black">Connected Ecosystem</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Connected Ecosystem").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Your choices</p><h3 className="mt-2 text-xl font-black">Trust &amp; Control</h3><div className="mt-5 space-y-1">
            {guides.filter((guide) => guide.category === "Trust & Control").map((guide) => <a key={guide.id} href={`#${guide.id}`} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-violet-400/10 hover:text-violet-300"><span>{guide.title}</span><span aria-hidden="true">→</span></a>)}
          </div></section>
        </div>
      </section>
      <section className="mx-auto max-w-7xl space-y-5 px-6 pb-24">
        {guides.map((guide, index) => <article key={guide.id} id={guide.id} className="scroll-mt-32 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.02] p-8 sm:p-10">
          <div className="absolute right-6 top-6 text-6xl font-black text-white/[0.025]">{String(index + 1).padStart(2, "0")}</div>
          <div className="relative max-w-4xl">
            <div className="flex flex-wrap items-center gap-3"><span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-violet-300">{guide.category}</span><span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Official Guide</span></div>
            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">{guide.title}</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">{guide.intro}</p>
            <div className="mt-7 rounded-2xl border border-violet-400/20 bg-violet-400/5 p-6"><h3 className="text-xl font-bold">{guide.subhead}</h3>{guide.details.length > 1 ? <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-300">{guide.details.map((detail) => <li key={detail} className="leading-7">{detail}</li>)}</ul> : <p className="mt-4 leading-8 text-slate-300">{guide.details[0]}</p>}</div>
            <div className="mt-8 space-y-7">
              {(expandedChapters[guide.id] ?? []).map((section) => (
                <section key={section.heading} className="border-t border-white/10 pt-7">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">{section.heading}</h3>
                  <p className="mt-3 max-w-4xl leading-8 text-slate-300">{section.body}</p>
                </section>
              ))}
              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/5 p-6">
                <h3 className="text-xl font-bold text-white">Continue learning</h3>
                <p className="mt-3 leading-7 text-slate-300">Return to the learning library to explore another aspect of Aether Personal.</p>
                <a href="#library" className="mt-4 inline-flex font-semibold text-violet-300 hover:text-violet-200">Back to Learning Library →</a>
              </div>
            </div>
          </div>
        </article>)}
      </section>
      <footer className="border-t border-white/10 bg-black/10"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-9">
        <div><p className="font-black">Aether Personal Academy</p><p className="mt-1 text-sm text-slate-500">Part of the shared Aether Academy.</p></div>
        <div className="flex flex-wrap gap-3 sm:mr-20"><Link href="/aether-academy" className="rounded-xl border border-violet-400/30 bg-violet-400/10 px-5 py-3 font-bold text-violet-300">Shared Academy</Link><Link href="/" className="rounded-xl border border-violet-400/30 bg-violet-400/10 px-5 py-3 font-bold text-violet-300">← Back to Aether</Link><Link href="/personal-public" className="rounded-xl border border-violet-400/30 bg-violet-400/10 px-5 py-3 font-bold text-violet-300">← Back to Personal</Link></div>
      </div></footer>
      {showPotato && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07111f]/95 p-6 backdrop-blur-md"><div className="w-full max-w-xl rounded-3xl border border-violet-300/40 bg-[#0b1729] p-10 text-center"><div className="text-6xl">🥔</div><h2 className="mt-5 text-3xl font-black">Please go do your job...</h2><p className="mt-5 text-lg leading-8 text-slate-300">We know you clicked this 33 times to keep your computer from falling asleep.</p><button type="button" onClick={() => setShowPotato(false)} className="mt-8 rounded-xl bg-violet-600 px-7 py-3 font-black">Close</button></div></div>}
      <a href="#top" aria-label="Back to top" onClick={backToTop} className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-violet-300/40 bg-violet-600 font-black text-white shadow-xl transition hover:-translate-y-1 hover:bg-violet-500">↑</a>
    </main>
  );
}
