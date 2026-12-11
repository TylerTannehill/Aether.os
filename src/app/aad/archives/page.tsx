"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Archive, ArrowLeft, FileText, Lock, Search, Radio, CheckCircle2, Trash2, ThumbsUp, ThumbsDown, GitBranch, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Profile = { id: string; user_number: number | string };
type Note = { id: string; title: string; updated_at: string };
type Entry = { id: string; title: string; content: string; source_note_id: string; source_updated_at: string; archived_at: string };

type Publication = {
  id: string; title: string; excerpt?: string; content?: string;
  author_number: string; published_at: string; parent_id: string | null;
  root_id: string; parent_author: string | null; root_author: string | null;
  parent_visible: boolean; root_visible: boolean; is_mine: boolean;
  up_count: number; down_count: number; my_vote: number; branch_count: number;
  branches?: Array<{id: string; title: string; author_number: string}>;
};
type Feed = { recent: Publication[]; top_up: Publication[]; top_down: Publication[];
  mine: Array<{id: string; archive_id: string; title: string; active: boolean}> };
const userLabel = (value: string | null) => "████ USER " + String(value ?? "UNKNOWN").padStart(3,"0");
const PAGE_SIZE = 25;

const fields = "id,title,content,source_note_id,source_updated_at,archived_at";
const panel = "min-w-0 rounded-lg border border-[#38282a] bg-[#151213] p-4";
const button = "inline-flex items-center justify-center gap-2 rounded-md border border-[#934044] bg-[#792d31] px-4 py-2.5 text-xs font-bold tracking-wide text-white hover:bg-[#943b40] disabled:cursor-not-allowed disabled:opacity-50";
const input = "w-full rounded-md border border-[#453437] bg-[#090a0b] px-3 py-2.5 text-sm text-[#eeeeee] outline-none focus:border-[#b96868]";
const date = (value: string) => new Date(value).toLocaleString();

