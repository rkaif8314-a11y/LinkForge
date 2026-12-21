"use client";

import { useRef, useState, type ChangeEvent } from "react";
import JSZip from "jszip";

const MAX_FILES = 500;
const MAX_FILE_SIZE = 100 * 1024 * 1024;
const MAX_TOTAL_SIZE = 250 * 1024 * 1024;

type Entry = { name: string; size: number; compressed: number; directory: boolean; unsafe: boolean };

function bytes(value: number) {
  if (value < 1024) return `${value} B`;
  const units = ["KB", "MB", "GB"];
  let n = value / 1024;
  let unit = units[0];
  for (let i = 1; n >= 1024 && i < units.length; i++) { n /= 1024; unit = units[i]; }
  return `${n.toFixed(1)} ${unit}`;
}

function safePath(name: string) {
  const normalized = name.replace(/\\/g, "/");
  return !normalized.startsWith("/") && !/^[a-z]:/i.test(normalized) &&
    !normalized.split("/").some((part) => part === ".." || part === ".");
}

function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function ZipArchiveStudio() {
  const zipRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef<HTMLInputElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [archive, setArchive] = useState<JSZip | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [name, setName] = useState("linkforge-archive");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function openZip(file?: File) {
    if (!file) return;
    setBusy(true); setError(""); setNotice(""); setEntries([]); setArchive(null);
    try {
      if (!file.name.toLowerCase().endsWith(".zip")) throw new Error("Only ZIP archives are supported in this release.");
      if (file.size > MAX_TOTAL_SIZE) throw new Error("ZIP file exceeds the 250 MB input limit.");
      const loaded = await JSZip.loadAsync(file, { checkCRC32: false, createFolders: false });
      const found = Object.entries(loaded.files).map(([entryName, item]) => {
        const internal = item as JSZip.JSZipObject & { _data?: { uncompressedSize?: number; compressedSize?: number }; unixPermissions?: number | string; unsafeOriginalName?: string };
        const size = internal._data?.uncompressedSize ?? 0;
        const compressed = internal._data?.compressedSize ?? 0;
        const mode = typeof internal.unixPermissions === "string" ? Number.parseInt(internal.unixPermissions, 8) : internal.unixPermissions;
        const symlink = typeof mode === "number" && (mode & 0o170000) === 0o120000;
        const bombRatio = size > 1024 * 1024 && compressed > 0 && size / compressed > 200;
        return { name: entryName, size, compressed, directory: item.dir,
          unsafe: !safePath(entryName) || (internal.unsafeOriginalName ? !safePath(internal.unsafeOriginalName) : false) || symlink || size > MAX_FILE_SIZE || bombRatio };
      }).filter((entry) => entry.name);
      if (found.length > MAX_FILES) throw new Error("Archive contains more than 500 entries.");
      if (found.reduce((sum, item) => sum + item.size, 0) > MAX_TOTAL_SIZE) throw new Error("Expanded archive exceeds the 250 MB safety limit.");
      setArchive(loaded); setEntries(found);
      setSelected(found.filter((item) => !item.directory && !item.unsafe).map((item) => item.name));
      setNotice(`Inspected ${found.length} entries. Unsafe entries are disabled.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not inspect this ZIP.");
    } finally {
      setBusy(false);
      if (zipRef.current) zipRef.current.value = "";
    }
  }

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(event.target.files ?? []);
    const next = [...files, ...incoming];
    if (next.length > MAX_FILES || next.some((file) => file.size > MAX_FILE_SIZE) || next.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL_SIZE) {
      setError("Limits: 500 files, 100 MB per file, 250 MB total."); return;
    }
    setError(""); setFiles(next);
    if (filesRef.current) filesRef.current.value = "";
  }

  async function createZip() {
    if (!files.length) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const zip = new JSZip();
      for (const file of files) zip.file(file.name.replace(/[\\/]/g, "_").replace(/^\.+/, "file"), file);
      const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } });
      saveBlob(blob, `${name.trim().replace(/[^a-z0-9-_]/gi, "-") || "linkforge-archive"}.zip`);
      setNotice(`Created ZIP · ${bytes(blob.size)}`);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "ZIP creation failed."); }
    finally { setBusy(false); }
  }

  async function extractSelected() {
    if (!archive || !selected.length) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const output = new JSZip();
      for (const path of selected) {
        const entry = entries.find((item) => item.name === path);
        if (!entry || entry.unsafe || entry.directory || !safePath(path)) continue;
        const item = archive.file(path);
        if (!item) continue;
        const data = await item.async("uint8array");
        if (data.byteLength > MAX_FILE_SIZE) throw new Error(`File exceeds limit: ${path}`);
        output.file(path, data);
      }
      const blob = await output.generateAsync({ type: "blob", compression: "DEFLATE" });
      saveBlob(blob, "linkforge-extracted-files.zip");
      setNotice(`Prepared ${selected.length} selected file(s) · ${bytes(blob.size)}`);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Extraction failed."); }
    finally { setBusy(false); }
  }

  return <div className="zip-studio">
    <section className="zip-panel">
      <div className="zip-panel-heading"><span className="zip-icon">▣</span><div><p className="eyebrow">OPEN AN ARCHIVE</p><h2>Inspect before extracting.</h2></div></div>
      <p className="zip-description">Open a ZIP, inspect its entries and download selected safe files as a new ZIP. The original is never changed.</p>
      <input ref={zipRef} className="visually-hidden" type="file" accept=".zip,application/zip" onChange={(event) => void openZip(event.target.files?.[0])} />
      <button className="button button-primary" disabled={busy} onClick={() => zipRef.current?.click()} type="button">{busy ? "Working…" : "Choose ZIP file"}</button>
      {archive && <div className="archive-results">
        <div className="archive-toolbar"><strong>{entries.length} entries</strong><span>{selected.length} selected</span></div>
        <div className="archive-list">{entries.map((entry) => <label className={entry.unsafe ? "archive-entry is-unsafe" : "archive-entry"} key={entry.name}>
          <input type="checkbox" checked={selected.includes(entry.name)} disabled={entry.unsafe || entry.directory} onChange={() => setSelected((current) => current.includes(entry.name) ? current.filter((item) => item !== entry.name) : [...current, entry.name])} />
          <span className="archive-entry-icon">{entry.directory ? "▰" : "▤"}</span><span className="archive-entry-name">{entry.name}{entry.unsafe && <small>Blocked by safety checks</small>}</span><span className="archive-entry-size">{entry.directory ? "Folder" : bytes(entry.size)}</span>
        </label>)}</div>
        <button className="button button-primary" disabled={busy || !selected.length} onClick={() => void extractSelected()} type="button">Download selected as ZIP</button>
      </div>}
    </section>
    <section className="zip-panel">
      <div className="zip-panel-heading"><span className="zip-icon">＋</span><div><p className="eyebrow">CREATE AN ARCHIVE</p><h2>Bundle files together.</h2></div></div>
      <p className="zip-description">Select files from your device and create a compressed ZIP locally in your browser.</p>
      <input ref={filesRef} className="visually-hidden" type="file" multiple onChange={addFiles} />
      <button className="button button-quiet" type="button" onClick={() => filesRef.current?.click()}>Choose files</button>
      {files.length > 0 && <div className="zip-selected-list"><p>{files.length} files · {bytes(files.reduce((sum, file) => sum + file.size, 0))}</p>{files.map((file, i) => <div key={`${file.name}-${i}`}><span>{file.name}</span><small>{bytes(file.size)}</small></div>)}<button className="text-button" type="button" onClick={() => setFiles([])}>Clear selection</button></div>}
      <label className="zip-name-label" htmlFor="zip-output-name">Archive name</label><input id="zip-output-name" className="zip-name-input" value={name} maxLength={64} onChange={(event) => setName(event.target.value)} />
      <button className="button button-primary" type="button" disabled={busy || !files.length} onClick={() => void createZip()}>{busy ? "Working…" : "Create and download ZIP"}</button>
    </section>
    {error && <p className="zip-feedback zip-error" role="alert">{error}</p>}
    {notice && <p className="zip-feedback zip-success" role="status">{notice}</p>}
    <p className="zip-limit-note">Limits: ZIP input 250 MB · 500 entries · 100 MB per file · 250 MB expanded total. Encrypted ZIPs and RAR/7Z are not supported. Metadata-based ZIP bomb checks are best-effort; avoid untrusted archives.</p>
  </div>;
}
