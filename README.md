# LinkForge

**One link. Every file. Infinite possibilities.**

LinkForge is a free, open-source, privacy-first file workspace for downloading permitted public resources and processing files locally in the browser.

> **Early development:** the repository is being built in verified phases. The first milestone establishes the application shell, theme system, product documentation, and a local-only file intake experience. Tools are not marked complete until they work with real files and pass tests.

## Product principles

- No account, login, subscription, credits, advertisements, or tracking.
- Browser-first processing: files selected for local tools stay on the user's device.
- No external processing without a clear disclosure and explicit user action.
- Keep original files unchanged; produce a separate output.
- Honest support matrix: no claims of universal platform compatibility.
- Respect copyright, platform terms, DRM, authentication, paywalls, and access controls.
- Open-source, self-hostable, accessible, and mobile-first.

## Current status

| Area | Status |
| --- | --- |
| Product brief and architecture | In progress |
| Next.js application shell | Initial milestone |
| Modern / Classic theme system | Initial milestone |
| Local file intake and file-type suggestions | Initial milestone |
| ZIP creation and selective extraction | Implemented in browser; ZIP only, with documented safety limits |
| Image tools | Planned; not yet implemented |
| PDF Studio | Planned; not yet implemented |
| URL downloader | Planned; not yet implemented |
| Audio / video tools | Planned; not yet implemented |
| Optional on-device AI | Research / planned |

The ZIP & Archive Manager at `/tools/zip-archive` creates ZIPs from local files, lists entries in uploaded ZIPs, and exports selected safe entries as a new ZIP. It runs in the browser and does not upload files. ZIP encryption and RAR/7Z are not supported. Archive metadata safety checks are best-effort, so users should not open untrusted archives.\n\nThe homepage's local file intake does not upload files. At this stage it inspects file names and browser-provided metadata only; it does not claim to process or convert the selected files.

## Technology direction

- Next.js App Router, React, and TypeScript.
- Tailwind CSS 4 for utility styling, with design tokens in CSS.
- Web Workers for expensive browser-side processing.
- Lazy-loaded tools and optional 3D scenes.
- No database or authentication in the core product.
- Browser memory and IndexedDB only where a tool genuinely needs them.

The initial application shell intentionally avoids adding heavy media or 3D dependencies before their features are implemented.

## Getting started

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

Run all three before proposing a release. Do not describe a check as passing unless it has actually been run.

## Documentation

- [Agent instructions](./AGENTS.md)
- [Product requirements](./docs/PRODUCT_REQUIREMENTS.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Roadmap](./docs/ROADMAP.md)
- [Security policy](./SECURITY.md)
- [Third-party dependencies](./THIRD_PARTY.md)
- [Contributing](./CONTRIBUTING.md)

## Open source

LinkForge is intended to be released under the MIT License. See [LICENSE](./LICENSE).

## Important download notice

Only download resources you own or are authorized to download. LinkForge will not bypass DRM, authentication, paywalls, private access controls, or a platform's restrictions. Support depends on the source's technical behavior, licence, and terms.
