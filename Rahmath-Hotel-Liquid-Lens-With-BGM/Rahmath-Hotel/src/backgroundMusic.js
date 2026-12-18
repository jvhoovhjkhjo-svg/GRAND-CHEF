// One streaming HTMLAudioElement: no full-track WebAudio decode or per-frame work.
export class BackgroundMusic {
  constructor(src,{volume=.12,documentRef=globalThis.document,audioFactory=url=>new Audio(url)}={}) {
    this.doc=documentRef;this.audio=audioFactory(src);this.audio.loop=true;this.audio.preload='none';this.audio.volume=volume;
    this.started=false;this.unlocked=false;this.muted=false;this.pending=false;
    this.onGesture=()=>{this.unlocked=true;this.sync();};this.onVisibility=()=>this.sync();
    this.doc.addEventListener('pointerdown',this.onGesture,{passive:true});
    this.doc.addEventListener('keydown',this.onGesture);
    this.doc.addEventListener('visibilitychange',this.onVisibility);
  }
  setStarted(value){this.started=!!value;this.sync();}
  setMuted(value){this.muted=!!value;this.audio.muted=this.muted;this.sync();}
  sync(){
    if(!this.started||!this.unlocked||this.muted||this.doc.hidden){this.audio.pause();return;}
    if(!this.audio.paused||this.pending)return;
    this.pending=true;
    Promise.resolve(this.audio.play()).catch(()=>{}).finally(()=>{this.pending=false;});
  }
  dispose(){this.audio.pause();this.doc.removeEventListener('pointerdown',this.onGesture);this.doc.removeEventListener('keydown',this.onGesture);this.doc.removeEventListener('visibilitychange',this.onVisibility);}
}
