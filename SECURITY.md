# Security Policy

## Supported versions

Security fixes are applied to the current default branch. Published releases, when introduced, will list their support status.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue. Use GitHub's private vulnerability reporting for this repository where available. Include affected commit/version, reproduction steps, impact, and any safe proof-of-concept. Do not include real private files, credentials, or personal data.

## Security requirements

- Treat every URL, redirect, DNS result, filename, MIME type, archive entry, file signature, and file body as untrusted.
- Browser-side tools must not transmit source file bytes to the application server or third parties.
- Do not add a generic URL proxy.
- Any future URL fetch service must reject localhost, loopback, private, link-local, multicast, reserved, and metadata-service destinations; validate DNS results and every redirect; defend against DNS rebinding; enforce connection/read timeouts, response byte caps, content checks, concurrency limits, and abuse controls.
- Do not log full URLs or query strings that may contain tokens.
- Archive extraction must defend against path traversal, symlink escapes, excessive file counts, and decompression bombs.
- Never execute uploaded or extracted files.
- Keep dependencies current and audit licence/security advisories before release.
- Do not commit secrets or user data.

## Privacy

No analytics, ad trackers, user accounts, or application database are part of the current product requirements. If a future feature requires remote processing, the UI must clearly disclose the destination, data transferred, purpose, and retention behavior before the user starts it.
