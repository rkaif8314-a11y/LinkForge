# LinkForge product requirements

## Product summary

LinkForge is a universal digital file workspace: users can paste a permitted public resource URL, drop a local file, or choose a tool. It combines a direct-resource downloader with browser-first utilities for images, PDFs, archives, audio/video, and optional local AI enhancement.

The product is free and open-source, requires no account, and should be useful without any third-party AI provider.

## Principles

- No login, registration, subscription, credits, advertising, or user tracking.
- Local processing by default. File bytes do not leave the device for local tools.
- No hidden cloud upload or invisible remote AI calls.
- Files remain unchanged; tools create separate outputs.
- Every tool has a clear input → options → preview → run → result/download flow.
- Support claims must be specific and evidence-based.
- Comply with copyright, licences, platform terms, access controls, and applicable law.

## Core user journeys

### A. Local file workflow

1. Add via drag-and-drop, file picker, or clipboard paste where the browser supports it.
2. Detect file kind using extension and, as tools are implemented, content signatures.
3. Suggest relevant tools.
4. Open a dedicated tool page.
5. Choose options and preview the intended operation.
6. Process locally in the browser or a Web Worker.
7. Download the new output.
8. Release temporary resources and preserve the original input.

### B. Public URL workflow

1. Accept an http/https URL.
2. Validate syntax and inspect the host without requesting private or restricted destinations.
3. Identify whether the input appears to be a direct file URL or a supported public source.
4. Explain the exact access method and whether any server will receive the request.
5. Show reliable resource details only after they are actually obtained.
6. Download only when technically accessible and legally/permitted by source terms.

Never promise that an arbitrary website can be downloaded. No bypass of DRM, login, paywall, or platform restrictions.

### C. Tool-first workflow

1. Search or browse the tool directory.
2. Select a dedicated tool.
3. Add files.
4. Preview options.
5. Run a real implementation.
6. Download the output and clear temporary state.

## Tool families and scope

### URL downloader
- Direct public image, audio, video, document, and archive URLs.
- Permitted public collections such as Wikimedia Commons and Internet Archive, subject to individual resource terms.
- Validate URLs, show accurate filename/type/size when available, and explain CORS limitations.
- A server proxy is a separate future capability, not an invisible CORS workaround.

### Image studio
- Resize, crop, rotate, compress, convert PNG/JPEG/WebP, inspect and remove metadata, and compare before/after.
- Advanced AI enhancement only when a compatible model, licence, device capability, and download size are disclosed.

### PDF studio
- Render PDF pages and thumbnails; merge, split, reorder, rotate, delete, and extract pages.
- Add text, images, shapes, highlights, and drawn signatures; fill forms where supported.
- Page numbers, watermarks, image-to-PDF, PDF-to-images, compression, and OCR.
- Be explicit: overlays do not rewrite existing embedded PDF text. Covering text with a white shape is not secure redaction.

### Archive manager
- Create ZIPs from files/folders.
- List contents before extraction; extract selected entries or all.
- Reject unsafe paths; limit entry count and expanded total size.
- Clearly explain encrypted and unsupported archives.

### Audio/video
- Trim, convert, compress, extract audio, mute, change speed/volume, and create GIFs where formats and browser resources allow.
- Show real progress and cancellation. Warn about memory and file-size demands.
- Heavy browser-side processing must be lazy-loaded and worker-backed where possible.

### Optional AI enhancement
- Prefer local/browser inference and open-source models.
- Show model download size before fetching.
- Compare input/output before download.
- AI is optional; essential tools remain usable with AI unavailable.
- Never send user content to remote AI without explicit consent.

### Extra utilities
- QR maker/reader, file hash checker, batch rename, text/JSON formatter, and additional tools selected through user value and feasibility.

## UX requirements

- Responsive from 360px upward.
- Keyboard accessible, visible focus, and WCAG AA contrast.
- Distinct 3D Modern and Classic styles; Classic has no 3D or decorative motion.
- Light/dark color modes.
- Respect reduced motion and device capability.
- Each tool has empty, loading, progress, success, cancelled, and error states.
- Every error explains what happened and the next safe action.
- Never discard the user's input after an error.

## Non-goals

- No unrestricted social platform ripping.
- No DRM, paywall, authentication, or private resource bypass.
- No malware execution or arbitrary file execution.
- No guarantee of unlimited file sizes or unlimited hosted compute.
- No required cloud storage or account-based file history.

## Current implementation truth

The initial milestone is an app shell and local file-intake experience. ZIP, image, PDF, URL, media, and AI tools are not considered complete until their real processing paths and tests are in the repository.
