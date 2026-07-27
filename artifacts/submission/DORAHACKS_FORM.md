# DoraHacks BUIDL Form - Paste-Ready

Hackathon: Creative Minds Jam #1: Hong Kong

Track: Audience Growth & Engagement

## BUIDL Project Name

NEVERLOSE

## BUIDL Logo

Upload:

`artifacts/submission/neverlose_buidl_logo.png`

This file is 480 x 480 px and under 2 MB.

## One-Line Tagline

Algorithms forget your audience. Your Mind doesn't.

## Vision

NEVERLOSE solves a creator-economy retention problem: creators receive valuable questions, requests, and promises across comments and community channels, but platforms remember engagement events rather than unresolved audience relationships.

87 days ago, Marie asked a creator to explain how they price freelance work. The creator promised to cover it later. Today, the pricing content finally exists. The platform forgot the relationship. NEVERLOSE did not.

NEVERLOSE turns explicit audience requests into Audience Debt: open loops that persist until future content can meaningfully resolve them. When new creator content is published, NEVERLOSE checks unresolved audience memory, finds relevant old requests, explains WHY NOW, and surfaces a human-approved reconnect preview.

The Mind is integral to the product. The live persistence proof uses the official Minds Builder API: Session A stores Marie's pricing request, Session B does not repeat Marie, pricing, or the old request, and the NEVERLOSE Mind recovers both Marie and pricing. The artifact reports `pass: true`.

Current demo truth labels are explicit: YouTube and Discord are fixture/demo adapters, reconnect is preview-only, and no external platform send or engagement metric is claimed.

## Category

AI Agent: Yes

## GitHub / GitLab / Bitbucket Link

Paste the public repository URL here after pushing:

`TODO: https://github.com/<owner>/<repo>`

## Project Website

Optional. If no hosted site is deployed, leave blank or use the GitHub repository.

`TODO: optional hosted URL`

## Demo Video

Upload this MP4 to YouTube and paste the YouTube URL:

`artifacts/video/neverlose_final_demo.mp4`

Suggested YouTube metadata:

`artifacts/video/YOUTUBE_METADATA.md`

`TODO: https://www.youtube.com/watch?v=<video-id>`

## Social Links

At least one required by DoraHacks. Use Mathieu's real public profile or project account.

`TODO: https://x.com/<handle>`

Optional additional links:

`TODO: https://www.linkedin.com/in/<profile>`

`TODO: https://github.com/<owner>`

## Submission Description

NEVERLOSE is a persistent Minds-powered memory layer for creators. It remembers explicit audience questions, requests, and creator promises as Audience Debt. When future content finally answers an old request, NEVERLOSE finds the relevant audience relationship, explains WHY NOW, and surfaces a candidate reconnect preview.

The demo centers on Marie. She asked for freelance pricing content 87 days ago. When the creator later publishes "How I price every freelance project," NEVERLOSE identifies that the new content resolves Marie's old request.

The live Minds proof is the core technical evidence. Session A stores Marie's pricing request in the NEVERLOSE Mind. Session B is a later session and does not restate Marie, pricing, or the original request. The Mind recalls both Marie and pricing, and `artifacts/minds_persistence_proof.json` reports `pass: true`.

The current build includes a full local product loop, disk-backed evidence, deterministic matching, an audit trail, a live Builder API persistence proof, and a 95-second demo video. YouTube and Discord are fixture adapters in the public demo, and reconnect is preview-only; no fake sends, fake metrics, or live platform integrations are claimed.

## Technical Proof Checklist

- `npm install --no-audit --no-fund` passes.
- `npm run check` passes.
- Six tests pass.
- `npm run demo:e2e` passes.
- `artifacts/local_e2e.json` has `pass: true`.
- `npm run proof:minds` passes.
- `artifacts/minds_persistence_proof.json` has `pass: true`.
- `recoveredMarie: true`.
- `recoveredPricing: true`.
- `sessionBOriginalRequestRepeated: false`.
- Final demo video exists at `artifacts/video/neverlose_final_demo.mp4`.
- Video validation exists at `artifacts/video/video_validation.json`.

## Limitations To State If Asked

- YouTube and Discord adapters are fixtures, not live platform connectors.
- Reconnect is preview-only in this build.
- No delivery, engagement, adoption, or reactivation metrics are claimed.
- Production privacy work would need deletion, retention, opt-out, encryption, and least-privilege platform scopes.
