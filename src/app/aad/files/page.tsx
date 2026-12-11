"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, FolderLock, Lock, Plus, Save, Search, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Profile = { id: string; user_number: number | string };
type Note = { id: string; title: string; content: string; updated_at: string };

const fields = "id, title, content, updated_at";
const fieldStyle = "w-full rounded-md border border-[#453437] bg-[#090a0b] px-3 py-2.5 text-sm text-[#eeeeee] outline-none placeholder:text-[#888888] focus:border-[#b96868] disabled:opacity-60";
const buttonStyle = "inline-flex items-center justify-center gap-2 rounded-md border border-[#934044] bg-[#792d31] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition hover:bg-[#943b40] disabled:cursor-not-allowed disabled:opacity-50";

export default function AfterDarkFiles() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [profile, setProfile] = useState<Profile | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [selected, setSelected] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);
  const [isNew, setIsNew] = useState(false);

  const dirty = isNew
    ? title !== "Untitled File" || content !== ""
    : !!selected && (title !== selected.title || content !== selected.content);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (!active) return;
        if (authError || !user) {
          router.replace("/login-aad");
          return;
        }
        const { data: identity, error: profileError } = await supabase
          .from("aad_profiles").select("id, user_number").eq("auth_user_id", user.id).maybeSingle();
        if (!active) return;
        if (profileError) throw profileError;
        if (!identity) { router.replace("/login-aad"); return; }
        const { data, error } = await supabase.from("aad_notes")
          .select(fields).eq("aad_profile_id", identity.id).order("updated_at", { ascending: false });
        if (!active) return;
        if (error) throw error;
        setProfile(identity);
        setNotes(data ?? []);
        const first = data?.[0];
        if (first) {
          setSelected(first);
          setTitle(first.title);
          setContent(first.content);
        }
      } catch {
        if (active) {
          setLoadFailed(true);
          setNotice("Unable to load your private files. Please retry.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [router, supabase]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const mayLeave = () => !dirty || window.confirm("Discard unsaved changes to this file?");
  const openNote = (note: Note) => {
    if (busy || !mayLeave()) return;
    setSelected(note); setTitle(note.title); setContent(note.content); setIsNew(false); setNotice("");
  };
  const newFile = () => {
    if (busy || !mayLeave()) return;
    setSelected(null); setTitle("Untitled File"); setContent(""); setIsNew(true); setNotice("");
  };

  async function saveFile() {
    if (!profile || busy || (!isNew && !selected)) return;
    setBusy(true); setNotice("");
    try {
      const values = { title: title.trim() || "Untitled File", content };
      // Match the last-read timestamp so later edits are not silently overwritten.
      const result = isNew
        ? await supabase.from("aad_notes").insert({ aad_profile_id: profile.id, ...values }).select(fields).single()
        : await supabase.from("aad_notes").update(values)
            .eq("id", selected!.id).eq("aad_profile_id", profile.id)
            .eq("updated_at", selected!.updated_at).select(fields).maybeSingle();
      if (result.error) throw result.error;
      if (!result.data) {
        setNotice("This file has changed or is unavailable. Copy your unsaved edits before reloading.");
        return;
      }
      const saved: Note = result.data;
      setNotes(previous => [saved, ...previous.filter(note => note.id !== saved.id)]);
      setSelected(saved); setTitle(saved.title); setContent(saved.content); setIsNew(false);
      setNotice("File saved.");
    } catch {
      setNotice("Unable to save the file. Your edits are still here. Please try again.");
    } finally { setBusy(false); }
  }

  async function deleteFile() {
    if (!profile || !selected || busy) return;
    if (!window.confirm(`Permanently delete "${selected.title}"? Unsaved changes will also be lost.`)) return;
    setBusy(true); setNotice("");
    try {
      const { data, error } = await supabase.from("aad_notes").delete()
        .eq("id", selected.id).eq("aad_profile_id", profile.id)
        .eq("updated_at", selected.updated_at).select("id").maybeSingle();
      if (error) throw error;
      if (!data) { setNotice("This file has changed or is unavailable. Reload before deleting."); return; }
      setNotes(previous => previous.filter(note => note.id !== selected.id));
      setSelected(null); setTitle(""); setContent(""); setIsNew(false); setNotice("File deleted.");
    } catch { setNotice("Unable to delete the file. Please try again."); }
    finally { setBusy(false); }
  }

  const visibleNotes = notes.filter(note =>
    (note.title + "\n" + note.content).toLowerCase().includes(search.trim().toLowerCase())
  );
  const dateLabel = (value: string) => new Date(value).toLocaleString();
  const editing = isNew || selected !== null;

  return (
    <main className="relative flex min-h-[100dvh] flex-col bg-[#090a0b] text-sm text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage: "radial-gradient(ellipse at 50% 10%, #42191c44, transparent 55%)"}} />
      <header className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#292929] px-5 py-5 sm:px-8">
        <Link href="/aad/dashboard" onClick={event => { if (busy || !mayLeave()) event.preventDefault(); }} className="inline-flex items-center gap-2 text-xs tracking-wide text-[#aaaaaa] hover:text-white"><ArrowLeft size={16} /> HEADQUARTERS</Link>
        <div className="text-center">
          <div className="text-xl font-black tracking-[0.26em] sm:text-2xl">AETHER</div>
          <div className="mt-1 text-[10px] font-bold tracking-[0.35em] text-[#b96868]">AFTER DARK</div>
        </div>
        {profile && <p className="font-mono text-xs font-bold"><span aria-hidden="true" className="mr-2 inline-block h-3 w-10 bg-[#eeeeee] align-middle" />USER {String(profile.user_number).padStart(3, "0")}</p>}
      </header>
      <section className="relative mx-auto w-full max-w-6xl flex-1 px-5 py-7 sm:px-8">
        <p className="font-mono text-[10px] tracking-widest text-[#b96868]">TRANSMISSION 005 — PRIVATE FILES</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="flex items-center gap-3 text-3xl font-black"><FolderLock className="text-[#b96868]" size={28} />The Files</h1><p className="mt-2 text-sm text-[#aaaaaa]">Your notes. Your evidence. Your developing theories.</p></div>
          <button type="button" onClick={newFile} disabled={!profile || busy || loading} className={buttonStyle}><Plus size={16} /> NEW FILE</button>
        </div>
        {loading ? <p role="status" className="mt-8 font-mono text-[#aaaaaa]">RETRIEVING CLASSIFIED FILES…</p> : loadFailed ? (
          <div className="mt-6 rounded-lg border border-[#794044] bg-[#151213] p-5"><p role="alert">{notice}</p><button type="button" className={buttonStyle + " mt-3"} onClick={() => window.location.reload()}>RETRY</button></div>
        ) : !profile ? <p className="mt-6 text-[#aaaaaa]">Returning to authentication…</p> : (
          <div className="mt-6 grid gap-4 md:grid-cols-[280px_minmax(0,1fr)]">
            <aside className="rounded-lg border border-[#38282a] bg-[#151213] p-4">
              <div className="flex items-center justify-between gap-2"><h2 className="font-mono text-xs tracking-widest text-[#b96868]">PRIVATE FILES</h2><span className="font-mono text-xs text-[#aaaaaa]">{notes.length}</span></div>
              <div className="relative mt-4"><Search size={15} className="absolute left-3 top-3 text-[#999999]" /><input aria-label="Search files" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search files…" className={fieldStyle + " pl-9"} /></div>
              <div className="mt-3 max-h-[300px] space-y-2 overflow-y-auto md:max-h-[530px]">
                {isNew && <div className="rounded-md border border-[#794044] bg-[#29191b] p-3 text-xs text-[#e5e5e5]">UNSAVED NEW FILE</div>}
                {visibleNotes.map(note => (
                  <button key={note.id} type="button" disabled={busy} onClick={() => openNote(note)} className={`flex w-full items-start gap-3 rounded-md border p-3 text-left transition disabled:opacity-60 ${selected?.id === note.id ? "border-[#794044] bg-[#29191b]" : "border-[#30282a] bg-[#111112] hover:border-[#794044]"}`}>
                    <FileText size={16} className="mt-1 shrink-0 text-[#b96868]" />
                    <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{note.title}</span><span className="mt-1 block text-[10px] text-[#aaaaaa]">{dateLabel(note.updated_at)}</span></span>
                  </button>
                ))}
                {!visibleNotes.length && <p className="py-5 text-center text-xs text-[#aaaaaa]">{notes.length ? "No matching files." : "No files yet. Start with a new file."}</p>}
              </div>
            </aside>
            <div className="rounded-lg border border-[#38282a] bg-[#151213] p-4 sm:p-6">
              {editing ? (
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#b96868]"><Lock size={13} /> PRIVATE RESEARCH FILE</p><span className="text-xs text-[#aaaaaa]">{busy ? "Processing…" : isNew ? "New file" : dirty ? "Unsaved changes" : "Saved"}</span></div>
                  <label htmlFor="aad-title" className="mt-5 text-xs text-[#aaaaaa]">FILE TITLE</label>
                  <input id="aad-title" value={title} onChange={event => setTitle(event.target.value)} disabled={busy} maxLength={200} className={fieldStyle + " mt-2 text-lg font-bold"} />
                  <label htmlFor="aad-content" className="mt-4 text-xs text-[#aaaaaa]">RESEARCH NOTES</label>
                  <textarea id="aad-content" value={content} onChange={event => setContent(event.target.value)} disabled={busy} placeholder="Record your observations, sources, unanswered questions and theories here…" className={fieldStyle + " mt-2 min-h-[340px] resize-y leading-7 sm:min-h-[390px]"} />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {selected ? <button type="button" onClick={deleteFile} disabled={busy} className="inline-flex items-center gap-2 rounded-md border border-[#794044] px-3 py-2 text-xs font-semibold text-[#e2a0a0] hover:bg-[#29191b] disabled:opacity-50"><Trash2 size={14} /> DELETE FILE</button> : <span className="text-xs text-[#aaaaaa]">Not saved yet</span>}
                    <button type="button" onClick={saveFile} disabled={busy || (!dirty && !isNew)} className={buttonStyle}><Save size={16} /> SAVE FILE</button>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[350px] flex-col items-center justify-center gap-4 text-center"><FolderLock size={44} strokeWidth={1.3} className="text-[#b96868]" /><h2 className="text-xl font-bold">Every investigation starts somewhere.</h2><p className="max-w-sm text-[#aaaaaa]">Select a private file or start a new one.</p><button type="button" onClick={newFile} disabled={busy} className={buttonStyle}><Plus size={16} /> NEW FILE</button></div>
              )}
              {notice && <p role="status" className="mt-4 rounded-md border border-[#453437] bg-[#090a0b] p-3 text-xs text-[#eeeeee]">{notice}</p>}
            </div>
          </div>
        )}
        <div className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#aaaaaa]"><Lock size={13} className="text-[#b96868]" /> LYRA ACCESS — PENDING ACTIVATION</div>
      </section>
      <footer className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#292929] px-5 py-5 font-mono text-[10px] tracking-wider text-[#999999] sm:px-8"><span>FILE: AAD-005</span><span aria-hidden="true" className="h-3 w-20 bg-[#eeeeee]" /><span>END TRANSMISSION</span></footer>
    </main>
  );
}
