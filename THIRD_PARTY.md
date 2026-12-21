# Third-party software and licences

This file tracks direct dependencies and material processing engines. Verify the exact installed version, licence text, notices, and any transitive obligations before each release. Do not add a package solely because it appears in a reference prompt.

## Initial application dependencies

| Package | Purpose | Licence to verify | Status |
| --- | --- | --- | --- |
| next | App Router framework | MIT | Planned in initial scaffold |
| react / react-dom | UI runtime | MIT | Planned in initial scaffold |
| tailwindcss | Utility styling | MIT | In use |
| @tailwindcss/postcss | Tailwind PostCSS integration | MIT | Planned in initial scaffold |
| typescript | Static type checking | Apache-2.0 | Planned in initial scaffold |
| eslint / eslint-config-next | Linting | MIT | Planned in initial scaffold |

| jszip | Browser-local ZIP creation and archive reading | MIT | Added for ZIP & Archive Manager; verify transitive notices at release |\n\n## Evaluated for future tools

| Library | Intended use | Notes |
| --- | --- | --- |
| pdf-lib | PDF creation and transformations | Verify current package licence and feature limits before adoption. |
| PDF.js / pdfjs-dist | PDF rendering and text access | Mozilla project; review current licence and worker deployment details. |
| fflate | ZIP creation and extraction | Project states MIT licence; validate current notice and archive safety limitations. |
| ffmpeg.wasm | Browser media operations | Check LGPL/GPL build configuration and codec/build implications; do not assume every codec is included. |
| Tesseract.js | Browser OCR | Check package and language-data licences and download sizes. |
| onnxruntime-web | Browser inference | Check package and model licences separately; WebGPU availability varies. |
| React Three Fiber / Three.js | Optional 3D scene | Keep dynamically imported; pair the R3F major version with the installed React major version. |

## Required release checklist

- Record exact resolved versions from the lockfile.
- Verify direct and transitive package licences.
- Include required copyright and attribution notices.
- Verify model weights, OCR language data, and codec licences separately from wrapper packages.
- Document whether optional components require downloading additional binaries or model assets.
- Remove dependencies that are unused or whose licence/maintenance status is unsuitable.
