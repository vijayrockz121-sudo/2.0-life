# Second Life 2.0

A local-first, installable PWA for daily task capture, situation-aware reply drafting, structured decisions and faceless YouTube planning.

## Current build
- Manual, user-initiated voice dictation (browser support varies).
- Rule-based response coach and decision frameworks; no external AI provider is connected.
- Tasks and drafts stored in browser localStorage by default.
- Export and delete controls.
- Basic offline shell cache.
- No analytics, advertising SDK, background microphone or automatic sending.

## Deploy
Enable GitHub Pages for this repository using **Settings → Pages → Deploy from a branch → main → /(root)**. Or connect the repository to Cloudflare Pages with build command empty and output directory `/`. The app is a static site and needs HTTPS for PWA installation and microphone permissions.

## Privacy limitations
The site itself does not upload user-entered content to an application backend. Browser localStorage is not encrypted secure storage. The repository is public, so source code is public. Speech recognition may send audio to the browser/device provider depending on implementation. Hosting providers and browser vendors may process ordinary request metadata. Do not enter highly sensitive information. This is not a guarantee of 100% privacy.

## Roadmap
An optional private AI connection, authenticated encrypted sync, integrations, scheduled workflows and YouTube analytics are not implemented. Add them only with explicit consent, secure secret handling and clear per-action approval. Never put API keys in client-side code.
