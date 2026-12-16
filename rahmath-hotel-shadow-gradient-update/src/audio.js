// Procedural Web Audio API synthesizer for satisfying kitchen & hotel sound effects
class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if(this.muted)this.updateBikeEngine(false);
    return this.muted;
  }

  playTone(freq, type = 'sine', duration = 0.15, vol = 0.15, slideTo = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playPickup() {
    this.playTone(440, 'triangle', 0.1, 0.14, 660);
  }

  playDrop() {
    this.playTone(320, 'triangle', 0.1, 0.12, 200);
  }

  playChop() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.06;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.22;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playSizzle() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.18;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35 * (1 - i / bufferSize);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2600;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.12;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playDing() {
    this.playTone(880, 'sine', 0.35, 0.18);
    setTimeout(() => this.playTone(1318.5, 'sine', 0.45, 0.16), 90);
  }

  playCash() {
    this.playTone(987.77, 'sine', 0.12, 0.18);
    setTimeout(() => this.playTone(1318.51, 'sine', 0.32, 0.2), 90);
    setTimeout(() => this.playTone(1567.98, 'triangle', 0.35, 0.15), 180);
  }

  playUpgrade() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 'triangle', 0.25, 0.18), idx * 75);
    });
  }

  playFail() {
    this.playTone(260, 'sawtooth', 0.22, 0.14, 150);
    setTimeout(() => this.playTone(170, 'sawtooth', 0.3, 0.14, 110), 150);
  }

  playBell() {
    this.playTone(1174.66, 'sine', 0.22, 0.12);
  }

  // Funny cartoonfrying-pan BONK & slap sound!
  playBonk() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    // Metallic pan clang + cartoon boing slide!
    this.playTone(185, 'square', 0.14, 0.22, 92);
    this.playTone(720, 'triangle', 0.22, 0.2, 290);
    setTimeout(() => this.playTone(420, 'sine', 0.18, 0.16, 680), 65);
  }

  updateBikeEngine(riding, speed = 0) {
    if (!riding || this.muted || document.hidden) {
      if(this.bikeEngine){const e=this.bikeEngine;this.bikeEngine=null;
        e.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.035);
        e.osc.stop(this.ctx.currentTime+.18);e.overtone.stop(this.ctx.currentTime+.18);
        setTimeout(()=>{e.gain.disconnect();e.filter.disconnect();},240);
      }return;
    }
    this.init();if(!this.ctx)return;
    if(!this.bikeEngine){
      const osc=this.ctx.createOscillator(),overtone=this.ctx.createOscillator(),gain=this.ctx.createGain(),filter=this.ctx.createBiquadFilter();
      osc.type='sawtooth';overtone.type='triangle';filter.type='lowpass';filter.frequency.value=430;gain.gain.value=0;
      osc.connect(filter);overtone.connect(filter);filter.connect(gain);gain.connect(this.ctx.destination);
      osc.start();overtone.start();this.bikeEngine={osc,overtone,gain,filter};
    }
    const e=this.bikeEngine,t=this.ctx.currentTime, throttle=Math.min(1,Math.abs(speed)/15);
    e.osc.frequency.setTargetAtTime(36+throttle*82,t,.1);
    e.overtone.frequency.setTargetAtTime(72+throttle*164,t,.1);
    e.filter.frequency.setTargetAtTime(360+throttle*750,t,.1);
    e.gain.gain.setTargetAtTime(.025+throttle*.035,t,.07);
  }

  playTrafficHorn(kind, distance = 8, pan = 0) {
    if (this.muted || !['bus','auto'].includes(kind)) return false;
    this.init(); if (!this.ctx) return false;
    const ctx=this.ctx, now=ctx.currentTime;
    const envelope=ctx.createGain();envelope.gain.value=0;
    const volume=Math.min(.17, .17/(1+distance*.08));
    const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=kind==='bus'?1450:2300;
    envelope.connect(filter);
    let stereo;
    if(ctx.createStereoPanner){stereo=ctx.createStereoPanner();stereo.pan.value=Math.max(-1,Math.min(1,pan));filter.connect(stereo);stereo.connect(ctx.destination);}else filter.connect(ctx.destination);
    const pulses=kind==='bus'?[[0,.62]]:[[0,.13],[.21,.15]];
    for(const[start,length]of pulses){const t=now+start;envelope.gain.setValueAtTime(0,t);envelope.gain.linearRampToValueAtTime(volume,t+.025);envelope.gain.setValueAtTime(volume,t+length-.035);envelope.gain.linearRampToValueAtTime(0,t+length);}
    const duration=kind==='bus'?.7:.43;
    for(const frequency of kind==='bus'?[130.8,174.6]:[466,554]){const osc=ctx.createOscillator();osc.type=kind==='bus'?'sawtooth':'square';osc.frequency.setValueAtTime(frequency,now);osc.connect(envelope);osc.start(now);osc.stop(now+duration);}
    setTimeout(()=>{envelope.disconnect();filter.disconnect();stereo?.disconnect();},(duration+.2)*1000);
    return true;
  }

  playSwing() {
    this.playTone(300, 'sine', 0.09, 0.1, 140);
  }
}

export const sound = new SoundManager();
