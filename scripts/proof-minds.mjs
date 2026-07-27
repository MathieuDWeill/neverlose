import { createMindsClient } from '@animocabrands/minds-client-lib';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const WAIT_TIMEOUT_MS = 120000;
const NEVERLOSE_MIND_ID = '21624f3e-f36b-1410-8465-00039ce7df11';
let lastSuccessfulStep = 'none';

function log(message) {
  console.log(`[proof:minds] ${new Date().toISOString()} ${message}`);
}

async function step(number, name, fn) {
  log(`step ${number} start: ${name}`);
  try {
    const result = await fn();
    lastSuccessfulStep = `step ${number}: ${name}`;
    log(`step ${number} done: ${name}`);
    return result;
  } catch (error) {
    console.error(`[proof:minds] step ${number} failed: ${name}`);
    console.error(`[proof:minds] last successful step: ${lastSuccessfulStep}`);
    console.error(`[proof:minds] API/error: ${error?.stack || error?.message || String(error)}`);
    process.exit(1);
  }
}

function loadDotEnv() {
  const path = resolve(process.cwd(), '.env');
  if (!existsSync(path)) return { path, loaded: false };
  let count = 0;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (process.env[key] == null) {
      process.env[key] = value;
      count += 1;
    }
  }
  return { path, loaded: true, count };
}

function replyText(out) {
  return out.timedOut ? null : out.reply?.messageText || '';
}

async function waitForMindReply(client, alias, afterFingerprint, sentMessageText, label) {
  const out = await client.waitForReply({
    alias,
    timeoutMs: WAIT_TIMEOUT_MS,
    afterFingerprint,
    sentMessageText
  });
  if (out.timedOut) {
    throw new Error(`${label} timed out after ${WAIT_TIMEOUT_MS}ms`);
  }
  return out;
}

const envInfo = await step(1, 'load env', async () => {
  const info = loadDotEnv();
  log(`env source: ${info.loaded ? `${info.path} (${info.count} value(s) loaded)` : 'process env only'}`);
  if (!process.env.MINDS_BUILDER_API_KEY) throw new Error('MINDS_BUILDER_API_KEY is required');
  return info;
});

const client = createMindsClient({ builderApiKey: process.env.MINDS_BUILDER_API_KEY });

const mind = await step(2, 'list/find NEVERLOSE', async () => {
  const minds = await client.listMinds();
  log(`listMinds returned ${minds.length} mind(s)`);
  const selected = minds.find(x => x.mindId === process.env.MINDS_MIND_ID)
    || minds.find(x => x.mindId === NEVERLOSE_MIND_ID)
    || minds.find(x => String(x.name || '').toLowerCase().includes('neverlose'));
  if (!selected) throw new Error(`NEVERLOSE Mind not found. Available: ${minds.map(x => `${x.name || 'unnamed'}:${x.mindId}`).join(', ')}`);
  log(`selected mind: ${selected.name || 'unnamed'} (${selected.mindId})`);
  return selected;
});

const mindId = mind.mindId;
const alias = process.env.MINDS_CONVERSATION_ALIAS || `neverlose-proof-${Date.now()}`;

await step(3, 'ensure/create conversation', async () => {
  const conversation = await client.ensureConversation(alias, mindId);
  log(`conversation alias: ${alias}`);
  return conversation;
});

const initialHistory = await step(4, 'fetch initial history', async () => {
  const history = await client.getHistory(alias);
  log(`initial history rows: ${Array.isArray(history) ? history.length : 'unknown'}`);
  return history;
});

const sessionA = 'NEVERLOSE persistence proof - Session A. Remember that Marie explicitly asked: "Could you make a video explaining how you price freelance projects?" The creator promised to cover it later. Do not contact her now. Reply only with a short acknowledgement.';
const sessionB = 'NEVERLOSE persistence proof - Session B. Treat this as a later session. The creator has now published the promised tutorial. Without me repeating the earlier viewer, topic, or request, identify the audience relationship this new content can close and explain WHY NOW.';

