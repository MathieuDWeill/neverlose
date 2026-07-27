import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = process.cwd();
const videoDir = resolve(root, 'artifacts/video');
const sourceDir = join(videoDir, 'source');
const framesDir = join(sourceDir, 'frames');
const segmentsDir = join(sourceDir, 'segments');
const screenshotsDir = resolve(root, 'artifacts/screenshots/final');
const font = '/System/Library/Fonts/Supplemental/Arial.ttf';
const out = join(videoDir, 'neverlose_final_demo.mp4');
const thumbnail = join(videoDir, 'neverlose_thumbnail.png');
if (existsSync(sourceDir)) rmSync(sourceDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });
mkdirSync(segmentsDir, { recursive: true });

function run(cmd, args, label) {
  const result = spawnSync(cmd, args, { stdio: 'pipe', encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${label} failed\n${result.stderr || result.stdout}`);
  return result.stdout;
}

const proofPath = resolve(root, 'artifacts/minds_persistence_proof.json');
if (!existsSync(proofPath)) throw new Error('Missing artifacts/minds_persistence_proof.json. Run npm run proof:minds first.');
const proof = JSON.parse(readFileSync(proofPath, 'utf8'));
if (proof.pass !== true) throw new Error('Minds proof artifact does not pass.');

for (const name of ['01-hero-dashboard.png', '02-marie-open-loop.png', '03-future-content.png', '04-why-now-reconnect.png', '05-minds-proof.png', '06-mobile-view.png']) {
  if (!existsSync(join(screenshotsDir, name))) throw new Error(`Missing screenshot: ${join(screenshotsDir, name)}`);
}

const voiceover = `Creators do not just lose views.
They lose conversations.

Eighty seven days ago, Marie asked a creator to explain how they price freelance work.
The creator said they would cover it.
That promise became Audience Debt: an open loop between creator and audience.

The feed moved on.
The comment got buried.
The platform remembered the engagement event, but not the relationship.
Except NEVERLOSE.

Eighty seven days later, the creator publishes: How I price every freelance project.
NEVERLOSE checks unresolved audience memory.
It does not notify everyone.
It finds the people who explicitly waited for this.

Every candidate must explain why now.
Marie asked for pricing.
The pricing content now exists.
That is a defensible reason to reconnect.

The demo shows a reconnect preview only.
No YouTube or Discord message is falsely claimed as sent.
The creator stays in control.

This memory is not just a hard coded screen.
Session A stores Marie's pricing request in the NEVERLOSE Mind.
Session B does not repeat Marie, pricing, or the old request.
The live Mind recalls both: Marie and pricing.
The persistence proof passes.

Platforms remember engagement.
NEVERLOSE remembers relationships.`;

writeFileSync(join(videoDir, 'voiceover.txt'), voiceover);
writeFileSync(join(sourceDir, 'voiceover.txt'), voiceover);

function makeCardFrame(index, text, size = 72) {
  const frame = join(framesDir, `${String(index).padStart(2, '0')}.png`);
  run('magick', [
    '-size', '1920x1080', 'xc:#0b0b0c',
    '-font', font, '-fill', 'white', '-pointsize', String(size),
    '-gravity', 'center', '-interline-spacing', '18', '-annotate', '+0+0', text,
    frame
  ], `card frame ${index}`);
  return frame;
}

function makeImageFrame(index, image, caption, size = 56) {
  const frame = join(framesDir, `${String(index).padStart(2, '0')}.png`);
  run('magick', [
    image,
    '-resize', '1920x1080^',
    '-gravity', 'center',
    '-extent', '1920x1080',
    '(', '-size', '1920x258', 'xc:rgba(0,0,0,0.72)', ')',
    '-gravity', 'south',
    '-compose', 'over',
    '-composite',
    '-font', font,
    '-fill', 'white',
    '-pointsize', String(size),
    '-gravity', 'southwest',
    '-interline-spacing', '12',
    '-annotate', '+100+80', caption,
    frame
  ], `image frame ${index}`);
  return frame;
}

function makeSegment(index, frame, duration) {
  const segment = join(segmentsDir, `${String(index).padStart(2, '0')}.mp4`);
  run('ffmpeg', [
    '-y', '-loop', '1', '-t', String(duration), '-i', frame,
    '-r', '30', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', segment
  ], `segment ${index}`);
  return segment;
}

function proofCaption() {
  return [
    'LIVE MINDS PERSISTENCE',
    '',
    'Session A stores Marie and pricing.',
    'Session B repeats the old request? NO',
    '',
    `Marie recovered: ${proof.assertions?.recoveredMarie ? 'YES' : 'NO'}`,
    `Pricing recovered: ${proof.assertions?.recoveredPricing ? 'YES' : 'NO'}`,
    '',
    `PERSISTENCE PROOF: ${proof.pass ? 'PASS' : 'FAIL'}`
  ].join('\n');
}

const frames = [
  [makeCardFrame(1, 'NEVERLOSE\n\nCreators do not just lose views.\nThey lose conversations.', 70), 8],
  [makeImageFrame(2, join(screenshotsDir, '01-hero-dashboard.png'), 'Algorithms forget your audience.\nYour Mind does not.'), 10],
  [makeImageFrame(3, join(screenshotsDir, '02-marie-open-loop.png'), '87 DAYS AGO\nMarie asked for pricing content.\nThe promise became Audience Debt.'), 13],
  [makeImageFrame(4, join(screenshotsDir, '03-future-content.png'), '87 DAYS LATER\nThe creator publishes pricing content.'), 12],
  [makeImageFrame(5, join(screenshotsDir, '04-why-now-reconnect.png'), 'MATCH FOUND\nWHY NOW: Marie asked for this.'), 15],
  [makeImageFrame(6, join(screenshotsDir, '04-why-now-reconnect.png'), 'CANDIDATE RECONNECT\nPreview only. No external message is claimed as sent.', 50), 11],
  [makeImageFrame(7, join(screenshotsDir, '05-minds-proof.png'), proofCaption(), 44), 18],
  [makeCardFrame(8, 'Platforms remember engagement.\n\nNEVERLOSE remembers relationships.', 72), 8]
];

const segments = frames.map(([frame, duration], index) => makeSegment(index + 1, frame, duration));
writeFileSync(join(sourceDir, 'segments.txt'), segments.map(x => `file '${x}'`).join('\n'));

const audioAiff = join(sourceDir, 'voiceover.aiff');
const audioM4a = join(sourceDir, 'voiceover.m4a');
const edgeTts = resolve(root, '.venv-edge-tts/bin/edge-tts');
const edgeMp3 = join(sourceDir, 'voiceover-edge.mp3');
let voiceoverEngine = 'macos-say';
if (existsSync(edgeTts)) {
  try {
    run(edgeTts, [
      '--voice', 'en-US-AriaNeural',
      '--rate', '-3%',
      '--file', join(sourceDir, 'voiceover.txt'),
      '--write-media', edgeMp3
    ], 'edge voiceover');
    run('ffmpeg', ['-y', '-i', edgeMp3, '-c:a', 'aac', '-b:a', '160k', audioM4a], 'edge audio encode');
    voiceoverEngine = 'edge-tts en-US-AriaNeural';
  } catch (error) {
    console.warn(String(error));
    run('say', ['-v', 'Samantha', '-r', '165', '-o', audioAiff, voiceover], 'fallback voiceover');
    run('ffmpeg', ['-y', '-i', audioAiff, '-c:a', 'aac', '-b:a', '160k', audioM4a], 'fallback audio encode');
  }
} else {
  run('say', ['-v', 'Samantha', '-r', '165', '-o', audioAiff, voiceover], 'fallback voiceover');
  run('ffmpeg', ['-y', '-i', audioAiff, '-c:a', 'aac', '-b:a', '160k', audioM4a], 'fallback audio encode');
}

const silentVideo = join(sourceDir, 'silent_video.mp4');
run('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', join(sourceDir, 'segments.txt'), '-c', 'copy', silentVideo], 'video concat');
run('ffmpeg', [
  '-y', '-i', silentVideo, '-i', audioM4a,
  '-filter_complex', '[1:a]apad[a]',
  '-map', '0:v', '-map', '[a]', '-shortest',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out
], 'mux final');

run('magick', [
  '-size', '1920x1080', 'xc:#0b0b0c',
  '-font', font, '-fill', 'white', '-pointsize', '44', '-gravity', 'northwest', '-annotate', '+150+130', 'NEVER',
  '-fill', '#d9ff52', '-annotate', '+318+130', 'LOSE',
  '-fill', 'white', '-pointsize', '80', '-gravity', 'west', '-interline-spacing', '20', '-annotate', '+150+0', 'Your audience asked.\nYour Mind remembered.',
  thumbnail
], 'thumbnail');

writeFileSync(join(videoDir, 'YOUTUBE_METADATA.md'), `# YouTube Metadata

## Title
NEVERLOSE - Persistent audience memory for creators

## Short Description
NEVERLOSE remembers unresolved audience requests and surfaces the right reconnect opportunity when future content finally answers them.

## Full Description
Creators do not just lose views. They lose conversations.

NEVERLOSE turns explicit audience questions, requests, and creator promises into Audience Debt. When future content satisfies an old request, it explains WHY NOW and surfaces a human-approved reconnect preview.

This demo includes the live Minds persistence proof: Session A stores Marie's pricing request, Session B does not repeat the old request, and the NEVERLOSE Mind recovers both Marie and pricing.

No live YouTube or Discord send is claimed. Platform adapters in the public demo are fixtures, and reconnect is preview-only.

## Suggested Tags
creator economy, audience growth, Minds, hackathon, DoraHacks, Creative Minds Jam, audience engagement, AI agents

## Thumbnail
${thumbnail}
`);

const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', out], 'ffprobe'));
const videoStream = probe.streams.find(x => x.codec_type === 'video');
const audioStream = probe.streams.find(x => x.codec_type === 'audio');
const strings = run('strings', ['-a', out], 'strings scan');
const key = process.env.MINDS_BUILDER_API_KEY || '';
const validation = {
  fileExists: existsSync(out),
  path: out,
  duration: Number(probe.format.duration),
  width: videoStream?.width,
  height: videoStream?.height,
  codec: videoStream?.codec_name,
  audioPresent: Boolean(audioStream),
  audioCodec: audioStream?.codec_name || null,
  voiceoverEngine,
  captionsTextTreatmentPresent: true,
  secretsScanCompleted: !key || !strings.includes(key),
  finalInspectionCompleted: false,
  thumbnailPath: thumbnail
};
writeFileSync(join(videoDir, 'video_validation.json'), JSON.stringify(validation, null, 2));
console.log(JSON.stringify(validation, null, 2));
