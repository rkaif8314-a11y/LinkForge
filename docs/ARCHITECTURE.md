# LinkForge architecture

## Architecture goals

1. Keep local file bytes on the user's device for browser-side tools.
2. Keep the initial route lightweight.
3. Give each tool an isolated implementation and explicit capability declaration.
4. Make processing cancellable and resource-aware.
5. Keep optional server-assisted URL retrieval separate from local file tools.
6. Avoid auth, database, analytics, and required third-party services.

## Stack

- Next.js App Router and React with TypeScript.
- Tailwind CSS 4 plus a small token-based CSS design system.
- Web Workers for CPU-intensive operations.
- IndexedDB only for a user-visible local need (for example, optional local recent-task metadata or model caching).
- Optional React Three Fiber scene loaded dynamically after capability and motion checks.
- Open-source browser libraries added per-tool after licence and compatibility review.

The app shell deliberately does not import archive, PDF, media, AI, or 3D engines globally.

## Proposed source layout

```text
app/
  layout.tsx
  page.tsx
  tools/
    page.tsx
    [tool]/
      page.tsx
  privacy/
  about/
components/
  app-shell/
  file-intake/
  tool-card/
  theme/
lib/
  file-detection/
  tool-registry/
  download/
  privacy/
workers/
  image/
  archive/
  pdf/
  media/
docs/
```

Actual directories should be introduced when their first functional implementation is ready, not as empty placeholders.

## Tool registry

Each tool should declare:
- stable id and route;
- title and concise description;
- accepted input kinds;
- output kinds;
- processing location (browser, optional server, or external official API);
- supported formats;
- realistic size/resource limits;
- whether it requires a model download;
- implementation status and tests.

The registry is metadata, not a substitute for real tool implementations.

## Processing contract

A tool implementation should receive explicit input files and validated options, report progress from actual work, support cancellation when its underlying library allows it, and return a new output Blob/File plus truthful metadata.

Do not mutate source files. Do not transmit file bytes from local tools. Release object URLs and terminate workers when a task finishes or is cancelled.

## Client/server boundary

- UI and local processing live in client components and workers.
- Next.js server routes are not a general-purpose proxy.
- No server route should receive an uploaded file unless a future, explicit feature requires it and the UI discloses that transfer before the action.
- Future URL retrieval must have a separate threat model and strict SSRF protections. Never implement a URL fetch endpoint that can request arbitrary hosts without validating resolved IPs, redirects, DNS rebinding, content length, timeouts, and rate controls.

## 3D and performance

- Keep the 3D scene in a separate dynamically imported component.
- Do not load Three.js on every page.
- Check `prefers-reduced-motion`, WebGL availability, and device capability.
- Provide a static CSS fallback.
- Classic theme must remain motion-free.

## Privacy model

No application database, user account, analytics, or server-side file retention is required by the current product. Browser local storage should contain preferences only unless a clearly explained feature is added. File processing should remain in memory or a worker; IndexedDB is optional and must be user-visible and clearable.

## Future deployment

The frontend may be deployed as a static-capable Next.js application where platform limits allow. Tools that need native binaries or long-running CPU work may require self-hosted Docker infrastructure. Never claim that a free hosting tier supports unlimited throughput, bandwidth, storage, or processing time.
