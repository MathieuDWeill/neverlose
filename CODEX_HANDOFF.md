# CODEX FINAL HANDOFF

The implementation is intentionally near submission-ready. Do **not** redesign the concept or replace it with generic analytics/chat. Your job is to validate the environment, activate real Minds evidence, fix any platform-specific issues you actually observe, and ship.

## Core thesis — immutable
**Algorithms forget. Your Mind doesn't.**

**Audience Debt** = an explicit audience question/request/creator promise that remains open until future content meaningfully resolves it.

Product loop:
`old request → persistent Mind/context → time passes → new content → WHY NOW → human-approved reconnect`

## Do this in order

### 1. Validate clean install
```bash
node -v
npm install --no-audit --no-fund
npm run check
npm run demo:e2e
cat artifacts/local_e2e.json
```
Do not continue until all are green. Fix only real errors.

### 2. Activate and prove Minds
Use the official current Minds CLI/client docs as source of truth. With `MINDS_BUILDER_API_KEY` available:
```bash
npx @animocabrands/minds-cli@latest doctor --pretty
npx @animocabrands/minds-cli@latest list --pretty
npm run proof:minds
cat artifacts/minds_persistence_proof.json
```
The proof must be real. Session B must recover the old Marie/pricing relationship without the script repeating the original request.

If current package/API signatures differ from the repo, update `src/minds.ts` and `scripts/proof-minds.mjs` to the latest official contract. Never fake a response.

### 3. Run the product and inspect visually
```bash
npm start
```
Check desktop at 1440×900 and mobile. Preserve the current editorial dark/lime identity unless there is an actual rendering bug. The demo story must remain obvious without narration.

### 4. Produce judge evidence
Generate/keep:
- `artifacts/local_e2e.json`
- `artifacts/minds_persistence_proof.json`
- 3–5 screenshots: hero, Audience Debt, WHY NOW matches, reconnect preview, proof/audit
- optional short GIF of the loop closing

Do not commit secrets. Redact Mind IDs only if needed; keep enough evidence to prove live Builder API usage.

### 5. Only then add real connectors if credentials are readily available
The bundled YouTube/Discord adapters are honest fixtures. A real connector is a bonus, not worth destabilizing the submission. If you add one, label its actual evidence mode and preserve the fixture fallback.

### 6. Final red-team
Read `docs/JUDGE_FAQ.md`. The README must remain able to answer:
- Why Minds rather than ChatGPT?
- Why isn't the database itself the whole product?
- Why isn't this CRM/notifications?
- Why won't it spam?
- Why is cross-platform important?
- What exactly is live in the demo?

### 7. Ship
Use `docs/SUBMISSION.md` and `docs/VIDEO_SCRIPT.md` nearly verbatim. Keep the video under 2 minutes.

## Do not do
- No fake social API calls, fake sends, fake users, fake engagement lifts or invented metrics.
- No “291 users reactivated” unless measured by a real integration.
- No blockchain/token feature just because Animoca is involved.
- No multi-agent architecture unless it demonstrably improves the current 90-second story.
- No giant framework migration.
- No spending hours on speculative infrastructure before real Minds persistence proof passes.

## Definition of DONE
The repo is submission-grade when clean install/check/E2E pass, the live Minds persistence artifact passes, the browser demo tells the entire story in under 90 seconds, and every claim is traceable to evidence.
