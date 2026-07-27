# NEVERLOSE

> **Algorithms forget your audience. Your Mind doesn't.**

**Track:** Audience Growth & Engagement — Creative Minds Jam #1

NEVERLOSE is a persistent creator-audience memory layer. It turns explicit audience questions, requests, and creator promises into **Audience Debt**: open relationship loops that should not vanish just because a platform feed moved on.

## The 20-second story

87 days ago, Marie asked a creator to explain how they price freelance work.

The creator said they would cover it later.

Today, the creator publishes **How I price every freelance project**.

The platform forgot the relationship.

**NEVERLOSE didn't.**

It remembers the open loop, detects that the new content satisfies Marie's old request, explains **WHY NOW**, and surfaces a human-approved reconnect preview.

## Problem

Creators receive thousands of questions, requests, and promises across YouTube comments, Discord threads, newsletters, and other community surfaces. Platforms remember engagement events: views, likes, clicks, comments.

They do not remember unresolved audience relationships.

That means a high-intent viewer can ask for exactly the content they need, the creator can promise to make it, and months later the answer can finally exist while the person who asked never sees it.

## Core Insight

Every unanswered explicit request is **Audience Debt**.

Audience Debt is not a generic lead, segment, or notification target. It is an unfinished relationship:

```text
old request -> persistent memory -> future content -> WHY NOW -> candidate reconnect
```

The default action is silence. NEVERLOSE only recommends a reconnect when a specific future content event can explain why a specific old request is now resolved.

## Solution

NEVERLOSE is a persistent Minds agent plus a judge-facing product UI:

- records explicit audience requests and creator promises as open loops;
- persists the creator's relationship context through a stable Minds conversation alias;
- matches future creator content against unresolved Audience Debt;
- explains **WHY NOW** for each candidate reconnect;
- shows a reconnect preview only, unless a real delivery adapter is later added;
- exports local and live proof artifacts for judging.

## Why Minds Is Essential

The core value appears later. A stateless prompt can classify today's comments, but it cannot prove that an old relationship remains available in a later session without re-supplying the original context.

NEVERLOSE uses the official Builder API client, `@animocabrands/minds-client-lib`, because Minds provides:

- **persistent identity:** the memory belongs to the creator's Mind, not one prompt;
- **memory across sessions:** Session B can recover context from Session A;
- **continuity:** future content can be evaluated against earlier audience obligations;
- **autonomous follow-up capability:** a later event can trigger reasoning without the creator rebuilding the past by hand.

Remove persistence and NEVERLOSE collapses into a one-shot classifier.

## Live Proof

The central technical proof is machine-readable:

```bash
npm run proof:minds
cat artifacts/minds_persistence_proof.json
```

Verified live proof facts:

- Session A stores Marie's pricing request in the NEVERLOSE Mind.
- Session B is a later session and does **not** restate Marie, pricing, or the original request.
- The Mind recalls **Marie**.
- The Mind recalls **pricing**.
- `artifacts/minds_persistence_proof.json` reports `"pass": true`.

The proof uses the live NEVERLOSE Mind:

```text
mindId: 21624f3e-f36b-1410-8465-00039ce7df11
assertions.recoveredMarie: true
assertions.recoveredPricing: true
sessionBOriginalRequestRepeated: false
```

No API key or secret is committed or printed in this repository.

## What Is Implemented

- Audience Debt board with lifecycle: `open -> matched -> closed`.
- Fixture YouTube and Discord source adapters, clearly labeled as demo data.
- Disk-backed local evidence store and audit trail.
- Deterministic matching with synonym normalization and inspectable scores.
- **WHY NOW** explanations for recommended candidate reconnects.
- Reconnect preview only in fixture mode; no external platform send is claimed.
- Official Minds Builder API integration with stable conversation aliases.
- Live two-session Minds persistence proof.
- Local E2E proof artifact.
- Docker and GitHub Actions CI.

## Run Locally

Requires Node 22+.

```bash
npm install --no-audit --no-fund
npm run check
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Local Product Proof

```bash
npm run demo:e2e
cat artifacts/local_e2e.json
```

This launches the local app, resets the deterministic story, publishes future pricing content, verifies that Marie's old pricing request is matched with `whyNow`, closes the loop in preview-only mode, and writes PASS/FAIL evidence.

## Minds Proof Setup

Create a Builder API key and store it in a gitignored `.env` file or process environment:

```bash
MINDS_BUILDER_API_KEY=...
MINDS_CONVERSATION_ALIAS=neverlose-main
# optional when the account has multiple Minds
MINDS_MIND_ID=21624f3e-f36b-1410-8465-00039ce7df11
```

Then run:

```bash
npm run proof:minds
```

The script logs every remote step: list/find Mind, ensure conversation, fetch history, send Session A, wait for reply, send Session B, wait for reply, fetch final history, evaluate proof, and write the artifact.

## Truth Table

| Capability | Public demo | With Builder API key |
|---|---:|---:|
| Audience Debt UI | Real local product | Real local product |
| Disk persistence | Real | Real |
| YouTube / Discord source data | Fixture adapters | Fixture adapters unless replaced |
| Matching + WHY NOW | Real deterministic logic | Same, plus live Minds context |
| Reconnect | Preview only | Preview only unless a real delivery adapter is added |
| Minds messages | Not claimed | Real Builder API calls |
| Minds continuity proof | Not available | `npm run proof:minds` |

## Why This Is Not...

### A CRM

A CRM remembers who a person is. NEVERLOSE remembers what relationship remains unfinished and what future event can close it.

### ChatGPT Over Comments

ChatGPT can classify a batch of comments if you paste them in. NEVERLOSE proves that the old request remains recoverable in a later session without restating it.

### Notifications

Notifications start from new content and fan out. NEVERLOSE starts from unresolved audience memory and stays silent unless the new content resolves a specific old request.

### A Spam Engine

The demo is preview-only. The product policy is silence by default: no explicit open loop, no meaningful match, no WHY NOW, no candidate reconnect.

### A Fake Platform Integration

The bundled YouTube and Discord adapters are fixtures. They are useful for proving the product loop, not for claiming live platform access.

## Privacy Design

NEVERLOSE stores explicit requests and promises, not inferred psychological traits. A production version should add deletion, retention windows, opt-out, encrypted storage, identity reconciliation, and least-privilege platform scopes before connecting real community data.

## Repository Map

```text
src/server.ts             HTTP API and demo flow
src/store.ts              disk-backed relationship memory and audit log
src/matcher.ts            deterministic matching and WHY NOW
src/minds.ts              official Minds Builder API integration
src/adapters.ts           fixture adapter boundary
public/                   judge-facing product UI
scripts/demo-e2e.mjs      local product proof
scripts/proof-minds.mjs   live two-session Minds proof
docs/                     submission copy, judging matrix, FAQ, video script
artifacts/                generated evidence, screenshots, and video
```

## Closing Line

Platforms remember engagement.

**NEVERLOSE remembers relationships.**
