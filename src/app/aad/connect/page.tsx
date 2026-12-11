"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Fingerprint, Network, NotebookPen, Send, CheckCircle2 } from "lucide-react";

type Message = {
  id: number; role: "user" | "assistant"; content: string;
  suggestion_title: string; suggestion_content: string; accepted_at: string | null;
};
type FileSummary = { id: string; title: string; updated_at: string };
type Snapshot = { userNumber: string; messages: Message[]; files: FileSummary[]; lyraEnabled: boolean };
const endpoint = "/api/aad/lyra";
const SOURCE_MARKER = "\n\n--- RESEARCH SOURCES ---\n";

// The route persists the citation URLs alongside the reply; clickable references
// survive refreshes without new tables or a Markdown renderer.
function ResearchText({ content }: { content: string }) {
  const [body, ...footers] = content.split(SOURCE_MARKER);
  const sources = new Map<string, string>();
  for (const line of footers.join("\n").split("\n")) {
    const match = line.match(/^\[(S\d+)\] (https:\/\/\S+)$/);
    if (!match) continue;
    try {
      const url = new URL(match[2]);
      if (url.protocol === "https:" && !url.username && !url.password) sources.set(match[1], url.href);
    } catch { /* ignore invalid source URLs */ }
  }
  const linkClass = "break-all font-semibold text-[#e2a0a0] underline underline-offset-2 hover:text-white";
  return <div className="whitespace-pre-wrap break-words text-sm leading-6">
    {body.split(/(\[S\d+\])/g).map((part, index) => {
      const url = sources.get(part.slice(1, -1));
      return url ? <a key={index} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>{part}</a> : <span key={index}>{part}</span>;
    })}
    {sources.size > 0 && <div className="mt-3 border-t border-[#38282a] pt-3 text-xs">
      <p className="mb-2 font-mono tracking-widest text-[#b96868]">RESEARCH SOURCES</p>
      {[...sources].map(([id, url]) => <a key={id} href={url} target="_blank" rel="noopener noreferrer" className={linkClass + " my-1 block"}>[{id}] {url}</a>)}
    </div>}
  </div>;
}
const panel = "min-w-0 rounded-lg border border-[#38282a] bg-[#151213] p-4";
const action = "inline-flex items-center justify-center gap-2 rounded-md border border-[#934044] bg-[#792d31] px-3 py-2 text-xs font-bold tracking-wide text-white hover:bg-[#943b40] disabled:cursor-not-allowed disabled:opacity-50";

async function request(payload?: object) {
  const response = await fetch(endpoint, payload ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), cache: "no-store"
  } : { cache: "no-store" });
  const result = await response.json().catch(() => ({}));
  if (response.status === 401 || response.status === 403) {
    window.location.replace("/login-aad");
    throw new Error("Please authenticate again.");
  }
  if (!response.ok) throw new Error(typeof result.error === "string" ? result.error : "Unable to complete request.");
  return result;
}

