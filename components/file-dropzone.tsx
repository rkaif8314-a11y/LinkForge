"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

type FileKind = "image" | "pdf" | "archive" | "audio" | "video" | "document" | "text" | "unknown";
type LocalFile = { id: string; file: File; kind: FileKind };

const ACCEPTED_TYPES = ".png,.jpg,.jpeg,.webp,.gif,.avif,.tif,.tiff,.pdf,.zip,.tar,.gz,.7z,.mp3,.wav,.flac,.m4a,.ogg,.mp4,.mov,.webm,.mkv,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.json,.xml";

function getFileKind(file: File): FileKind {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("audio/")) return "audio";
  if (file.type.startsWith("video/")) return "video";
  if (ext === "pdf" || file.type === "application/pdf") return "pdf";
  if (["zip", "tar", "gz", "7z"].includes(ext)) return "archive";
  if (["txt", "md", "csv", "json", "xml"].includes(ext)) return "text";
  if (["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(ext)) return "document";
  return "unknown";
}

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function suggestionFor(kind: FileKind) {
  const suggestions: Record<FileKind, string> = {
    image: "Image Studio is next in the build plan.",
    pdf: "PDF Studio is on the roadmap.",
    archive: "ZIP & Archive tools are on the roadmap.",
    audio: "Media Studio is planned for a later milestone.",
    video: "Media Studio is planned for a later milestone.",
    document: "Document conversion is planned for a later milestone.",
    text: "Text & data utilities are planned for a later milestone.",
    unknown: "This file type has not been mapped to a tool yet.",
  };
  return suggestions[kind];
}

export function FileDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<LocalFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  function addFiles(list: FileList | null) {
    if (!list?.length) return;
    const incoming = Array.from(list).map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${crypto.randomUUID()}`,
      file,
      kind: getFileKind(file),
    }));
    setFiles((current) => [...current, ...incoming]);
    if (inputRef.current) inputRef.current.value = "";
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(event.target.files);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  return (
    <section className="intake-card" aria-labelledby="dropzone-title">
      <div
        className={isDragging ? "dropzone is-dragging" : "dropzone"}
        onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false);
        }}
        onDrop={onDrop}
      >
        <input ref={inputRef} className="visually-hidden" type="file" multiple accept={ACCEPTED_TYPES}
          onChange={onInputChange} aria-label="Choose files from your device" />
        <div className="drop-icon" aria-hidden="true"><span>↥</span></div>
        <p className="eyebrow">YOUR WORKSPACE STARTS HERE</p>
        <h2 id="dropzone-title">Drop a file. Find your next tool.</h2>
        <p className="drop-copy">Images, PDFs, archives, audio, video and documents. Files stay in this browser tab.</p>
        <div className="drop-actions">
          <button className="button button-primary" type="button" onClick={() => inputRef.current?.click()}>
            Choose files <span aria-hidden="true">↗</span>
          </button>
          <span className="drop-hint">or drag and drop here</span>
        </div>
        <p className="privacy-note"><span aria-hidden="true">◆</span> Local intake only · Nothing is uploaded</p>
      </div>
      {files.length > 0 && (
        <div className="selected-files" aria-live="polite">
          <div className="selected-heading">
            <div><p className="eyebrow">LOCAL SELECTION</p><h3>{files.length} {files.length === 1 ? "file" : "files"} ready</h3></div>
            <button className="text-button" type="button" onClick={() => setFiles([])}>Clear selection</button>
          </div>
          <ul className="file-list">
            {files.map(({ id, file, kind }) => (
              <li className="file-row" key={id}>
                <span className="file-kind" aria-hidden="true">{kind === "image" ? "▧" : kind === "archive" ? "▣" : kind === "audio" ? "♫" : kind === "video" ? "▷" : "▤"}</span>
                <span className="file-details"><strong>{file.name}</strong><small>{kind.toUpperCase()} · {formatBytes(file.size)}</small></span>
                <span className="file-suggestion">{suggestionFor(kind)}</span>
              </li>
            ))}
          </ul>
          <p className="intake-disclaimer">This milestone reads file names, browser MIME labels and sizes only. It does not upload, convert, modify, or preview file contents yet.</p>
        </div>
      )}
    </section>
  );
}