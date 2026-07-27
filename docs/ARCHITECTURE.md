# Architecture and evidence model

## Product boundary

NEVERLOSE deliberately separates three things:

1. **Source evidence** — an explicit audience request or creator promise.
2. **Persistent relationship memory** — local evidence store + persistent Minds context.
3. **Action policy** — only reconnect when future content supplies a defensible WHY NOW.

## Flow

```mermaid
flowchart LR
  Y[YouTube adapter] --> I[Open-loop ingestion]
  D[Discord adapter] --> I
  I --> L[(Local evidence store)]
  I --> M[Minds persistent conversation]
  C[Future creator content] --> R[Deterministic candidate retrieval]
  L --> R
  R --> W[WHY NOW evidence]
  M --> J[Persistent Mind judgment]
  W --> H[Human approval]
  J --> H
  H --> P[Reconnect preview / delivery adapter]
  P --> A[(Audit trail)]
```

## Why local evidence exists next to Minds

Judges should be able to inspect exactly what caused a recommendation. The local store is not a substitute for Minds memory; it is a deterministic evidence ledger for product trust, replay and tests. The Mind is the persistent agent layer that retains creator context across sessions and can reason when future events arrive.

## Failure posture

- Missing Minds key → product remains usable in evidence mode and clearly says Minds is not live.
- Minds timeout → local evidence is preserved; no fake reply is generated.
- No confident match → silence.
- Fixture adapter → UI/API label remains fixture.
- Reconnect in fixture mode → preview only, explicitly no delivery claim.
