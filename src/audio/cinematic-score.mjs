// Original Procedural Cinematic Score Engine: "Yorktown Elegy"
// Blends: Deep-Space Orbital Drone & French Horn Wonder (Star Trek) + Dark Narrative Spiccato Pulse (Batman) + Expressive Solo Cello & Piano (Map of What Matters)
const TRACK_KEY = 'yorktown-atrium-audio-mode-v2';

function midiToHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

// Create warm, non-buzzy bowed cello harmonic waveform (avoids raw harsh sawtooth!)
function createCelloPeriodicWave(ctx) {
  const N = 24;
  const real = new Float32Array(N);
  const imag = new Float32Array(N);
  for (let n = 1; n < N; n++) {
    // Rich warm woody cello spectrum: strong fundamental + 2nd/3rd, gentle upper rolloff
    let amp = 1.0 / Math.pow(n, 1.32);
    if (n === 2) amp *= 1.18;
    if (n === 3) amp *= 1.06;
    if (n > 10) amp *= 0.55;
    imag[n] = amp;
  }
  return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
}

function createHornPeriodicWave(ctx) {
  const N = 18;
  const real = new Float32Array(N);
  const imag = new Float32Array(N);
  for (let n = 1; n < N; n++) {
    imag[n] = (1.0 / Math.pow(n, 1.48)) * (n <= 5 ? 1.15 : 0.4);
  }
  return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
}

// Build lush 4.4-second Stereo Concert-Hall / Deep-Space Cathedral Impulse Response
function createConcertReverbIR(ctx, duration = 4.4) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * duration);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.min(1, i / (rate * 0.035)) * Math.pow(1 - t, 2.7);
      const white = Math.random() * 2 - 1;
      // Progressive high-frequency air absorption damping
      const alpha = 0.24 * (1 - t * 0.72) + 0.03;
      lp += alpha * (white - lp);
      data[i] = lp * env;
    }
  }
  return buf;
}

// 48-Bar Cinematic Composition in D Minor / Dorian (72 BPM -> 1 bar = 3.333s -> 160s seamless symphonic arc!)
// Sections:
//  Bars  0.. 7: Deep Space Awakening (Star Trek vast drone + intimate piano stars)
//  Bars  8..23: Soothing Solo Cello Elegy ("Map of What Matters" lyrical emotional cello theme)
//  Bars 24..39: Narrative Momentum (Hans Zimmer / Batman muted cello ostinato + soaring Horn & Cello narrative)
//  Bars 40..47: Grand Orbital Swell -> Tender Solo Cello Resolution
const CHORD_PROG = [
  // [bassMidi, padMidis...] per 2 bars (24 chords = 48 bars)
  [38, 50, 57, 64], // Dm9
  [38, 50, 57, 62], // Dm
  [34, 46, 53, 62], // BbMaj7
  [36, 48, 55, 64], // C6/9
  // Solo Cello Elegy (Bars 8..23)
  [38, 50, 57, 65], // Dm7
  [34, 46, 53, 60], // BbMaj9
  [41, 53, 60, 64], // FMaj7
  [36, 48, 55, 62], // Cadd9
  [43, 55, 58, 65], // Gm7
  [38, 50, 57, 64], // Dm9
  [34, 46, 53, 62], // BbMaj7
  [33, 45, 52, 62], // A7sus4
  // Narrative Momentum / Batman Ostinato + Star Trek Wonder (Bars 24..39)
  [38, 50, 57, 62], // Dm
  [38, 50, 57, 64], // Dm9
  [34, 46, 53, 62], // BbMaj7
  [36, 48, 55, 64], // C
  [41, 53, 60, 65], // F
  [36, 48, 55, 62], // Csus2
  [43, 55, 62, 65], // Gm7
  [33, 45, 55, 64], // A7sus4 -> resolve
  // Grand Swell & Resolution (Bars 40..47)
  [34, 46, 57, 62], // BbMaj7
  [36, 48, 55, 64], // C6
  [38, 50, 57, 64], // Dm9
  [38, 50, 57, 62], // Dm (deep space breath)
];