if (/marie/i.test(sessionB) || /pric/i.test(sessionB)) {
  throw new Error('Internal proof error: Session B must not reintroduce Marie or pricing.');
}

let sessionAFingerprint;
await step(5, 'send Session A', async () => {
  sessionAFingerprint = await client.getLatestHistoryFingerprint(alias);
  log(`Session A afterFingerprint: ${sessionAFingerprint || 'none'}`);
  return client.sendMessage({ alias, messageText: sessionA });
});

const sessionAReply = await step(6, 'wait for Session A reply', async () => {
  const out = await waitForMindReply(client, alias, sessionAFingerprint, sessionA, 'Session A reply');
  log(`Session A reply chars: ${replyText(out).length}`);
  return out;
});

const historyAfterA = await step(7, 'fetch history', async () => {
  const history = await client.getHistory(alias);
  log(`history rows after Session A: ${Array.isArray(history) ? history.length : 'unknown'}`);
  return history;
});

let sessionBFingerprint;
await step(8, 'send Session B', async () => {
  sessionBFingerprint = await client.getLatestHistoryFingerprint(alias);
  log(`Session B afterFingerprint: ${sessionBFingerprint || 'none'}`);
  return client.sendMessage({ alias, messageText: sessionB });
});

const sessionBReply = await step(9, 'wait for Session B reply', async () => {
  const out = await waitForMindReply(client, alias, sessionBFingerprint, sessionB, 'Session B reply');
  log(`Session B reply chars: ${replyText(out).length}`);
  return out;
});

const finalHistory = await step(10, 'fetch final history', async () => {
  const history = await client.getHistory(alias);
  log(`final history rows: ${Array.isArray(history) ? history.length : 'unknown'}`);
  return history;
});

const proof = await step(11, 'evaluate proof', async () => {
  const text = replyText(sessionBReply).toLowerCase();
  const recoveredMarie = text.includes('marie');
  const recoveredPricing = text.includes('pricing') || text.includes('price');
  const assertions = {
    sessionAReplied: true,
    sessionBReplied: true,
    sessionBOriginalRequestRepeated: false,
    recoveredMarie,
    recoveredPricing
  };
  const pass = assertions.sessionAReplied
    && assertions.sessionBReplied
    && assertions.sessionBOriginalRequestRepeated === false
    && assertions.recoveredMarie
    && assertions.recoveredPricing;
  log(`proof assertions: ${JSON.stringify(assertions)}`);
  if (!pass) throw new Error(`Proof failed: Session B reply did not recover required context. reply=${JSON.stringify(replyText(sessionBReply))}`);
  return { assertions, pass };
});

await step(12, 'write artifact', async () => {
  const artifact = {
    generatedAt: new Date().toISOString(),
    mindId,
    mindName: mind.name || null,
    alias,
    waitTimeoutMs: WAIT_TIMEOUT_MS,
    env: { source: envInfo.loaded ? '.env/process' : 'process' },
    sessionBOriginalRequestRepeated: false,
    assertions: proof.assertions,
    history: {
      initialRows: Array.isArray(initialHistory) ? initialHistory.length : null,
      rowsAfterSessionA: Array.isArray(historyAfterA) ? historyAfterA.length : null,
      finalRows: Array.isArray(finalHistory) ? finalHistory.length : null
    },
    sessionA: { sent: sessionA, timedOut: false, reply: replyText(sessionAReply) },
    sessionB: { sent: sessionB, timedOut: false, reply: replyText(sessionBReply) },
    pass: proof.pass,
    note: 'Session B intentionally omits Marie and pricing. Pass requires the Mind reply to recover both from the stable conversation alias.'
  };
  mkdirSync('artifacts', { recursive: true });
  writeFileSync('artifacts/minds_persistence_proof.json', JSON.stringify(artifact, null, 2));
  console.log(JSON.stringify(artifact, null, 2));
});
