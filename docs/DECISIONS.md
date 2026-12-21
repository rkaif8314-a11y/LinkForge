# LinkForge decision log

This log resolves conflicts in the supplied reference briefs and protects the project from repeated changes of direction.

## D001 — Product name

**Decision:** Use LinkForge as the working product and repository name.

**Context:** The supplied FileNest prompt recommends FileNest; the name-suggestions PDF recommends OmniGrab; the owner separately established LinkForge and created the public LinkForge repository.

**Consequence:** Do not rename the app, repo, package or documentation to FileNest or OmniGrab. Name/domain/trademark availability has not been checked.

## D002 — Product promise

**Decision:** Free, open-source, no login, no account, no pricing, no credits, no ads, no tracking, no mandatory AI provider.

**Consequence:** Do not introduce paywalls, artificial product tiers, analytics, auth or required paid APIs.

## D003 — Processing model

**Decision:** Browser-first and local-first.

**Context:** Both briefs recommend browser processing for image, ZIP and PDF tools to reduce hosting costs and preserve privacy.

**Consequence:** Local tools must not send file bytes to a server. A future remote feature must disclose the transfer before action. Keep original files untouched.

## D004 — URL support boundary

**Decision:** Direct public file URLs and permitted public sources first; no unrestricted social-platform ripping.

**Context:** The briefs conflict: one suggests yt-dlp/gallery-dl integrations for many social platforms, while the other explicitly excludes services whose terms prohibit downloading and forbids DRM, login and private-content bypass.

**Consequence:** Follow the stricter interpretation. Never bypass DRM, login, paywalls, private access controls or platform restrictions. Source adapters require a documented legal/terms and technical review. Do not promise universal compatibility.

## D005 — URL fetch infrastructure

**Decision:** Do not create a general-purpose server proxy as part of the initial shell.

**Consequence:** First attempt browser-safe access. Any future proxy requires a separate SSRF threat model, DNS and redirect revalidation, private/reserved IP blocking, byte and time limits, rate controls, and an explicit user disclosure that the resource passes through a server.

## D006 — Frontend framework

**Decision:** Use Next.js App Router, React and TypeScript, as specified in the FileNest build prompt.

**Context:** Another prompt suggests Vite or Next.js. The owner-provided FileNest architecture names Next.js, and this repository is being bootstrapped directly as a web app.

**Consequence:** Keep client-only processing and Web Workers isolated from server components. If deployment constraints make a static-only architecture preferable later, document the trade-off before changing frameworks.

## D007 — Visual styles

**Decision:** Provide 3D Modern and Classic styles, plus light/dark color modes.

**Consequence:** Classic stays flat and motion-free. 3D must be lazy-loaded and disabled for reduced-motion, weak-device, or missing-WebGL cases. Performance and readability take priority over visual effects.

## D008 — AI

**Decision:** AI is optional and local-first.

**Consequence:** Essential utilities must remain fully functional when no model is available. Show model sizes before download; disclose any remote provider use and request explicit consent.

## D009 — Initial delivery order

**Decision:** Build the application shell and file intake first, then ZIP/image tools, PDF Studio, URL downloader, audio/video, AI and extras, finally hardening and deployment.

**Context:** This follows the FileNest prompt's explicit build order and avoids promising a large multi-platform downloader before the privacy, security, UI and local-processing foundation exists.

## D010 — Definition of done

**Decision:** No capability is complete because it has a card, route, mockup or progress animation.

**Consequence:** Require real-file success tests, malformed/oversized/cancelled failure tests, original-file preservation, network/privacy verification, documentation of limitations, and a passing production build.