// Expressive Solo Cello Melody: [barFloat, midiNote, durBeats, velocity]
const CELLO_MELODY = [
  // Theme A: Intimate Soothing Cello ("Map of What Matters" lyrical register D3..F4)
  [ 8.0, 50, 3.0, 0.72], [ 8.75, 53, 1.0, 0.65],
  [ 9.0, 57, 3.5, 0.85], [ 9.875, 55, 0.5, 0.62],
  [10.0, 53, 2.5, 0.78], [10.625, 52, 1.5, 0.70],
  [11.0, 50, 3.5, 0.74],
  [12.0, 53, 2.5, 0.76], [12.625, 55, 1.5, 0.74],
  [13.0, 57, 3.0, 0.88], [13.75, 60, 1.0, 0.84],
  [14.0, 55, 3.0, 0.80], [14.75, 53, 1.0, 0.70],
  [15.0, 52, 3.5, 0.72],

  [16.0, 55, 2.5, 0.78], [16.625, 58, 1.5, 0.82],
  [17.0, 57, 2.0, 0.80], [17.5, 55, 2.0, 0.74],
  [18.0, 53, 3.0, 0.82], [18.75, 52, 1.0, 0.72],
  [19.0, 50, 3.5, 0.78],
  [20.0, 53, 2.0, 0.75], [20.5, 57, 2.0, 0.86],
  [21.0, 62, 3.5, 0.92], [21.875, 60, 0.5, 0.76],
  [22.0, 57, 3.0, 0.82], [22.75, 55, 1.0, 0.74],
  [23.0, 52, 3.6, 0.72],

  // Theme B: Narrative Rising Cello over Dark Batman Ostinato (Bars 24..39)
  [26.0, 50, 2.0, 0.82], [26.5, 57, 2.0, 0.90],
  [27.0, 60, 3.0, 0.95], [27.75, 58, 1.0, 0.84],
  [28.0, 57, 2.5, 0.92], [28.625, 55, 1.5, 0.85],
  [29.0, 53, 3.5, 0.86],
  [30.0, 55, 2.0, 0.84], [30.5, 57, 2.0, 0.90],
  [31.0, 64, 3.5, 0.96], [31.875, 62, 0.5, 0.82],
  [32.0, 60, 3.0, 0.92], [32.75, 57, 1.0, 0.84],
  [33.0, 55, 3.5, 0.82],
  [34.0, 58, 2.5, 0.88], [34.625, 60, 1.5, 0.92],
  [35.0, 62, 3.5, 0.98],
  [36.0, 60, 2.0, 0.90], [36.5, 58, 2.0, 0.84],
  [37.0, 57, 3.5, 0.88],
  [38.0, 55, 2.5, 0.82], [38.625, 53, 1.5, 0.76],
  [39.0, 52, 3.8, 0.80],

  // Theme C: Star Trek Horizon Swell & Tender Cello Resolution (Bars 40..47)
  [40.0, 53, 2.0, 0.82], [40.5, 57, 2.0, 0.88],
  [41.0, 62, 3.5, 0.94],
  [42.0, 60, 2.0, 0.84], [42.5, 57, 2.0, 0.78],
  [43.0, 55, 3.5, 0.74],
  [44.0, 57, 3.0, 0.72], [44.75, 53, 1.0, 0.64],
  [45.0, 52, 2.5, 0.62], [45.625, 50, 5.5, 0.68],
];

// Heroic Star Trek French Horn Counter-Theme (Bars 28..43)
const HORN_CALLS = [
  [28.0, 50, 3.5, 0.58], [29.0, 57, 3.5, 0.68],
  [32.0, 53, 3.5, 0.64], [33.0, 60, 3.5, 0.72],
  [36.0, 55, 3.5, 0.66], [37.0, 62, 3.5, 0.74],
  [40.0, 58, 3.5, 0.68], [41.0, 60, 3.5, 0.70],
  [42.0, 62, 5.0, 0.62],
];

