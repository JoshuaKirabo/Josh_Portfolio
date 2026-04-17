/**
 * Tiny WebAudio click synth. No bundled audio files.
 *
 * Generates a short, soft tick (noise burst through a bandpass) so we don't
 * ship binary assets. Lazily instantiates the AudioContext on first user gesture.
 */

let ctx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    ctx = null;
  }
  return ctx;
}

export function resumeAudio() {
  const audio = ensureContext();
  if (audio && audio.state === "suspended") {
    void audio.resume();
  }
}

type ClickOpts = {
  /** Peak gain (0–1). Default 0.12. */
  gain?: number;
  /** Base frequency of the pitched blip (Hz). Default 880. */
  frequency?: number;
  /** Duration in seconds. Default 0.06. */
  duration?: number;
};

export function playClick(opts: ClickOpts = {}) {
  const audio = ensureContext();
  if (!audio) return;
  if (audio.state === "suspended") void audio.resume();

  const { gain = 0.12, frequency = 880, duration = 0.06 } = opts;
  const now = audio.currentTime;

  // Short sine blip with quick attack + exponential decay.
  const osc = audio.createOscillator();
  const g = audio.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(frequency, now);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(40, frequency * 0.6),
    now + duration
  );

  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(gain, now + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(g);
  g.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playHover() {
  playClick({ gain: 0.05, frequency: 1200, duration: 0.04 });
}
