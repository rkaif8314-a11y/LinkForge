# LinkForge agent instructions

These instructions apply to every coding agent and every task in this repository. Read this file and the relevant documents in `docs/` before editing.

## Identity and product decisions

- Product and repository name: **LinkForge**. Do not rename it to FileNest, OmniGrab, or another candidate. The uploaded reference PDFs contain alternative names; the owner's current choice is LinkForge.
- Product: a free, open-source, no-login file workspace for permitted downloads and real file utilities.
- Core promise: local-first, privacy-first, no accounts, no subscription, no credits, no ads, no tracking.
- Keep the user's original input untouched. Generate new output files.
- The product must work without AI and without any paid API key.

## Non-negotiable engineering rules

1. Inspect the current repository and git diff before editing. Never assume files are unchanged since the previous task.
2. Prefer browser-side processing. A local tool must not transmit file bytes to a server or third party.
3. Before any feature sends data off-device, disclose exactly what is sent, why, to which service, and obtain an explicit user action.
4. Never add authentication, user accounts, a database, analytics, ads, tracking pixels, or paid services without a product-level decision from the owner.
5. Never simulate progress, fabricate metadata, fake download results, or label a stub as implemented.
6. Do not claim a feature is supported until it has been tested with real files and failure cases.
7. Keep heavy code out of the initial route. Lazy-load tool implementations, Web Workers, WASM binaries, 3D scenes, and AI models.
8. Preserve accessible keyboard behavior, visible focus, reduced-motion support, readable contrast, and mobile layouts starting at 360px.
9. Check package and model licences before adding dependencies. Record name, version, licence, purpose, and any caveat in `THIRD_PARTY.md`.
10. Keep network and server code separate from local file-processing code. Never make the browser a general-purpose proxy.

## URL and platform safety

- Support direct public file URLs and sources whose licence and terms allow retrieval.
- Prefer native browser download/navigation when it is safe and technically appropriate.
- A future server fetch/proxy must validate http/https only; reject localhost, loopback, private, link-local, multicast, reserved, and cloud metadata IP ranges; resolve and re-check DNS; validate every redirect; defend against DNS rebinding; enforce timeouts, byte caps, content-type checks, concurrency controls, and rate limits; and never log full query-bearing URLs.
- Do not bypass DRM, paywalls, authentication, private content, signed access controls, or platform restrictions.
- Do not implement ripping from YouTube, Instagram, Netflix, Spotify, or any source where the relevant terms or rights do not permit the operation. Do not promise universal platform support.
- Show an explicit explanation when a URL is unsupported or cannot be accessed. Never silently route it to an untrusted third-party proxy.

## File and archive safety

- Treat file names, MIME types, URLs, archive entries, metadata, and file contents as untrusted.
- Do not trust file extensions or browser MIME labels alone; use signatures where appropriate.
- Defend archive extraction against path traversal, symlinks, decompression bombs, excessive entry counts, and excessive expanded size.
- Never execute, auto-open, or silently preview executable files.
- Set realistic per-tool size limits and fail without losing the original file.
- Revoke object URLs and terminate workers after use. Avoid unnecessary copies of large ArrayBuffers.

## Design system

- Two visual styles: **3D Modern** and **Classic**.
- 3D Modern uses a deep navy base (#0B1437), electric blue (#3D6BFF), mint (#3DDCB0), and restrained dimensional effects.
- Classic uses white (#FFFFFF), ink (#172033), navy (#1E3A8A), thin borders, and no 3D or decorative motion.
- Also provide light/dark color modes, while keeping Classic motion-free.
- Load 3D only on demand. Disable it for reduced-motion preferences, weak devices, or unavailable WebGL.
- Do not sacrifice performance, clarity, or accessibility for visual effects.

## Workflow

For each task:
1. Read this file and the relevant product/architecture/roadmap docs.
2. Inspect the existing implementation and identify the smallest coherent change.
3. Implement real behavior; do not add decorative controls that imply missing functionality.
4. Add or update tests for normal, invalid, boundary, and failure cases.
5. Run lint, typecheck, tests, and production build as applicable.
6. Report exactly what changed, what commands ran, what passed, and what remains unimplemented.
7. Update docs and the roadmap so the repository's stated status matches its real state.

## Git and deployment

- Use small, meaningful commits with descriptive messages.
- Do not rewrite public history or force-push without explicit owner approval.
- Do not deploy, configure paid services, or incur costs without explicit approval.
- Never commit secrets. Keep `.env.example` limited to documented, non-secret placeholders.
