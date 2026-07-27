# Final submission checklist

## Must pass
- [ ] Node 22+
- [ ] `npm install --no-audit --no-fund`
- [ ] `npm run check`
- [ ] `npm run demo:e2e`
- [ ] `artifacts/local_e2e.json` says `pass: true`
- [ ] App visibly labels fixture vs live data
- [ ] No external delivery is claimed in fixture mode

## Minds proof
- [ ] `MINDS_BUILDER_API_KEY` configured
- [ ] `npx @animocabrands/minds-cli@latest doctor --pretty` succeeds
- [ ] `npm run proof:minds`
- [ ] `artifacts/minds_persistence_proof.json` says `pass: true`
- [ ] Manually verify Session B genuinely references Session A context
- [ ] Capture a screenshot/video of the proof

## Demo polish
- [ ] Use 1280×720 or 1440×900 browser window
- [ ] Reset story before recording
- [ ] Publish pricing content only once
- [ ] Show WHY NOW card
- [ ] Show reconnect preview truth label
- [ ] Show evidence trail
- [ ] Keep video 1:30–2:00

## Submission
- [ ] Public GitHub repository
- [ ] README hero screenshot/GIF
- [ ] DoraHacks copy from `docs/SUBMISSION.md`
- [ ] Demo video link
- [ ] Explicitly state track: Audience Growth & Engagement
- [ ] Explicitly state what is live vs fixture
