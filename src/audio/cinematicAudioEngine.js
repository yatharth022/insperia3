/**
 * Procedural Web Audio API sound design + recorded narration
 * for the 10-second INSPIRIA 6.0 opening sequence.
 */

const NARRATION_CUES = [
  { id: "act1", start: 0.15, text: "Beyond everything you know..." },
  { id: "act2", start: 2.05, text: "...lies a universe of infinite possibilities." },
  { id: "act3", start: 4.15, text: "Where imagination becomes reality..." },
  { id: "act4", start: 6.15, caption: "Welcome to INSPIRIA 6.0." },
  { id: "act5", start: 8.55, caption: "YOUR STORY BEGINS HERE." },
];

export class CinematicAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isEnabled = false;
    this.activeNodes = [];
    this.scheduledTimers = [];
  }

  createNoiseBuffer(duration = 2.0) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  trackNode(node) {
    this.activeNodes.push(node);
    return node;
  }

  enable(currentTimeSec = 0) {
    if (this.isEnabled) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    this.isEnabled = true;
    this.scheduleScoreFrom(currentTimeSec);
    return true;
  }

  disable() {
    this.isEnabled = false;
    this.clearTimers();
    this.stopAudioNodes();
    this.voice?.pause();
  }

  clearTimers() {
    this.scheduledTimers.forEach((id) => clearTimeout(id));
    this.scheduledTimers = [];
  }

  stopAudioNodes() {
    this.activeNodes.forEach((node) => {
      try {
        if (typeof node.stop === "function") node.stop();
        if (typeof node.disconnect === "function") node.disconnect();
      } catch {
        // Already stopped
      }
    });
    this.activeNodes = [];
  }

  playHeartbeat(delaySec) {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime + delaySec;

    const pulse = (offset, peakFreq, gainPeak) => {
      const osc = this.trackNode(this.ctx.createOscillator());
      const gain = this.trackNode(this.ctx.createGain());
      osc.type = "sine";
      osc.frequency.setValueAtTime(peakFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.22);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(gainPeak, now + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.3);
    };

    pulse(0, 74, 0.55);
    pulse(0.22, 62, 0.38);
  }

  playSubBassImpact(delaySec, intensity = 0.7) {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime + delaySec;

    const osc = this.trackNode(this.ctx.createOscillator());
    const gain = this.trackNode(this.ctx.createGain());
    osc.type = "sine";
    osc.frequency.setValueAtTime(105, now);
    osc.frequency.exponentialRampToValueAtTime(26, now + 0.95);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(intensity, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.3);

    // Metallic burst transient
    const noise = this.trackNode(this.ctx.createBufferSource());
    noise.buffer = this.createNoiseBuffer(0.9);
    const filter = this.trackNode(this.ctx.createBiquadFilter());
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 0.75);
    filter.Q.value = 1.4;

    const nGain = this.trackNode(this.ctx.createGain());
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(intensity * 0.4, now + 0.015);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.9);
  }

  playDroneAndTension(elapsedSec) {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime;
    const remaining = Math.max(0.2, 10.0 - elapsedSec);

    // Deep atmospheric emerald-void drone
    const freqs = [36.71, 55.0, 73.42]; // D1, A1, D2
    const filter = this.trackNode(this.ctx.createBiquadFilter());
    filter.type = "lowpass";

    const startCutoff = elapsedSec < 2 ? 130 : elapsedSec < 6 ? 340 : 480;
    filter.frequency.setValueAtTime(startCutoff, now);
    if (elapsedSec < 6.2) {
      filter.frequency.exponentialRampToValueAtTime(860, now + Math.max(0.2, 6.2 - elapsedSec));
    }
    if (remaining > 1.2) {
      filter.frequency.exponentialRampToValueAtTime(180, now + remaining);
    }

    const droneGain = this.trackNode(this.ctx.createGain());
    droneGain.gain.setValueAtTime(0.001, now);
    droneGain.gain.linearRampToValueAtTime(0.22, now + 0.35);
    if (elapsedSec < 6.2) {
      droneGain.gain.linearRampToValueAtTime(0.32, now + Math.max(0.4, 6.2 - elapsedSec));
    }
    droneGain.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    filter.connect(droneGain);
    droneGain.connect(this.masterGain);

    freqs.forEach((f, idx) => {
      const osc = this.trackNode(this.ctx.createOscillator());
      osc.type = idx === 2 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 1) * 7, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + remaining + 0.05);
    });
  }

  playThunderCrack(delaySec) {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime + delaySec;

    const noise = this.trackNode(this.ctx.createBufferSource());
    noise.buffer = this.createNoiseBuffer(1.6);

    const filter = this.trackNode(this.ctx.createBiquadFilter());
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + 1.4);

    const gain = this.trackNode(this.ctx.createGain());
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.36, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 1.55);
  }

  playLogoChime(delaySec) {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime + delaySec;
    const notes = [293.66, 440.0, 587.33]; // D4, A4, D5

    notes.forEach((freq, idx) => {
      const osc = this.trackNode(this.ctx.createOscillator());
      const gain = this.trackNode(this.ctx.createGain());
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      gain.gain.setValueAtTime(0.001, now + idx * 0.04);
      gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.04 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.1);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + idx * 0.04);
      osc.stop(now + 2.2);
    });
  }

  // Plays the recorded narrator from public/audio/narration.mp3.
  // If the file is not there, the intro continues with captions only.
  playNarration(fromSec) {
    this.voice ??= new Audio("/audio/narration.mp3");
    this.voice.currentTime = fromSec;
    this.voice.play().catch(() => {});
  }
  scheduleScoreFrom(elapsedSec) {
    this.clearTimers();
    this.stopAudioNodes();
    this.playNarration(elapsedSec);
  }
  

  dispose() {
    this.disable();
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch {
        // Ignore
      }
      this.ctx = null;
    }
  }
}

export function getCaptionAtTime(timeSec) {
  for (let i = NARRATION_CUES.length - 1; i >= 0; i--) {
    const cue = NARRATION_CUES[i];
    if (timeSec >= cue.start) {
      return cue.caption || cue.text;
    }
  }
  return "";
}
