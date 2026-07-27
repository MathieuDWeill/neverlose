# Judging Matrix

## Minds Integration Depth

**Claim:** Minds persistence is required for the product loop, not added as decoration.

**Evidence in repo:** `scripts/proof-minds.mjs`, `src/minds.ts`, `artifacts/minds_persistence_proof.json`.

**Demo moment:** Show Session A storing Marie's pricing request, then Session B recovering Marie and pricing without restating either fact.

**Likely objection:** "This could just be a prompt with pasted context."

**Answer:** Session B intentionally omits the original request. The artifact passes only when the live Mind recalls both Marie and pricing from the stable conversation alias.

## Creator-Economy Problem Fit

**Claim:** The product targets a real creator retention problem: forgotten high-intent audience requests.

**Evidence in repo:** `data/demo.json`, Audience Debt board, reconnect preview, `docs/JUDGE_FAQ.md`.

**Demo moment:** Marie asks for pricing help; 87 days later the pricing content exists; NEVERLOSE finds the open loop.

**Likely objection:** "This is just comment management."

**Answer:** Comment management stores messages. NEVERLOSE stores unresolved relationships and looks for the future content event that can close them.

## Innovation & Creativity

**Claim:** Audience Debt is a useful new primitive for creator tools.

**Evidence in repo:** README explanation, UI labels, matcher WHY NOW output, local E2E artifact.

**Demo moment:** The product does not show generic analytics; it shows old requests as open obligations that can later be matched and closed.

**Likely objection:** "This is just notifications."

**Answer:** A notification is `new post -> audience`. NEVERLOSE is `old request -> persistent memory -> future content -> explainable candidate reconnect`.

## Execution & Completeness

**Claim:** The submission is an end-to-end working product loop with evidence.

**Evidence in repo:** `npm run check`, six tests, `npm run demo:e2e`, `npm run proof:minds`, screenshots, video package.

**Demo moment:** Reset, publish pricing content, see matches, preview reconnect, open evidence/proof.

**Likely objection:** "Could the demo be hard-coded?"

**Answer:** The UI uses deterministic fixture data for the local story, but the live Minds proof is not a fixture. It calls the Builder API and verifies inter-session recovery.

## Viability & Scalability

**Claim:** The wedge is a creator relationship-memory layer that can sit above individual platforms.

**Evidence in repo:** adapter boundary in `src/adapters.ts`, fixture source labels, privacy notes, truth table.

**Demo moment:** Audience Debt comes from YouTube and Discord fixture adapters but resolves around the creator relationship, not a single platform feed.

**Likely objection:** "YouTube could build this."

**Answer:** A platform can remember its own graph. NEVERLOSE's boundary is portable relationship memory across creator surfaces. The current demo proves the boundary with fixture adapters, not live platform access.
