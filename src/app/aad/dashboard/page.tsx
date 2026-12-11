import Link from "next/link";
import { redirect } from "next/navigation";
import { Archive, ArrowRight, Fingerprint, FolderLock, Network } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const sections = [
  { title: "The Files", number: "01", icon: FolderLock, description: "Collect private notes, evidence, observations and developing theories. Every investigation starts somewhere.", href: "/aad/files", action: "ACCESS FILES" },
  { title: "Connect the Dots", number: "02", icon: Network, description: "Investigate alongside Lyra. Explore connections, challenge assumptions and develop your theories.", href: "/aad/connect", action: "INVESTIGATE" },
  { title: "The Archives", number: "03", icon: Archive, description: "Revisit completed investigations and explore the discoveries voluntarily published by other investigators.", href: "/aad/archives", action: "ACCESS ARCHIVES" },
];

export default async function AfterDarkDashboard() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login-aad");

  const { data: profile, error: profileError } = await supabase
    .from("aad_profiles")
    .select("id, user_number")
    .eq("auth_user_id", user.id)
    .maybeSingle();

  if (profileError) throw new Error("Unable to load After Dark identity.");
  if (!profile) redirect("/login-aad");

  const { count, error: countError } = await supabase
    .from("aad_notes")
    .select("id", { count: "exact", head: true })
    .eq("aad_profile_id", profile.id);

  const number = String(profile.user_number).padStart(3, "0");

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#090a0b] text-sm text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse at 50% 32%, #42191c55, transparent 60%), repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #ffffff03 6px)" }} />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#292929] px-5 py-5 sm:px-8">
        <Link href="/aad/dashboard" className="text-center">
          <div className="text-2xl font-black tracking-[0.26em] text-[#eeeeee] sm:text-3xl">AETHER</div>
          <div className="mt-1 text-[10px] font-bold tracking-[0.35em] text-[#b96868] sm:text-xs">AFTER DARK</div>
        </Link>
        <div className="text-right">
          <p className="font-mono text-[10px] tracking-widest text-[#b96868]">CLEARANCE GRANTED</p>
          <p className="mt-2 font-mono text-sm font-bold"><span aria-hidden="true" className="mr-2 inline-block h-3 w-10 bg-[#eeeeee] align-middle" />USER {number}</p>
        </div>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-10 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#b96868]">TRANSMISSION 004 — INTERNAL ACCESS</p>
          <Fingerprint className="mx-auto my-4 text-[#b96868]" size={42} strokeWidth={1.4} />
          <h1 className="text-3xl font-black tracking-tight text-[#eeeeee] sm:text-5xl">The truth is yours to find.</h1>
          <p className="mt-3 text-sm text-[#aaaaaa] sm:text-base">Every discovery begins with a question.</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sections.map(({ title, number: fileNumber, icon: Icon, description, href, action }) => {
            const content = (
              <>
                <div className="flex items-center justify-between gap-3">
                  <Icon size={29} strokeWidth={1.5} className="text-[#b96868]" />
                  <span className="font-mono text-[10px] tracking-wider text-[#999999]">FILE / {fileNumber}</span>
                </div>
                <h2 className="mt-5 text-xl font-black text-[#eeeeee]">{title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#aaaaaa]">{description}</p>
                {href === "/aad/files" && <p className="mt-4 font-mono text-xs text-[#aaaaaa]">{countError ? "FILE COUNT UNAVAILABLE" : `${count ?? 0} PRIVATE FILES`}</p>}
                <div className="mt-5 flex items-center justify-between border-t border-[#38282a] pt-4 font-mono text-[11px] font-bold tracking-wide text-[#b96868]">
                  <span>{action}</span>{href && <ArrowRight size={17} />}
                </div>
              </>
            );
            const styling = "flex min-h-[245px] flex-col rounded-lg border bg-[#151213] p-5";
            return href ? (
              <Link key={fileNumber} href={href} className={styling + " border-[#794044] transition hover:border-[#b96868] hover:bg-[#211719] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b96868]"}>
                {content}
              </Link>
            ) : (
              <article key={fileNumber} className={styling + " border-[#38282a]"}>{content}</article>
            );
          })}
        </div>
        <p className="mt-6 text-center font-mono text-[10px] tracking-widest text-[#999999]">PRIVATE WORKSPACE · SUBSCRIPTION ENFORCEMENT NOT YET ACTIVE</p>
      </section>
      <footer className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#292929] px-5 py-5 font-mono text-[10px] tracking-wider text-[#999999] sm:px-8">
        <span>IDENTITY CLASSIFIED</span><span aria-hidden="true" className="h-3 w-20 bg-[#eeeeee]" /><span>END TRANSMISSION</span>
      </footer>
    </main>
  );
}
