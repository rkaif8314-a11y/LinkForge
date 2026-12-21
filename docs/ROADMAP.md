# LinkForge roadmap

A milestone is complete only after its real behavior is tested on supported desktop and mobile browsers. Documentation or a visually finished card does not make a tool complete.

## M0 — Product foundation
- [x] Confirm LinkForge project identity and public repository.
- [x] Establish product, privacy, security, architecture, and agent rules.
- [ ] Build and verify the application locally.
- [ ] Add CI for lint, typecheck, tests, and production build.

## M1 — App shell and file intake
- [ ] Responsive home page and tool directory.
- [ ] 3D Modern / Classic visual styles.
- [ ] Light / dark modes and local preference persistence.
- [ ] Drag-and-drop and file-picker intake.
- [ ] Accurate basic file metadata and type suggestions.
- [ ] Reduced-motion, keyboard, and mobile checks.

## M2 — ZIP and image tools
- [x] ZIP creation from selected files (browser-local JSZip engine).
- [x] ZIP content listing before extraction.
- [x] Selective extraction with path, symlink, entry-count, per-file, expanded-size, and compression-ratio checks (metadata checks are best-effort).
- [ ] Image resize, crop, rotate, compression, and PNG/JPEG/WebP conversion.
- [ ] Metadata inspection/removal and before/after comparison.
- [ ] Real-file, malformed-file, and limit tests.

## M3 — PDF Studio
- [ ] PDF rendering and page thumbnails.
- [ ] Merge, split, reorder, rotate, delete, and extract pages.
- [ ] Add text/images/shapes/highlights/signature overlays.
- [ ] Image-to-PDF and PDF-to-image export.
- [ ] Compression and OCR subject to capability/licence checks.
- [ ] Explain overlay vs embedded text editing and secure-redaction limitations.

## M4 — URL downloader
- [ ] Direct public file URL support.
- [ ] Browser-native attempt and accurate CORS explanation.
- [ ] Allowlisted/verified source adapters only where terms permit.
- [ ] Threat model and SSRF tests before any proxy exists.
- [ ] Clear disclosure if a resource passes through a server.
- [ ] No DRM/login/paywall/private-content or prohibited platform bypass.

## M5 — Audio and video
- [ ] Evaluate browser FFmpeg/WASM feasibility and device limits.
- [ ] Trim, convert, compress, extract audio, mute, speed/volume, GIF.
- [ ] Real progress, cancellation, memory handling, and size warnings.

## M6 — Optional on-device AI and extras
- [ ] Evaluate open-source model licences and model size.
- [ ] Local image enhancement and audio denoising where practical.
- [ ] QR maker/reader, hashing, batch rename, text/JSON formatter.
- [ ] Explicit local model download, progress, storage, and cleanup.

## M7 — Hardening and release
- [ ] Accessibility audit and keyboard-only checks.
- [ ] Performance budgets and lazy loading.
- [ ] PWA/offline behavior for eligible local tools.
- [ ] Dependency/license audit.
- [ ] Security tests and browser matrix.
- [ ] Docker/self-hosting and free-tier deployment notes.
- [ ] Screenshots, release notes, and verified support matrix.

## Release gate

A feature can be marked done only when:
- it works with representative real files;
- invalid, corrupt, oversized, and cancelled inputs fail safely;
- the original file is preserved;
- file bytes stay on-device unless a disclosed remote feature is explicitly invoked;
- supported mobile and desktop flows are tested;
- docs accurately describe limits;
- CI and production build pass.
