# DoraHacks Submission Copy

## Title

NEVERLOSE

## Tagline

Algorithms forget your audience. Your Mind doesn't.

## One-Line Pitch

NEVERLOSE is a persistent Minds-powered memory layer that remembers what your audience asked for and surfaces the right reconnect opportunity when future content finally answers them.

## Track

Audience Growth & Engagement

## Problem

Creators receive thousands of questions, requests, and promises across comments, community threads, and newsletters. Platforms remember engagement events, but they do not remember unresolved audience relationships.

If Marie asks for a pricing video and the creator promises to make it later, that relationship can disappear into the feed. When the pricing video finally exists 87 days later, the person who asked may never see it.

## Solution

NEVERLOSE turns explicit audience requests into Audience Debt: open loops that persist until future content can meaningfully resolve them.

When new creator content is published, NEVERLOSE checks unresolved audience memory, finds relevant old requests, explains WHY NOW, and surfaces a human-approved reconnect preview.

## Why Now

Creation is getting cheaper, feeds are getting noisier, and creators need durable relationships more than another dashboard of impressions. Remembering who was waiting for what becomes more valuable as content volume rises.

## Why Minds

The product value appears later. A stateless prompt can classify today's comments, but it cannot prove continuity across sessions.

NEVERLOSE uses the official Minds Builder API client and a stable conversation alias. Session A stores Marie's pricing request. Session B does not restate Marie, pricing, or the request. The live NEVERLOSE Mind recalls both Marie and pricing, and the proof artifact passes.

## How It Works

1. Fixture YouTube and Discord adapters provide deterministic demo audience requests.
2. The app stores explicit requests and creator promises as Audience Debt.
3. Future creator content is matched against open loops.
4. Each candidate must include a WHY NOW explanation.
5. The reconnect is preview-only in this build.
6. The audit trail and proof artifacts separate fixture data, system decisions, and live Minds evidence.

## Technical Architecture

- Node 22 + Express API.
- Disk-backed local memory and audit log.
- Deterministic matching with synonym normalization.
- Official `@animocabrands/minds-client-lib` integration.
- Stable Minds conversation alias for persistence.
- Local E2E proof script.
- Live two-session Minds persistence proof script.
- Browser UI for the 90-second demo.

## Proof Of Persistence

Artifact: `artifacts/minds_persistence_proof.json`

Verified facts:

- `pass: true`
- `mindId: 21624f3e-f36b-1410-8465-00039ce7df11`
- `assertions.recoveredMarie: true`
- `assertions.recoveredPricing: true`
- `sessionBOriginalRequestRepeated: false`

This is the central technical proof: the old request is recovered in a later session without being repeated.

## Current Limitations

- YouTube and Discord are fixture/demo adapters, not live platform connectors.
- Reconnect is preview-only; no external message is sent.
- No engagement, delivery, adoption, or reactivation metrics are claimed.
- Production privacy work would need deletion, retention, opt-out, encryption, and least-privilege scopes.

## Future Roadmap

- Real YouTube, Discord, newsletter, and Patreon adapters.
- Consent, deletion, and retention controls.
- Team approval workflows for creators and community managers.
- Outcome measurement after real delivery adapters exist.
- Privacy-preserving identity reconciliation across platforms.

## Repository Instructions

```bash
npm install --no-audit --no-fund
npm run check
npm run demo:e2e
npm run proof:minds
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Closing Line

Platforms remember engagement.

NEVERLOSE remembers relationships.