export default function ConnectTheDots() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [draft, setDraft] = useState("");
  const [archiveSearch, setArchiveSearch] = useState(false);
  const [fileId, setFileId] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [savedReply, setSavedReply] = useState("");
  const [needsRefresh, setNeedsRefresh] = useState(false);
  const lock = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let alive = true;
    request().then(result => { if (alive) setSnapshot(result as Snapshot); })
      .catch(err => { if (alive) setError(err instanceof Error ? err.message : "Unable to load."); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [snapshot?.messages, pending, savedReply]);

  async function refresh() {
    if (lock.current) return;
    lock.current = true; setBusy(true); setError(""); setNotice("");
    try {
      setSnapshot(await request() as Snapshot);
      setSavedReply(""); setPending(null); setNeedsRefresh(false);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to refresh."); }
    finally { lock.current = false; setBusy(false); }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || lock.current || !snapshot?.lyraEnabled || needsRefresh) return;
    lock.current = true; setBusy(true); setPending(message); setError(""); setNotice("");
    try {
      const result = await request({ action: "send", message, fileId, archiveSearch });
      if (result.saved) {
        setSavedReply(result.reply);
        setNeedsRefresh(true);
        setNotice(result.warning);
      } else {
        setSnapshot(result as Snapshot);
        setPending(null);
      }
      setDraft(""); setArchiveSearch(false);
    } catch (err) {
      setPending(null);
      setError(err instanceof Error ? err.message : "Lyra could not respond. Your draft is preserved.");
    } finally { lock.current = false; setBusy(false); }
  }

  async function approve(messageId: number) {
    if (lock.current || needsRefresh) return;
    lock.current = true; setBusy(true); setError(""); setNotice("");
    try {
      const result = await request({ action: "approve", messageId });
      setSnapshot(result as Snapshot);
      setNotice("Research file approved and saved to The Files.");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to approve file."); }
    finally { lock.current = false; setBusy(false); }
  }

  const suggestions = (snapshot?.messages ?? []).filter(m => m.role === "assistant" && m.suggestion_title && m.suggestion_content).reverse();
  const focused = snapshot?.files.find(f => f.id === fileId);
  return (
    <main className="relative min-h-[100dvh] bg-[#090a0b] text-sm text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage: "radial-gradient(ellipse at 50% 10%, #42191c44, transparent 55%)"}} />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292929] py-5">
          <Link href="/aad/dashboard" className="inline-flex items-center gap-2 text-xs tracking-wide text-[#aaaaaa] hover:text-white"><ArrowLeft size={16} /> HEADQUARTERS</Link>
          <div className="text-center"><div className="text-2xl font-black tracking-[0.26em]">AETHER</div><div className="mt-1 text-[10px] font-bold tracking-[0.35em] text-[#b96868]">AFTER DARK</div></div>
          {snapshot && <p className="font-mono text-xs font-bold"><span aria-hidden="true" className="mr-2 inline-block h-3 w-10 bg-[#eeeeee] align-middle" />USER {snapshot.userNumber.padStart(3, "0")}</p>}
        </header>
        <section className="py-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="font-mono text-[10px] tracking-widest text-[#b96868]">TRANSMISSION 006 — CONNECTION ESTABLISHED</p><h1 className="mt-2 flex items-center gap-3 text-3xl font-black"><Network size={29} className="text-[#b96868]" />Connect the Dots</h1><p className="mt-2 text-[#aaaaaa]">Question everything. Follow the evidence.</p></div>
            <button type="button" className="rounded-md border border-[#794044] px-3 py-2 text-xs text-[#e2a0a0] disabled:opacity-50" disabled={loading || busy} onClick={refresh}>REFRESH WORKSPACE</button>
          </div>
          {error && <p role="alert" className="mt-4 rounded-md border border-[#794044] bg-[#29191b] p-3 text-[#f1b7b7]">{error}</p>}
          {notice && <p role="status" className="mt-4 rounded-md border border-[#453437] p-3 text-[#eeeeee]">{notice}</p>}
          {loading ? <p className="mt-8 text-[#aaaaaa]">RETRIEVING INTELLIGENCE…</p> : snapshot && (
            <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(200px,1fr)_minmax(340px,2.5fr)_minmax(240px,1.2fr)]">
              <aside className={panel}>
                <div className="flex items-center justify-between gap-2"><h2 className="flex items-center gap-2 font-bold"><FileText size={18} className="text-[#b96868]" />The Files</h2><Link href="/aad/files" className="text-xs text-[#e2a0a0] underline">Manage</Link></div>
                <p className="mt-3 text-xs leading-5 text-[#aaaaaa]">Lyra reads excerpts from recent private files. Select one to prioritize its content.</p>
                <div className="mt-4 max-h-[480px] space-y-2 overflow-auto">
                  <button type="button" disabled={busy} onClick={() => setFileId(null)} aria-pressed={!fileId} className={`w-full rounded-md border p-3 text-left text-xs ${!fileId ? "border-[#794044] bg-[#29191b]" : "border-[#30282a]"}`}>All recent files</button>
                  {snapshot.files.map(file => (
                    <button type="button" key={file.id} disabled={busy} aria-pressed={fileId === file.id} onClick={() => setFileId(file.id)} className={`w-full break-words rounded-md border p-3 text-left text-sm ${fileId === file.id ? "border-[#794044] bg-[#29191b]" : "border-[#30282a] bg-[#111112]"}`}>{file.title}</button>
                  ))}
                  {!snapshot.files.length && <p className="text-xs text-[#aaaaaa]">No research files yet.</p>}
                </div>
              </aside>
              <section className={panel + " flex min-h-[560px] flex-col"}>
                <div className="flex items-center gap-3 border-b border-[#38282a] pb-3"><Fingerprint className="text-[#b96868]" size={26} strokeWidth={1.4} /><div><h2 className="font-black">Lyra — Research Mode</h2><p className="text-xs text-[#aaaaaa]">{snapshot.lyraEnabled ? "Private conversation" : "Activation pending"}</p></div></div>
                <div aria-live="polite" className="min-h-[360px] flex-1 space-y-4 overflow-auto py-4 lg:max-h-[55vh]">
                  {!snapshot.messages.length && !pending && <div className="py-10 text-center"><Fingerprint size={36} className="mx-auto mb-4 text-[#b96868]" /><h3 className="text-lg font-bold">What are we investigating?</h3><p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-[#aaaaaa]">Bring a question, a theory, or a file. Let's follow the evidence.</p></div>}
                  {snapshot.messages.map(message => <div key={message.id} className={`rounded-lg border p-3 ${message.role === "user" ? "ml-5 border-[#794044] bg-[#29191b]" : "mr-5 border-[#38282a] bg-[#101012]"}`}><div className="mb-2 font-mono text-[10px] font-bold tracking-widest text-[#b96868]">{message.role === "user" ? "YOU" : "LYRA"}</div>{message.role === "assistant" ? <ResearchText content={message.content} /> : <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.content}</p>}</div>)}
                  {pending && <div className="ml-5 rounded-lg border border-[#794044] bg-[#29191b] p-3"><p className="mb-2 font-mono text-[10px] text-[#b96868]">YOU</p><p className="whitespace-pre-wrap break-words">{pending}</p></div>}
                  {savedReply && <div className="mr-5 rounded-lg border border-[#38282a] p-3"><p className="mb-2 text-xs text-[#b96868]">LYRA</p><ResearchText content={savedReply} /></div>}
                  {busy && pending && !savedReply && <p className="text-xs text-[#aaaaaa]">{archiveSearch ? "Lyra is searching the public archives…" : "Lyra is working through the evidence…"}</p>}
                  <div ref={bottom} />
                </div>
                <form onSubmit={send} className="border-t border-[#38282a] pt-3">
                  {focused && <p className="mb-2 truncate text-xs text-[#e2a0a0]">Focused file: {focused.title}</p>}
                  <label className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#e2a0a0]">
                    <input type="checkbox" checked={archiveSearch} disabled={busy || !snapshot.lyraEnabled || needsRefresh} onChange={event => setArchiveSearch(event.target.checked)} className="accent-[#b96868]" />
                    Search the archives
                  </label>
                  {archiveSearch && <p className="mb-2 rounded-md border border-[#794044] bg-[#29191b] p-2 text-[10px] leading-4 text-[#e2a0a0]">Public research mode: your current message will be used for web search. Enter only public research terms, not private names, notes or secrets. Your saved files and chat history are not included in the web-search step.</p>}
                  <textarea aria-label="Message Lyra" value={draft} onChange={e => setDraft(e.target.value)} maxLength={4000} rows={3} disabled={busy || !snapshot.lyraEnabled || needsRefresh} placeholder="Ask a question or explore a connection…" className="w-full resize-y rounded-md border border-[#453437] bg-[#090a0b] p-3 text-sm outline-none focus:border-[#b96868] disabled:opacity-50" />
                  <div className="mt-2 flex items-center justify-between gap-2"><span className="text-[10px] text-[#aaaaaa]">{draft.length}/4000</span><button type="submit" disabled={busy || !snapshot.lyraEnabled || needsRefresh || !draft.trim()} className={action}><Send size={14} /> SEND</button></div>
                </form>
                <p className="mt-3 text-[10px] leading-4 text-[#aaaaaa]">Messages and limited note excerpts are sent to the AI service. Public archive search is optional and uses the current message only. Verify cited records independently.</p>
              </section>
              <aside className={panel}>
                <h2 className="flex items-center gap-2 font-bold"><NotebookPen size={19} className="text-[#b96868]" />Lyra's Research Notes</h2>
                <p className="mt-3 text-xs leading-5 text-[#aaaaaa]">Review proposed discoveries before adding them to your private files. Existing notes never change automatically.</p>
                <div className="mt-4 max-h-[560px] space-y-3 overflow-auto">
                  {suggestions.map(message => <article key={message.id} className="rounded-md border border-[#794044] bg-[#101012] p-3">
                    <p className="font-mono text-[10px] tracking-wider text-[#b96868]">{message.accepted_at ? "APPROVED FILE" : "PROPOSED FILE"}</p>
                    <h3 className="mt-2 break-words font-bold">{message.suggestion_title}</h3>
                    <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-5 text-[#cccccc]">{message.suggestion_content}</p>
                    {message.accepted_at ? <p className="mt-3 flex items-center gap-2 text-xs text-[#aaaaaa]"><CheckCircle2 size={14} /> Previously approved</p> : <button type="button" disabled={busy || needsRefresh} onClick={() => approve(message.id)} className={action + " mt-3 w-full"}>APPROVE & SAVE</button>}
                  </article>)}
                  {!suggestions.length && <p className="rounded-md border border-[#38282a] p-3 text-xs text-[#aaaaaa]">No proposed research notes yet.</p>}
                </div>
              </aside>
            </div>
          )}
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292929] py-5 font-mono text-[10px] tracking-wider text-[#999999]"><span>FILE: AAD-006</span><span aria-hidden="true" className="h-3 w-20 bg-[#eeeeee]" /><span>END TRANSMISSION</span></footer>
      </div>
    </main>
  );
}