export class CinematicScoreController {
  constructor(legacyAudioEl) {
    this.legacyAudio = legacyAudioEl;
    // Modes: 'cello' (New Deep-Space Cello Score) | 'firstlight' (Legacy MP3) | 'muted'
    this.mode = 'cello';
    try {
      const saved = localStorage.getItem(TRACK_KEY);
      if (saved === 'cello' || saved === 'firstlight' || saved === 'muted') this.mode = saved;
    } catch (_e) {}

    this.started = false;
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.celloWave = null;
    this.hornWave = null;
    this.timerId = 0;

    this.bpm = 72;
    this.beatSec = 60 / this.bpm;
    this.barSec = this.beatSec * 4;
    this.totalBars = 48;
    this.nextBeatIdx = 0;
    this.nextBeatTime = 0;

    if (this.legacyAudio) {
      this.legacyAudio.loop = true;
      this.legacyAudio.preload = 'none';
      this.legacyAudio.volume = 0.40;
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.ctx && this.ctx.state === 'running') this.ctx.suspend();
        if (this.legacyAudio) this.legacyAudio.pause();
      } else if (this.started) {
        if (this.mode === 'cello' && this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
        if (this.mode === 'firstlight' && this.legacyAudio) this.legacyAudio.play().catch(() => {});
      }
    });
  }

  getLabel() {
    if (this.mode === 'cello') return '配樂：深空大提琴 (新)';
    if (this.mode === 'firstlight') return '配樂：Firstlight (原曲)';
    return '配樂：靜音';
  }

  onFirstGesture() {
    if (this.started) {
      if (this.mode === 'cello' && this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    this.started = true;
    this._applyMode();
  }

  cycleMode() {
    this.started = true;
    this.mode = this.mode === 'cello' ? 'firstlight' : this.mode === 'firstlight' ? 'muted' : 'cello';
    try { localStorage.setItem(TRACK_KEY, this.mode); } catch (_e) {}
    this._applyMode();
    return this.getLabel();
  }

  _applyMode() {
    if (this.mode === 'cello') {
      if (this.legacyAudio) this.legacyAudio.pause();
      this._ensureWebAudio();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.68, now + 1.6);
      if (!this.timerId) {
        this.nextBeatTime = now + 0.12;
        this.timerId = setInterval(() => this._scheduler(), 120);
      }
    } else if (this.mode === 'firstlight') {
      this._silenceSynth();
      if (this.legacyAudio) {
        this.legacyAudio.muted = false;
        this.legacyAudio.play().catch(() => {});
      }
    } else {
      this._silenceSynth();
      if (this.legacyAudio) this.legacyAudio.pause();
    }
  }

  _silenceSynth() {
    if (this.timerId) { clearInterval(this.timerId); this.timerId = 0; }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  _ensureWebAudio() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    // Gentle mastering compressor to keep orchestral swells velvety & clip-free
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 3.2;
    this.masterGain.connect(comp);
    comp.connect(this.ctx.destination);

    // Stereo Concert-Hall Convolution Reverb send
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = createConcertReverbIR(this.ctx, 4.4);
    const revWet = this.ctx.createGain();
    revWet.gain.value = 0.62;
    this.reverbNode.connect(revWet);
    revWet.connect(this.masterGain);

    this.celloWave = createCelloPeriodicWave(this.ctx);
    this.hornWave = createHornPeriodicWave(this.ctx);
  }

  _routeOutput(node, dryLevel = 0.45, wetLevel = 0.65) {
    const dry = this.ctx.createGain(); dry.gain.value = dryLevel;
    const wet = this.ctx.createGain(); wet.gain.value = wetLevel;
    node.connect(dry); dry.connect(this.masterGain);
    node.connect(wet); wet.connect(this.reverbNode);
  }

  // Expressive Bowed Solo Cello Voice (Dual detuned bowed wave + Cello Wood Formants + Delayed Vibrato!)
  _playSoloCello(time, midi, durBeats, vel = 0.8) {
    const ctx = this.ctx;
    const dur = durBeats * this.beatSec;
    const freq = midiToHz(midi);

    const o1 = ctx.createOscillator(); o1.setPeriodicWave(this.celloWave); o1.frequency.setValueAtTime(freq * 0.9988, time);
    const o2 = ctx.createOscillator(); o2.setPeriodicWave(this.celloWave); o2.frequency.setValueAtTime(freq * 1.0012, time);

    // Natural delayed expressive string vibrato (5.1 Hz ramping gently after bow onset)
    const vib = ctx.createOscillator(); vib.frequency.setValueAtTime(5.1, time);
    const vibGain = ctx.createGain();
    vibGain.gain.setValueAtTime(0.0, time);
    vibGain.gain.linearRampToValueAtTime(freq * 0.0068, time + Math.min(0.45, dur * 0.35));
    vib.connect(vibGain);
    vibGain.connect(o1.frequency);
    vibGain.connect(o2.frequency);

    // Cello Acoustic Wood Body Resonance (Helmholtz A0 + Wood B1 + Bridge Presence)
    const body1 = ctx.createBiquadFilter(); body1.type = 'peaking'; body1.frequency.value = 240; body1.Q.value = 2.2; body1.gain.value = 5.5;
    const body2 = ctx.createBiquadFilter(); body2.type = 'peaking'; body2.frequency.value = 520; body2.Q.value = 1.8; body2.gain.value = 3.2;
    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 0.8;
    lpf.frequency.setValueAtTime(720, time);
    lpf.frequency.linearRampToValueAtTime(1750 * vel, time + Math.min(0.65, dur * 0.38));
    lpf.frequency.exponentialRampToValueAtTime(680, time + dur + 0.25);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.16 * vel, time + Math.min(0.32, dur * 0.24));
    env.gain.setValueAtTime(0.145 * vel, time + Math.max(0.34, dur - 0.28));
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.42);

    o1.connect(body1); o2.connect(body1);
    body1.connect(body2); body2.connect(lpf); lpf.connect(env);
    this._routeOutput(env, 0.42, 0.78);

    o1.start(time); o2.start(time); vib.start(time);
    const stopT = time + dur + 0.5;
    o1.stop(stopT); o2.stop(stopT); vib.stop(stopT);
  }

  // Deep Space Orbital Pad + Sub-Bass Drone (Star Trek wonder!)
  _playSpaceChord(time, bassMidi, notes, durBars = 2) {
    const ctx = this.ctx;
    const dur = durBars * this.barSec;

    // Warm deep sub-bass D1/Bb0 foundation
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(midiToHz(bassMidi - 12), time);
    const subEnv = ctx.createGain();
    subEnv.gain.setValueAtTime(0.0001, time);
    subEnv.gain.linearRampToValueAtTime(0.15, time + 1.4);
    subEnv.gain.setValueAtTime(0.14, time + dur - 1.2);
    subEnv.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.9);
    sub.connect(subEnv);
    this._routeOutput(subEnv, 0.75, 0.30);
    sub.start(time); sub.stop(time + dur + 1.0);

    // Shimmering space string/choir pad
    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(420, time);
    lpf.frequency.linearRampToValueAtTime(980, time + dur * 0.55);
    lpf.frequency.linearRampToValueAtTime(460, time + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.072, time + 1.8);
    env.gain.setValueAtTime(0.068, time + dur - 1.4);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 1.2);
    lpf.connect(env);
    this._routeOutput(env, 0.25, 0.88);

    for (const m of notes) {
      for (const det of [-3.5, 3.5]) {
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(midiToHz(m), time);
        o.detune.setValueAtTime(det, time);
        o.connect(lpf);
        o.start(time);
        o.stop(time + dur + 1.3);
      }
    }
  }

  // Dark Narrative Spiccato Cello Ostinato (Hans Zimmer / Batman tension pulse!)
  _playBatmanOstinato(time, midi, accent = 1.0) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.setPeriodicWave(this.celloWave);
    o.frequency.setValueAtTime(midiToHz(midi), time);

    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(340 + accent * 260, time);
    lpf.frequency.exponentialRampToValueAtTime(180, time + 0.26);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.095 * accent, time + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.30);

    o.connect(lpf); lpf.connect(env);
    this._routeOutput(env, 0.62, 0.45);
    o.start(time); o.stop(time + 0.34);
  }

  // Warm French Horn Swell (Star Trek noble horizon!)
  _playFrenchHorn(time, midi, durBeats, vel = 0.65) {
    const ctx = this.ctx;
    const dur = durBeats * this.beatSec;
    const o = ctx.createOscillator();
    o.setPeriodicWave(this.hornWave);
    o.frequency.setValueAtTime(midiToHz(midi), time);

    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(320, time);
    lpf.frequency.linearRampToValueAtTime(1150 * vel, time + dur * 0.48);
    lpf.frequency.exponentialRampToValueAtTime(360, time + dur + 0.4);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.11 * vel, time + dur * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.6);

    o.connect(lpf); lpf.connect(env);
    this._routeOutput(env, 0.30, 0.85);
    o.start(time); o.stop(time + dur + 0.7);
  }

  // Intimate Felt Piano Sparkle (Map of What Matters atmospheric delicacy)
  _playFeltPiano(time, midi, vel = 0.45) {
    const ctx = this.ctx;
    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.setValueAtTime(midiToHz(midi), time);
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.setValueAtTime(midiToHz(midi) * 2, time);
    const g2 = ctx.createGain(); g2.gain.value = 0.14;

    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 1400;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.08 * vel, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 2.6);

    o1.connect(lpf); o2.connect(g2); g2.connect(lpf); lpf.connect(env);
    this._routeOutput(env, 0.32, 0.82);
    o1.start(time); o2.start(time);
    o1.stop(time + 2.8); o2.stop(time + 2.8);
  }

  _scheduler() {
    if (!this.ctx || this.mode !== 'cello' || document.hidden) return;
    const lookahead = 0.32;
    while (this.nextBeatTime < this.ctx.currentTime + lookahead) {
      this._scheduleBeat(this.nextBeatIdx, this.nextBeatTime);
      this.nextBeatIdx = (this.nextBeatIdx + 1) % (this.totalBars * 4);
      this.nextBeatTime += this.beatSec;
    }
  }

  _scheduleBeat(beatGlobal, time) {
    const bar = Math.floor(beatGlobal / 4);
    const beatInBar = beatGlobal % 4;
    const barFloat = beatGlobal / 4;
    const chordIdx = Math.floor(bar / 2) % CHORD_PROG.length;
    const chord = CHORD_PROG[chordIdx];

    // 1. Trigger Deep Space Orbital Pad every 2 bars
    if (bar % 2 === 0 && beatInBar === 0) {
      this._playSpaceChord(time, chord[0], chord.slice(1), 2);
    }

    // 2. Intimate Felt Piano Arpeggio in Intro & Elegy & Outro (Bars 0..23, 40..47)
    if (bar < 24 || bar >= 40) {
      const arpNote = chord[1 + (beatInBar % (chord.length - 1))] + (beatInBar === 3 ? 12 : 0);
      if (beatInBar === 0 || beatInBar === 2 || (bar >= 8 && beatInBar === 3)) {
        this._playFeltPiano(time, arpNote, bar < 8 ? 0.42 : 0.34);
      }
    }

    // 3. Batman / Hans Zimmer Narrative Muted Cello Ostinato (Bars 24..39)
    if (bar >= 24 && bar < 40) {
      const intensity = bar >= 32 ? 1.0 : 0.72;
      const root = chord[0];
      const fifth = root + 7;
      const half = this.beatSec * 0.5;
      // Driving 8th-note dark narrative pulse (with subtle dynamic accents)
      this._playBatmanOstinato(time, beatInBar === 2 ? fifth : root, (beatInBar === 0 ? 1.05 : 0.78) * intensity);
      this._playBatmanOstinato(time + half, root, 0.58 * intensity);
    }

    // 4. Expressive Solo Cello Melody (schedule exact fractional beat events inside this beat window)
    for (let i = 0; i < CELLO_MELODY.length; i++) {
      const [evBar, midi, durB, vel] = CELLO_MELODY[i];
      if (evBar >= barFloat - 0.001 && evBar < barFloat + 0.249) {
        const offSec = (evBar - barFloat) * this.barSec;
        this._playSoloCello(time + offSec, midi, durB, vel);
      }
    }

    // 5. Noble French Horn Counter-Calls (Star Trek wonder!)
    for (let i = 0; i < HORN_CALLS.length; i++) {
      const [evBar, midi, durB, vel] = HORN_CALLS[i];
      if (Math.abs(evBar - barFloat) < 0.001) {
        this._playFrenchHorn(time, midi, durB, vel);
      }
    }
  }
}
