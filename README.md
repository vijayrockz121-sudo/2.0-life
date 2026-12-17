# Second Life 2.0

A local-first, installable PWA for daily task capture, situation-aware reply drafting, structured decisions and faceless YouTube planning, with an optional cloud-AI path requiring per-request approval.

## Current build
- Manual, user-initiated voice dictation (browser support varies).
- Local rule-based response coach and decision frameworks.
- Optional Cloudflare Worker gateway to OpenAI Responses API. The cloud button displays a confirmation before sending the current response-coach prompt.
- OpenAI API key stays in a Cloudflare Worker secret; it is never placed in browser code or this repository.
- Worker access token is held in browser session storage and checked by the Worker.
- Tasks and focus stored in browser localStorage by default; export and delete controls.
- Basic offline shell cache.
- No analytics, advertising SDK, background microphone or automatic message sending.

## Deploy the PWA
Enable GitHub Pages for this repository using **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow at `.github/workflows/pages.yml` deploys the static app. Confirm the run succeeds in **Actions** before sharing the Pages URL.

## Deploy the cloud gateway (optional)
1. Install Wrangler and authenticate to the Cloudflare account that will own the Worker.
2. From the `worker/` directory, run `npx wrangler deploy`.
3. Set Worker secrets (never commit these):
   - `npx wrangler secret put OPENAI_API_KEY` — paste your OpenAI API key into the terminal prompt.
   - `npx wrangler secret put ACCESS_TOKEN` — set a long, random access token (at least 32 random bytes).
4. Set Worker variables in Cloudflare Worker settings:
   - `APP_ORIGIN` = the exact HTTPS origin of your deployed PWA, e.g. `https://YOUR-PROJECT.pages.dev` (no path or trailing slash).
   - `OPENAI_MODEL` = an API model enabled for your OpenAI project. Default in code is `gpt-6.3-astra`.
5. In the app, open **Privacy & settings → Hybrid AI connection**. Enter the Worker URL and the same access token. Save for this browser session and test the connection.

The Worker uses the OpenAI Responses API with `store: false`. This does not mean zero retention or a guarantee of confidentiality: provider abuse-monitoring, account data controls, legal obligations and infrastructure logs may still apply. Review OpenAI API data controls and Cloudflare terms before sending sensitive material. API usage may incur charges. Rotate the access token if it is exposed.

## Privacy limitations
Local-only features remain in the browser and are not sent to the AI gateway. Cloud requests are sent only after the user presses the cloud action and confirms. The cloud prompt includes the text entered in the response coach. Browser session storage is not a secure vault; browser/device compromise can expose it. Speech recognition may send audio to the browser/device provider depending on implementation. Hosting providers and browser vendors process ordinary request metadata. The repository is public, so source code is public. Do not enter highly sensitive information. This is not a guarantee of 100% privacy.

## Safety and autonomy
The cloud assistant drafts and advises; it does not send messages, make purchases, move money, publish videos, or execute external actions. Any future integrations must use scoped credentials, explicit approval per consequential action, audit logs and verifiable completion status.

## API reference
OpenAI Responses API: https://developers.openai.com/api/docs/guides/text
