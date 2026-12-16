export class ControlCoach {
  constructor() {
    this.step=0; this.last=null;
    try { const s=JSON.parse(localStorage.getItem('rahmath_controls_v1')); if(Number.isInteger(s?.step)) this.step=Math.max(0,Math.min(5,s.step)); } catch(_){}
    this.element=document.createElement('section');this.element.id='control-coach';this.element.hidden=true;
    this.label=document.createElement('span');this.label.setAttribute('role','status');
    const skip=document.createElement('button');skip.textContent='Skip';skip.type='button';skip.onclick=()=>{this.step=5;this.save();};
    this.element.append(this.label,skip);document.body.appendChild(this.element);
  }
  save(){try{localStorage.setItem('rahmath_controls_v1',JSON.stringify({step:this.step}));}catch(_){}}
  replay(){this.step=0;this.last=null;this.save();}
  record(kind){if(['move','look','use','bonk','camera'][this.step]===kind){this.step++;this.save();}}
  update(player,started,touch){
    this.element.hidden=!started||this.step>=5;
    if(!started)return;
    if(this.last&&Math.hypot(player.x-this.last.x,player.z-this.last.z)>.8)this.record('move');
    if(!this.last)this.last={x:player.x,z:player.z};
    const instructions=touch?['ഇടത് joystick നീക്കി നടക്കൂ','സ്ക്രീനിന്റെ നടുവിൽ drag ചെയ്ത് ചുറ്റും നോക്കൂ','🖐️ Use അമർത്തൂ — അടുത്തുള്ള station-ൽ interact ചെയ്യാം','🍳 അമർത്തി ചട്ടുകം വീശൂ','👀 First Person / 🎥 button ഉപയോഗിച്ച് camera മാറ്റൂ']:['WASD ഉപയോഗിച്ച് നടക്കൂ','ഗെയിമിൽ click ചെയ്ത് mouse നീക്കി ചുറ്റും നോക്കൂ','E / Left-click ഉപയോഗിച്ച് interact ചെയ്യൂ','F / Right-click ഉപയോഗിച്ച് ചട്ടുകം വീശൂ','V / C അമർത്തി camera മാറ്റൂ'];
    this.label.textContent=`🎮 Controls ${Math.min(5,this.step+1)}/5 · ${instructions[this.step]||'തയ്യാർ!'}`;
  }
}