export default function AfterDarkArchives() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [noteId, setNoteId] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"private" | "community">("private");
  const [busy, setBusy] = useState(false);
  const [feed, setFeed] = useState<Feed | null>(null);
  const [dossier, setDossier] = useState<Publication | null>(null);
  const [feedSearch, setFeedSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [feedOffset, setFeedOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lock = useRef(false);
  const dossierRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (tab === "community" && dossier?.id) dossierRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [tab, dossier?.id]);

  async function readWorkspace(id: string) {
    const [archiveResult, noteResult] = await Promise.all([
      supabase.from("aad_archive_entries").select(fields).eq("aad_profile_id", id).order("archived_at", { ascending: false }),
      supabase.from("aad_notes").select("id,title,updated_at").eq("aad_profile_id", id).order("updated_at", { ascending: false }),
    ]);
    if (archiveResult.error || noteResult.error) throw new Error("Unable to load the archive.");
    return { entries: (archiveResult.data ?? []) as Entry[], notes: (noteResult.data ?? []) as Note[] };
  }

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (!active) return;
        if (authError || !user) { router.replace("/login-aad"); return; }
        const { data, error: profileError } = await supabase.from("aad_profiles")
          .select("id,user_number").eq("auth_user_id", user.id).maybeSingle();
        if (!active) return;
        if (profileError) throw profileError;
        if (!data) { router.replace("/login-aad"); return; }
        const result = await readWorkspace(data.id);
        if (!active) return;
        setProfile(data as Profile);
        setEntries(result.entries);
        setNotes(result.notes);
        setActiveId(result.entries[0]?.id ?? null);
      } catch {
        if (active) setError("Unable to retrieve your private archive. Refresh to try again.");
      } finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
    // The client is stable for this mounted page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, supabase]);

  async function archiveFile() {
    const note = notes.find(item => item.id === noteId);
    if (!profile || !note || lock.current) return;
    if (!window.confirm(`Archive a private snapshot of "${note.title}"? Your original file remains unchanged. This does not publish anything.`)) return;
    lock.current = true;
    setBusy(true); setError(""); setNotice("");
    let saved = false;
    try {
      const { data: entryId, error: saveError } = await supabase.rpc("aad_archive_note", {
        p_note_id: note.id,
        p_updated_at: note.updated_at,
      });
      if (saveError || !entryId) throw new Error("Unable to archive file.");
      saved = true;
      setNoteId("");
      const result = await readWorkspace(profile.id);
      setEntries(result.entries); setNotes(result.notes);
      setActiveId(String(entryId)); setSearch(""); setTab("private");
      setNotice("Investigation sealed in your private archive. Original file preserved.");
    } catch {
      setError(saved ? "Investigation archived. Refresh the page to view it." : "Unable to archive this file. Make sure it contains research notes and has not changed; refresh and try again.");
    } finally { lock.current = false; setBusy(false); }
  }

  async function removeEntry(entry: Entry) {
    if (!profile || lock.current || !window.confirm(`Remove the archived snapshot of "${entry.title}"? The original file and any published copy remain unchanged.`)) return;
    lock.current = true; setBusy(true); setError(""); setNotice("");
    try {
      const { data, error: deleteError } = await supabase.from("aad_archive_entries").delete()
        .eq("id", entry.id).eq("aad_profile_id", profile.id).select("id").maybeSingle();
      if (deleteError || !data) throw new Error("Unable to remove snapshot.");
      const remaining = entries.filter(item => item.id !== entry.id);
      setEntries(remaining);
      setActiveId(previous => previous === entry.id ? remaining[0]?.id ?? null : previous);
      setNotice("Archived snapshot removed. Original file preserved.");
    } catch { setError("Unable to remove the archive snapshot. Refresh and try again."); }
    finally { lock.current = false; setBusy(false); }
  }

  // All community data is returned by server RPCs as pseudonymous public metadata.
  async function readFeed(offset = feedOffset, query = appliedSearch) {
    const { data, error: feedError } = await supabase.rpc("aad_community_feed", {p_offset: offset, p_search: query});
    if (feedError || !data) throw new Error("Unable to load community archive.");
    setFeed(data as Feed); setFeedOffset(offset); setAppliedSearch(query);
  }
  async function readDossier(id: string) {
    const { data, error: detailError } = await supabase.rpc("aad_community_dossier", {p_publication_id: id});
    if (detailError || !data) throw new Error("Dossier unavailable. It may have been withdrawn.");
    setDossier(data as Publication);
  }
  async function communityTask(work: () => Promise<void>, failure: string) {
    if (!profile || lock.current) return;
    lock.current = true; setBusy(true); setError(""); setNotice("");
    try { await work(); }
    catch { setError(failure); }
    finally { lock.current = false; setBusy(false); }
  }
  function showCommunity() {
    if (lock.current) return;
    setTab("community");
    void communityTask(async () => {
      await readFeed();
      if (dossier) {
        try { await readDossier(dossier.id); } catch { setDossier(null); }
      }
    }, "Unable to retrieve community investigations. Try refreshing.");
  }
  function browseFeed(offset: number, query: string) {
    void communityTask(async () => { await readFeed(offset, query); }, "Unable to refresh the community archive.");
  }
  function openPublication(id: string) {
    void communityTask(async () => { setDossier(null); await readDossier(id); }, "That dossier is unavailable or has been withdrawn.");
  }
  function publishEntry(entry: Entry) {
    if (!window.confirm(`Publish "${entry.title}" to the community under your numbered identity? The full archived text becomes visible to other After Dark members, who may copy and branch it. Withdrawal hides the published original but cannot recall existing copies. Remove personal or sensitive information before publishing.`)) return;
    void communityTask(async () => {
      const { data: id, error: publishError } = await supabase.rpc("aad_publish_archive",{p_archive_id: entry.id});
      if (publishError || !id) throw new Error("Publish unavailable.");
      setTab("community"); setFeedSearch("");
      setNotice("Investigation declassified and published.");
      await readFeed(0,"");
      await readDossier(String(id));
    }, "Unable to complete or refresh publication. Check the community archive before retrying.");
  }
  function withdrawPublication(id: string) {
    if (!window.confirm("Withdraw this published investigation? Existing branches and private copies are independent and will remain.")) return;
    void communityTask(async () => {
      const {error: withdrawError} = await supabase.rpc("aad_withdraw_publication",{p_publication_id:id});
      if (withdrawError) throw new Error("Withdrawal unavailable.");
      setDossier(previous => previous?.id === id ? null : previous);
      setNotice("Dossier withdrawn from the community archive.");
      await readFeed();
    }, "Unable to complete or refresh withdrawal. Refresh the archive.");
  }
  function votePublication(post: Publication, value: 1 | -1) {
    void communityTask(async () => {
      const {error: voteError} = await supabase.rpc("aad_vote_publication",{p_publication_id:post.id,p_value:post.my_vote === value ? 0 : value});
      if (voteError) throw new Error("Vote unavailable.");
      await readFeed();
      if (dossier?.id === post.id) await readDossier(post.id);
    }, "Unable to update or refresh this vote. Refresh before trying again.");
  }
  function branchPublication(post: Publication) {
    if (!window.confirm(`Pick up the thread of "${post.title}"? A private working copy will be created in The Files. Original attribution is retained; nothing is published automatically.`)) return;
    void communityTask(async () => {
      const {data:id,error:branchError} = await supabase.rpc("aad_branch_publication",{p_publication_id:post.id});
      if (branchError || !id) throw new Error("Unable to create branch.");
      router.push("/aad/files");
    }, "Unable to create a private research branch.");
  }
  function lineage(post: Publication) {
    if (!post.parent_id) return <p className="font-mono text-[10px] tracking-wider text-[#b96868]">ORIGINAL INVESTIGATION</p>;
    return <div className="flex flex-wrap items-center gap-2 text-xs text-[#aaaaaa]"><GitBranch size={14} className="text-[#b96868]"/> Branched from {post.parent_visible ? <button disabled={busy} type="button" onClick={()=>openPublication(post.parent_id!)} className="text-[#e2a0a0] underline">{userLabel(post.parent_author)}</button> : <span>{userLabel(post.parent_author)} (withdrawn)</span>}
      <span>· Original creator: {post.root_visible ? <button disabled={busy} type="button" onClick={()=>openPublication(post.root_id)} className="text-[#e2a0a0] underline">{userLabel(post.root_author)}</button> : userLabel(post.root_author)}</span></div>;
  }
  function voting(post: Publication) {
    const voteStyle = (value: number) => "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-bold disabled:opacity-50 " + (post.my_vote === value ? "border-[#b96868] bg-[#792d31] text-white" : "border-[#453437] bg-[#111112] text-[#dddddd] hover:border-[#b96868]");
    return <div className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={busy || post.is_mine} title={post.is_mine ? "You cannot vote on your own dossier" : "Support investigation"} aria-label="Support investigation" aria-pressed={post.my_vote === 1} onClick={()=>votePublication(post,1)} className={voteStyle(1)}><ThumbsUp size={14}/>{post.up_count}</button>
      <button type="button" disabled={busy || post.is_mine} title={post.is_mine ? "You cannot vote on your own dossier" : "Dispute investigation"} aria-label="Dispute investigation" aria-pressed={post.my_vote === -1} onClick={()=>votePublication(post,-1)} className={voteStyle(-1)}><ThumbsDown size={14}/>{post.down_count}</button>
      <span className="inline-flex items-center gap-2 px-2 text-xs text-[#aaaaaa]"><GitBranch size={15}/>{post.branch_count} published {post.branch_count === 1 ? "branch" : "branches"}</span>
    </div>;
  }
  function ranking(title: string, posts: Publication[], positive: boolean) {
    return <section className={panel}>
      <div className="flex items-center gap-2 text-[#e2a0a0]">{positive ? <ThumbsUp size={18}/> : <ThumbsDown size={18}/>}<h2 className="font-black text-[#eeeeee]">{title}</h2></div>
      <p className="mt-1 font-mono text-[10px] tracking-widest text-[#b96868]">TOP 5 · {positive ? "SUPPORT" : "DISPUTE"}</p>
      <div className="mt-3 space-y-1">{posts.map((post,index)=><button type="button" key={post.id} disabled={busy} onClick={()=>openPublication(post.id)} className="flex w-full items-center gap-3 border-b border-[#38282a] px-1 py-3 text-left last:border-b-0 hover:bg-[#211719]"><span className="font-mono font-bold text-[#b96868]">{index+1}.</span><span className="min-w-0 flex-1 break-words text-sm font-semibold">{post.title}<span className="mt-1 block text-[10px] text-[#aaaaaa]">{userLabel(post.author_number)}</span></span><span className="font-mono text-xs text-[#e2a0a0]">{positive ? post.up_count : post.down_count}</span></button>)}
      {!posts.length && <p className="py-4 text-xs text-[#aaaaaa]">Awaiting community votes.</p>}</div>
    </section>;
  }

  const chosen = entries.find(item => item.id === activeId);
  const visible = entries.filter(item => (item.title + "\n" + item.content).toLowerCase().includes(search.trim().toLowerCase()));
  const archivedVersions = new Set(entries.map(item => item.source_note_id + "|" + item.source_updated_at));
  const availableNotes = notes.filter(note => !archivedVersions.has(note.id + "|" + note.updated_at));

  return (
    <main className="relative flex min-h-[100dvh] flex-col bg-[#090a0b] text-sm text-[#e5e5e5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage: "radial-gradient(ellipse at 50% 10%, #42191c44, transparent 55%)"}}/>
      <header className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#292929] px-5 py-5 sm:px-8">
        <Link href="/aad/dashboard" className="inline-flex items-center gap-2 text-xs tracking-wide text-[#aaaaaa] hover:text-white"><ArrowLeft size={16}/> HEADQUARTERS</Link>
        <div className="text-center"><div className="text-2xl font-black tracking-[0.26em]">AETHER</div><p className="mt-1 text-[10px] font-bold tracking-[0.35em] text-[#b96868]">AFTER DARK</p></div>
        {profile && <p className="font-mono text-xs font-bold"><span aria-hidden="true" className="mr-2 inline-block h-3 w-10 bg-[#eeeeee] align-middle"/>USER {String(profile.user_number).padStart(3,"0")}</p>}
      </header>
      <section className="relative mx-auto w-full max-w-6xl flex-1 px-5 py-7 sm:px-8">
        <p className="font-mono text-[10px] tracking-widest text-[#b96868]">TRANSMISSION 007 — SEALED INVESTIGATIONS</p>
        <h1 className="mt-2 flex items-center gap-3 text-3xl font-black"><Archive size={29} className="text-[#b96868]"/>The Archives</h1>
        <p className="mt-2 text-[#aaaaaa]">Every investigation leaves a record.</p>
        {loading ? <p role="status" className="mt-8 text-[#aaaaaa]">RETRIEVING SEALED RECORDS…</p> : !profile ? <div className={panel + " mt-6"}><p role="alert">{error || "Returning to authentication…"}</p><button type="button" onClick={() => window.location.reload()} className={button + " mt-3"}>RETRY</button></div> : <>
          <div className="mt-6 flex flex-wrap gap-2 border-b border-[#38282a] pb-3">
            <button type="button" disabled={busy} onClick={() => setTab("private")} aria-pressed={tab === "private"} className={tab === "private" ? button : "rounded-md border border-[#38282a] px-4 py-2.5 text-xs font-bold text-[#aaaaaa]"}><Lock size={14} className="mr-2 inline"/>MY ARCHIVE · {entries.length}</button>
            <button type="button" disabled={busy} onClick={showCommunity} aria-pressed={tab === "community"} className={tab === "community" ? button : "rounded-md border border-[#38282a] px-4 py-2.5 text-xs font-bold text-[#aaaaaa]"}><Radio size={14} className="mr-2 inline"/>COMMUNITY ARCHIVE</button>
          </div>
          {error && <p role="alert" className="mt-3 rounded-md border border-[#794044] bg-[#29191b] p-3 text-[#f1b7b7]">{error}</p>}
          {notice && <p role="status" className="mt-3 rounded-md border border-[#453437] p-3 text-[#eeeeee]">{notice}</p>}
          {tab === "community" ? <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black">Community Intelligence</h2><p className="mt-1 text-xs text-[#aaaaaa]">Question everything. Including each other.</p></div><button type="button" disabled={busy} onClick={showCommunity} className={button}><RefreshCw size={14}/> REFRESH</button></div>
            {busy && <p role="status" className="font-mono text-xs text-[#b96868]">PROCESSING TRANSMISSION…</p>}
            <div className="grid gap-4 md:grid-cols-2">
              {ranking("Most Supported",feed?.top_up ?? [],true)}
              {ranking("Most Disputed",feed?.top_down ?? [],false)}
            </div>
            <p className="font-mono text-[10px] text-[#aaaaaa]">COMMUNITY POPULARITY IS NOT A MEASURE OF EVIDENCE.</p>
            {dossier && <article ref={dossierRef} className={panel + " scroll-mt-5 border-[#794044] sm:p-6"}>
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-mono text-[10px] tracking-widest text-[#b96868]">DECLASSIFIED DOSSIER · {userLabel(dossier.author_number)}</p><button type="button" disabled={busy} onClick={()=>setDossier(null)} className="text-xs text-[#aaaaaa] underline">CLOSE DOSSIER</button></div>
              <h2 className="mt-3 break-words text-2xl font-black">{dossier.title}</h2><p className="mb-3 mt-2 text-xs text-[#aaaaaa]">{date(dossier.published_at)}</p>{lineage(dossier)}
              <div className="my-5 whitespace-pre-wrap break-words border-y border-[#38282a] py-5 leading-7">{dossier.content}</div>
              <div className="flex flex-wrap items-center justify-between gap-3">{voting(dossier)}<div className="flex flex-wrap gap-2"><button type="button" disabled={busy} onClick={()=>branchPublication(dossier)} className={button}><GitBranch size={15}/> PICK UP THE THREAD</button>{dossier.is_mine && <button type="button" disabled={busy} onClick={()=>withdrawPublication(dossier.id)} className="rounded-md border border-[#794044] px-3 py-2 text-xs font-bold text-[#e2a0a0]">WITHDRAW</button>}</div></div>
              <div className="mt-5 border-t border-[#38282a] pt-4"><h3 className="font-mono text-xs tracking-widest text-[#b96868]">CONNECTED THREADS</h3><div className="mt-3 space-y-2">{(dossier.branches ?? []).map(child=><button type="button" disabled={busy} onClick={()=>openPublication(child.id)} key={child.id} className="flex w-full items-start gap-3 rounded-md border border-[#38282a] p-3 text-left hover:bg-[#211719]"><GitBranch size={15} className="mt-1 text-[#b96868]"/><span className="min-w-0 flex-1"><span className="block break-words font-semibold">{child.title}</span><span className="text-[10px] text-[#aaaaaa]">{userLabel(child.author_number)}</span></span></button>)}
              {!dossier.branches?.length && <p className="text-xs text-[#aaaaaa]">No published branches yet. Pick up the thread to start one.</p>}</div></div>
            </article>}
            <section className={panel}>
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-black">Latest Declassifications</h2><form onSubmit={event=>{event.preventDefault();browseFeed(0,feedSearch.trim());}} className="flex flex-wrap items-center gap-2"><input aria-label="Search community titles" maxLength={200} value={feedSearch} disabled={busy} onChange={event=>setFeedSearch(event.target.value)} placeholder="Search dossier titles…" className={input + " max-w-[250px]"}/><button type="submit" disabled={busy} className={button}><Search size={14}/> SEARCH</button>{appliedSearch && <button type="button" disabled={busy} className="text-xs text-[#e2a0a0] underline" onClick={()=>{setFeedSearch("");browseFeed(0,"");}}>CLEAR</button>}</form></div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">{(feed?.recent ?? []).map(post=><article key={post.id} className="min-w-0 rounded-lg border border-[#38282a] bg-[#101012] p-4"><p className="font-mono text-[10px] tracking-widest text-[#b96868]">{userLabel(post.author_number)}</p><h3 className="mt-2 break-words text-lg font-black">{post.title}</h3><p className="mb-3 mt-1 text-[10px] text-[#aaaaaa]">{date(post.published_at)}</p>{lineage(post)}<p className="my-3 whitespace-pre-wrap break-words text-xs leading-5 text-[#aaaaaa]">{post.excerpt}{(post.excerpt?.length ?? 0) >= 260 ? "…" : ""}</p>{voting(post)}<button type="button" disabled={busy} onClick={()=>openPublication(post.id)} className={button + " mt-4 w-full"}><FileText size={14}/> ACCESS DOSSIER</button></article>)}</div>
              {feed && !feed.recent.length && <div className="py-10 text-center text-[#aaaaaa]"><Radio size={35} className="mx-auto mb-3 text-[#b96868]"/>{appliedSearch ? "No matching community investigations." : "No dossiers have been declassified on this page yet."}<p className="mt-2 text-xs">Publish from My Archive to begin.</p></div>}
              {!feed && !busy && <p className="mt-4 text-xs text-[#aaaaaa]">Refresh to retrieve the community archive.</p>}
              {feed && <div className="mt-4 flex items-center justify-between gap-3"><button type="button" disabled={busy || feedOffset===0} onClick={()=>browseFeed(Math.max(0,feedOffset-PAGE_SIZE),appliedSearch)} className={button}>PREVIOUS</button><span className="font-mono text-xs text-[#aaaaaa]">PAGE {Math.floor(feedOffset/PAGE_SIZE)+1}</span><button type="button" disabled={busy || feed.recent.length<PAGE_SIZE} onClick={()=>browseFeed(feedOffset+PAGE_SIZE,appliedSearch)} className={button}>NEXT</button></div>}
            </section>
            {!!feed?.mine.length && <details className={panel}><summary className="cursor-pointer font-bold">My Declassifications</summary><div className="mt-3 space-y-2">{feed.mine.map(post=><div key={post.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#38282a] p-3"><span className="min-w-0 break-words">{post.title}<span className="ml-2 font-mono text-[10px] text-[#aaaaaa]">{post.active ? "PUBLISHED" : "WITHDRAWN"}</span></span>{post.active && <button type="button" disabled={busy} onClick={()=>withdrawPublication(post.id)} className="text-xs text-[#e2a0a0] underline">WITHDRAW</button>}</div>)}</div></details>}
          </div> : <>
            <div className={panel + " mt-5 flex flex-wrap items-end gap-4"}>
              <div className="min-w-[220px] flex-1"><p className="font-mono text-[10px] tracking-widest text-[#b96868]">SEAL AN INVESTIGATION</p><label htmlFor="archive-note" className="mt-2 block text-xs text-[#aaaaaa]">Choose a saved research file to preserve as a completed dossier.</label><select id="archive-note" value={noteId} onChange={event => setNoteId(event.target.value)} disabled={busy} className={input + " mt-2"}><option value="">Select a saved file…</option>{availableNotes.map(note => <option key={note.id} value={note.id}>{note.title}</option>)}</select></div>
              <button type="button" onClick={archiveFile} disabled={busy || !availableNotes.some(note => note.id === noteId)} className={button}><Archive size={15}/> {busy ? "SEALING…" : "ARCHIVE FILE"}</button>
              <p className="w-full text-xs text-[#aaaaaa]">Creates a private, read-only snapshot of the saved version. It does not delete the original or publish anything.</p>
            </div>
            <div className="mt-4 grid items-start gap-4 md:grid-cols-[280px_minmax(0,1fr)]">
              <aside className={panel}>
                <h2 className="font-mono text-xs tracking-widest text-[#b96868]">SEALED DOSSIERS</h2>
                <div className="relative mt-3"><Search size={15} className="absolute left-3 top-3 text-[#999999]"/><input aria-label="Search archived investigations" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search investigations…" className={input + " pl-9"}/></div>
                <div className="mt-3 max-h-[500px] space-y-2 overflow-auto">
                  {visible.map(entry => <button key={entry.id} type="button" onClick={() => setActiveId(entry.id)} aria-pressed={activeId === entry.id} className={"flex w-full items-start gap-3 rounded-md border p-3 text-left " + (activeId === entry.id ? "border-[#794044] bg-[#29191b]" : "border-[#30282a] bg-[#111112] hover:border-[#794044]")}><FileText size={16} className="mt-1 shrink-0 text-[#b96868]"/><span className="min-w-0"><span className="block break-words font-semibold">{entry.title}</span><span className="mt-1 block text-[10px] text-[#aaaaaa]">{date(entry.archived_at)}</span></span></button>)}
                  {!visible.length && <p className="py-5 text-center text-xs text-[#aaaaaa]">{entries.length ? "No matching investigations." : "No sealed investigations yet."}</p>}
                </div>
              </aside>
              <article className={panel + " min-h-[400px] sm:p-6"}>
                {chosen ? <><div className="flex flex-wrap items-center justify-between gap-3"><span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#b96868]"><Lock size={14}/> PRIVATE DOSSIER</span><span className="inline-flex items-center gap-2 rounded-md border border-[#794044] px-3 py-1.5 text-xs text-[#e2a0a0]"><CheckCircle2 size={14}/> ARCHIVED</span></div><h2 className="mt-5 break-words text-2xl font-black">{chosen.title}</h2><p className="mt-2 text-xs text-[#aaaaaa]">Archived {date(chosen.archived_at)} · Source saved {date(chosen.source_updated_at)}</p><div className="mt-5 whitespace-pre-wrap break-words border-t border-[#38282a] pt-5 leading-7">{chosen.content}</div><div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#38282a] pt-4"><button type="button" disabled={busy} onClick={() => {
                  const published = feed?.mine.find(post=>post.archive_id===chosen.id && post.active);
                  if (published) {setTab("community");openPublication(published.id);}
                  else publishEntry(chosen);
                }} className={button}><Radio size={15}/> {feed?.mine.some(post=>post.archive_id===chosen.id && post.active) ? "VIEW PUBLISHED DOSSIER" : "DECLASSIFY & PUBLISH"}</button><button type="button" disabled={busy} onClick={() => removeEntry(chosen)} className="inline-flex items-center gap-2 rounded-md border border-[#794044] px-3 py-2 text-xs font-semibold text-[#e2a0a0] hover:bg-[#29191b] disabled:opacity-50"><Trash2 size={14}/> REMOVE SNAPSHOT</button></div></> : <div className="flex min-h-[350px] flex-col items-center justify-center text-center"><Archive size={44} className="mb-4 text-[#b96868]" strokeWidth={1.3}/><h2 className="text-xl font-bold">The record awaits.</h2><p className="mt-2 max-w-sm text-[#aaaaaa]">Select an archived investigation or seal a saved file above.</p><Link href="/aad/files" className={button + " mt-5"}>RETURN TO THE FILES</Link></div>}
              </article>
            </div>
          </>}
        </>}
      </section>
      <footer className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#292929] px-5 py-5 font-mono text-[10px] tracking-wider text-[#999999] sm:px-8"><span>FILE: AAD-007</span><span aria-hidden="true" className="h-3 w-20 bg-[#eeeeee]"/><span>END TRANSMISSION</span></footer>
    </main>
  );
}
