/* Home Thermometers Card — every room thermometer of the house in one card.
 * Styles: futuristic (neon tubes), industrial (brass dial gauges), sport (LED bar gauges), retro (mercury glass + dial hygrometer). */
const HTC_VERSION = "1.0.0";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();
const HTC_T = {
  it:{title:'Temperature di casa',out:'Esterno',avg:'Media casa',hot:'Più calda',cold:'Più fredda',c:'Freddo',o:'Ok',w:'Caldo',hum:'Umido',dry:'Secco',inr:'nel comfort',bat:'Batteria',low:'scarica'},
  en:{title:'Home temperatures',out:'Outdoor',avg:'Indoor average',hot:'Warmest',cold:'Coldest',c:'Cold',o:'Ok',w:'Warm',hum:'Humid',dry:'Dry',inr:'in comfort',bat:'Battery',low:'low'}
};
const HTC_D = {style:'futuristic',lang:'it',temp_min:19,temp_max:24,humidity_min:35,humidity_max:60,battery_low:20};
const HTC_RIV = (c,i,o)=>['7px 7px','calc(100% - 7px) 7px','7px calc(100% - 7px)','calc(100% - 7px) calc(100% - 7px)'].map(p=>`radial-gradient(circle at ${p},${c} 0 ${i}px,#2a2b2e ${i+.6}px ${o}px,transparent ${o+.5}px)`).join(',');
const HTC_S = {
  futuristic:{f:'Orbitron,"Segoe UI",sans-serif',n:'Orbitron,"Segoe UI",monospace',tx:'#dff8ff',dim:'#86aec4',acc:'#00E5FF',acc2:'#C77DFF',c:'#4DA6FF',o:'#3DFFA8',w:'#FF4D6D',wn:'#FFC24D',lo:'#FF4D6D',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    bd:'1px solid #00E5FF66',r:'18px',sh:'0 0 14px #00E5FF2a'},
  industrial:{f:'"Arial Black","Arial Bold",Arial,sans-serif',n:'"Courier New",Courier,monospace',tx:'#f3e7c4',dim:'#c2b48e',acc:'#E0A800',acc2:'#c0161c',c:'#3a7cc4',o:'#3f9e45',w:'#c0161c',wn:'#E0A800',lo:'#ff3b30',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'radial-gradient(circle at 14px 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at 14px calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    bd:'3px solid #6b6e74',r:'10px',sh:'0 4px 16px #0009'},
  sport:{f:'Rajdhani,"Segoe UI",sans-serif',n:'Orbitron,"Segoe UI",monospace',tx:'#ffffff',dim:'#a8a8a8',acc:'#FF2A2A',acc2:'#FF6A00',c:'#2A8CFF',o:'#22DD5F',w:'#FF2A2A',wn:'#FF6A00',lo:'#FF2A2A',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    bd:'1px solid #FF2A2A88',r:'14px',sh:'0 0 14px #FF2A2A2a'},
  retro:{f:'Righteous,"Trebuchet MS",sans-serif',n:'Righteous,"Trebuchet MS",sans-serif',tx:'#3d2b1f',dim:'#7a6450',acc:'#2a9d8f',acc2:'#e76f51',c:'#3d7ea6',o:'#2a9d8f',w:'#e76f51',wn:'#d4962a',lo:'#d1342f',
    bg:'linear-gradient(170deg,#f3e9d2,#e6d9bb)',deco:'radial-gradient(130% 70% at 50% -10%,#ffffff80,transparent 60%)',
    bd:'3px solid #c9ccd1',r:'22px',sh:'0 10px 26px #0000004d,inset 0 0 0 1px #ffffffb0'}
};
const HTC_DROP='<svg class="dr" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 .8S1 7.2 1 10.6a5 5 0 0 0 10 0C11 7.2 6 .8 6 .8Z" fill="currentColor"/><path d="M3.6 10.4a2.6 2.6 0 0 0 2 2.6" stroke="#fff" stroke-width="1.1" fill="none" opacity=".55" stroke-linecap="round"/></svg>';
const HTC_ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z"/></svg>';
const htcCl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const htcXY=(cx,cy,r,a)=>{ const d=a*Math.PI/180; return [(cx+r*Math.sin(d)).toFixed(2),(cy-r*Math.cos(d)).toFixed(2)]; };
const htcArc=(cx,cy,r,a0,a1)=>{ if(a1-a0<.2) return ''; const p=htcXY(cx,cy,r,a0), q=htcXY(cx,cy,r,a1); return `M${p[0]} ${p[1]}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]}`; };
const htcEsc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const htcPct=t=>htcCl((t-10)/20);

const HTC_CSS = {
futuristic:S=>`
ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,#00E5FF10,transparent);animation:scan 5s linear infinite;pointer-events:none}
@keyframes scan{to{top:110%}}
.tt{font-weight:700;font-size:15px;letter-spacing:3px;text-transform:uppercase;color:#00E5FF;text-shadow:0 0 10px #00E5FF88}
.tt svg{filter:drop-shadow(0 0 4px #00E5FF)}
.st{background:linear-gradient(160deg,#0d1f40cc,#08132bcc);border:1px solid #00E5FF3a;border-radius:10px;box-shadow:inset 0 0 14px #00E5FF12}
.k{font-size:8.5px;letter-spacing:1.6px}
.v{font-size:18px;color:#eafcff;text-shadow:0 0 10px #00E5FF99;margin:3px 0 2px}
.s{font:500 13px Rajdhani,"Segoe UI",sans-serif;color:#9fc6d8}
.bn{height:1px;background:linear-gradient(90deg,transparent,#00E5FF 20%,#C77DFF 80%,transparent);box-shadow:0 0 8px #00E5FF}
.t{background:linear-gradient(160deg,#10264cb0,#071229c8);border:1px solid #00E5FF2e;border-radius:6px;box-shadow:inset 0 0 22px #00E5FF0e,0 6px 16px #0007;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.t::before{content:'';position:absolute;inset:-1px;pointer-events:none;background:linear-gradient(#00E5FF,#00E5FF) 0 0/14px 2px,linear-gradient(#00E5FF,#00E5FF) 0 0/2px 14px,linear-gradient(#C77DFF,#C77DFF) 100% 100%/14px 2px,linear-gradient(#C77DFF,#C77DFF) 100% 100%/2px 14px;background-repeat:no-repeat;filter:drop-shadow(0 0 3px #00E5FF88)}
.nm{font-size:10px;font-weight:700;letter-spacing:1.8px;color:#9fdcf0}
.bd{display:flex;gap:10px;align-items:center}
.tb{width:30px;height:120px;flex:none;overflow:visible}
.if{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.tv{font:900 29px/1 var(--n);color:#f2fdff;text-shadow:0 0 14px var(--k),0 0 2px var(--k)}
.tv small{font-size:12px;font-weight:500;opacity:.7;margin-left:3px}
.ch{font:700 9px/1 var(--n);letter-spacing:1.6px;text-transform:uppercase;color:var(--k);border:1px solid var(--k);background:color-mix(in srgb,var(--k) 14%,transparent);padding:5px 10px;border-radius:20px;box-shadow:0 0 10px color-mix(in srgb,var(--k) 45%,transparent);text-shadow:0 0 6px var(--k)}
.hm{font-size:13px;color:#c9f3ff;gap:6px;flex-wrap:wrap}
.dr{color:#00E5FF;filter:drop-shadow(0 0 3px #00E5FF)}
.hm.hum .dr,.hm.dry .dr{color:var(--wn);filter:drop-shadow(0 0 3px var(--wn))}
.wt{font:700 8.5px/1 var(--n);letter-spacing:1px;text-transform:uppercase;color:var(--wn);border:1px dashed var(--wn);padding:3px 5px;border-radius:4px}
.lq{animation:fl 3s ease-in-out infinite}@keyframes fl{50%{opacity:.75}}`,
industrial:S=>`
ha-card{padding:18px 18px 20px}
.tt{justify-content:center}.tt svg{display:none}
.tt span{position:relative;background:linear-gradient(#f3d77f,#b88a2a);color:#1a1a1a;padding:6px 28px;border:1px solid #111;border-radius:3px;box-shadow:inset 0 1px 0 #fff9,inset 0 -2px 0 #0003,0 2px 0 #000a;font-size:14px;letter-spacing:2.5px;text-transform:uppercase;text-shadow:0 1px 0 #fff6}
.tt span::before,.tt span::after{content:'';position:absolute;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fffa 0 1px,#8a6a1f 2px,#3d2c06 3.5px)}
.tt span::before{left:9px}.tt span::after{right:9px}
.st{background:#1b1c1f;border:1px solid #0b0b0c;border-radius:4px;box-shadow:inset 0 2px 6px #000d,0 1px 0 #ffffff1c}
.k{color:#E0A800;font-size:9px;letter-spacing:1.5px}
.v{color:#ffb000;text-shadow:0 0 6px #ffb00070;font-size:22px;margin:2px 0 1px}
.s{font:700 12px var(--n);color:#d2c6a2}
.bn{height:8px;border-radius:2px;background:linear-gradient(#111,#2a2b2e);box-shadow:inset 0 1px 2px #000,0 1px 0 #ffffff14}
.bn.al{background:repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px);box-shadow:inset 0 0 0 1px #000,0 1px 0 #ffffff14}
.t{background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 5px),linear-gradient(165deg,#65686e,#46494e 55%,#36383c);border:1px solid #18191b;border-radius:5px;box-shadow:inset 0 1px 0 #ffffff30,inset 0 -1px 0 #0006,0 3px 7px #000a;padding:12px 14px}
.t::before{content:'';position:absolute;inset:0;pointer-events:none;background:${HTC_RIV('#b3b7be',1.8,2.8)}}
.nr{padding:0 2px}
.nm{font-size:10.5px;letter-spacing:1px;text-shadow:0 1px 0 #000}
.gg{display:block;width:100%;max-width:150px;margin:0 auto;filter:drop-shadow(0 3px 3px #0009)}
.rd{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:9px 0 8px}
.tv{font:700 24px/1 var(--n);color:#ffb000;background:#111;border:1px solid #000;border-radius:3px;padding:5px 8px 3px;box-shadow:inset 0 2px 5px #000,0 1px 0 #ffffff26;text-shadow:0 0 6px #ffb00080;letter-spacing:-1px}
.ch{font:900 10px/1 "Arial Black",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#fff;background:linear-gradient(color-mix(in srgb,var(--k) 80%,#fff),var(--k) 45%,color-mix(in srgb,var(--k) 75%,#000));padding:6px 8px;border:1px solid #111;border-radius:2px;box-shadow:inset 0 1px 0 #ffffff55,0 2px 0 #000a;text-shadow:0 1px 0 #0009}
.hm{font-size:16px;font-weight:700;color:#f3e7c4;gap:6px;justify-content:space-between}
.dr{color:#7fb8ff}
.wt{font:900 9px/1 "Arial Black",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#111;background:repeating-linear-gradient(-45deg,#111 0 3px,#E0A800 3px 6px) left/10px 100% no-repeat,#E0A800;padding:5px 7px 4px 15px;border:1px solid #111;border-radius:2px}
.nd{animation:wb 3.4s ease-in-out infinite;transform-origin:60px 60px}@keyframes wb{0%,100%{transform:rotate(-.8deg)}50%{transform:rotate(.8deg)}}`,
sport:S=>`
ha-card{padding:16px 16px 28px}
.tt{font-weight:700;font-style:italic;font-size:22px;letter-spacing:1.5px;text-transform:uppercase}
.tt svg{display:none}
.tt::before{content:'';width:22px;height:18px;flex:none;background:linear-gradient(90deg,#FF2A2A 0 5px,transparent 5px 8px,#FF6A00 8px 13px,transparent 13px);transform:skewX(-18deg)}
.st{background:linear-gradient(135deg,#222,#121212);border-left:3px solid #FF2A2A;transform:skewX(-8deg);box-shadow:0 2px 6px #0009;padding:6px 12px 7px}
.st>*{transform:skewX(8deg)}
.k{font-weight:700;font-size:11.5px;letter-spacing:1.5px;color:#9a9a9a}
.v{font-style:italic;font-weight:900;font-size:19px;margin:2px 0 1px}
.s{font-weight:700;font-size:13px;color:#d0d0d0}
.bn{height:4px;background:linear-gradient(90deg,#FF2A2A,#FF6A00 35%,#ffffff26 35.4%,#ffffff08);transform:skewX(-30deg)}
.t{background:repeating-linear-gradient(45deg,#ffffff07 0 3px,transparent 3px 6px),repeating-linear-gradient(-45deg,#00000066 0 3px,transparent 3px 6px),linear-gradient(160deg,#222,#0d0d0d);border:1px solid #2f2f2f;border-radius:8px;box-shadow:inset 0 1px 0 #ffffff14,0 4px 10px #000b;overflow:hidden;padding:10px 12px 11px 15px}
.t::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--k);box-shadow:0 0 10px var(--k)}
.t::after{content:'';position:absolute;right:-8px;top:0;width:52px;height:4px;background:linear-gradient(90deg,#FF2A2A,#FF6A00);transform:skewX(-40deg)}
.nm{font-weight:700;font-size:15px;letter-spacing:1.2px}
.rd{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:9px}
.tv{font:italic 900 28px/1 var(--n);letter-spacing:-.5px;text-shadow:0 0 12px color-mix(in srgb,var(--k) 55%,transparent)}
.tv small{font-size:11px;margin-left:2px;color:#bbb;font-weight:700}
.ch{font:700 12px/1 Rajdhani,"Segoe UI",sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,var(--k),color-mix(in srgb,var(--k) 55%,#000));padding:4px 9px 3px;transform:skewX(-12deg);border-radius:2px;box-shadow:0 0 10px color-mix(in srgb,var(--k) 50%,transparent)}
.ld{display:block;width:100%;height:auto;overflow:visible}
.hm{margin-top:9px;font:700 13px var(--n);gap:7px}
.hb{flex:1;min-width:24px;height:7px;background:#252525;transform:skewX(-20deg);position:relative;border:1px solid #3a3a3a}
.hb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#1e6fff,#4DB8FF);box-shadow:0 0 6px #4DB8FF88}
.hm.hum .hb i,.hm.dry .hb i{background:linear-gradient(90deg,#FF2A2A,#FF6A00);box-shadow:0 0 6px #FF6A0088}
.hb u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#ffffffaa}
.dr{color:#4DB8FF}.hm.hum .dr,.hm.dry .dr{color:var(--wn)}
.wt{font:700 11px/1 Rajdhani,"Segoe UI",sans-serif;letter-spacing:1px;text-transform:uppercase;color:#fff;background:var(--wn);padding:3px 6px 2px;transform:skewX(-12deg)}
.pk{animation:pk 1.2s ease-in-out infinite}@keyframes pk{50%{opacity:.4}}`,
retro:S=>`
ha-card{padding:18px}
.tt{font-size:23px;letter-spacing:.5px}
.tt svg{color:#e76f51;width:22px;height:22px}
.st{background:linear-gradient(#fffaf0,#f6edd6);border:2px solid #c9ccd1;border-radius:14px;box-shadow:inset 0 1px 0 #fff,0 2px 5px #3d2b1f26}
.k{color:#2a9d8f;font-size:10.5px;letter-spacing:1px}
.v{font-weight:400;font-size:22px;margin:2px 0 1px}
.up{color:#e76f51}.dn{color:#3d7ea6}
.bn{height:7px;border-radius:4px;overflow:hidden;background:linear-gradient(#fff,#dfe2e6 35%,#9ea3aa 55%,#c9ccd1 75%,#f4f5f7);box-shadow:0 1px 2px #3d2b1f40}
.bn::after{content:'';position:absolute;top:0;bottom:0;width:70px;left:-70px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:gl 7s ease-in-out infinite}
@keyframes gl{55%,100%{left:100%}}
.t{background:linear-gradient(170deg,#fffaf0,#f3e8cf);border:2px solid #c9ccd1;border-radius:16px;box-shadow:inset 0 1px 0 #fff,inset 0 -3px 6px #3d2b1f12,0 3px 8px #3d2b1f2e}
.nm{font-size:15px;letter-spacing:.3px;text-transform:none}
.bd{display:flex;gap:10px}
.rt{width:31px;height:120px;flex:none;filter:drop-shadow(0 1px 2px #3d2b1f40)}
.if{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:6px}
.tv{font-size:31px;line-height:1}
.tv small{font-size:14px;color:#7a6450;margin-left:2px}
.ch{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#fffaf0;background:var(--k);padding:4px 11px 3px;border-radius:12px;box-shadow:inset 0 1px 0 #ffffff70,inset 0 -2px 0 #00000026,0 1px 2px #3d2b1f50}
.hg{display:flex;align-items:center;gap:6px}
.hy{width:54px;height:54px;flex:none;filter:drop-shadow(0 1px 2px #3d2b1f55)}
.hm{flex-direction:column;align-items:flex-start;gap:4px;font-size:16px}
.dr{color:#3d7ea6}
.wt{font-size:10.5px;color:#fffaf0;background:var(--wn);padding:2px 8px 1px;border-radius:9px;letter-spacing:.5px;box-shadow:inset 0 1px 0 #ffffff60}`
};

class HomeThermometersCard extends HTMLElement {
  static getStubConfig(h){
    const s=(h&&h.states)||{}, ids=Object.keys(s).filter(k=>k.startsWith('sensor.')&&s[k].attributes&&s[k].attributes.device_class==='temperature').slice(0,3);
    return {style:'futuristic',rooms:(ids.length?ids:['sensor.temperature']).map(e=>({temperature:e}))};
  }
  setConfig(c){
    if(!c||!Array.isArray(c.rooms)||!c.rooms.length) throw new Error('rooms is required: a list of rooms, each with a temperature entity');
    c.rooms.forEach((r,i)=>{ if(!r||!r.temperature) throw new Error(`rooms[${i}].temperature is required`); });
    this.c=Object.assign({},HTC_D,c);
    ['temp_min','temp_max','humidity_min','humidity_max','battery_low'].forEach(k=>{ const n=parseFloat(this.c[k]); this.c[k]=isFinite(n)?n:HTC_D[k]; });
    if(!this.shadowRoot){ this.attachShadow({mode:'open'});
      const go=e=>{ const el=e.target.closest&&e.target.closest('[data-e]'); if(!el) return false; const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:el.dataset.e}; this.dispatchEvent(ev); return true; };
      this.shadowRoot.addEventListener('click',go);
      this.shadowRoot.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&go(e)) e.preventDefault(); });
    }
    this._k=null; if(this._h) this.hass=this._h;
  }
  getCardSize(){ return 2+Math.ceil(((this.c&&this.c.rooms.length)||2)/2)*3; }
  getGridOptions(){ return {columns:'full',rows:'auto'}; }
  _n(id){ const s=id&&this._h.states[id]; if(!s) return null; const v=parseFloat(s.state); return isFinite(v)?v:null; }
  _b(id){
    if(!id) return null; const s=this._h.states[id], v=s?String(s.state).toLowerCase():'unavailable';
    if(v==='unavailable'||v==='unknown'||v==='') return {k:v,l:null,lo:false};
    const n=parseFloat(v); if(isFinite(n)) return {k:v,l:htcCl(n/100),lo:n<=this.c.battery_low,tx:Math.round(n)+'%'};
    if(id.startsWith('binary_sensor.')) return {k:v,l:v==='on'?.15:1,lo:v==='on',tx:v==='on'?'low':'ok'};
    const m={high:.95,full:1,ok:.9,normal:.8,good:.9,alta:.95,medium:.55,mid:.55,media:.55,low:.15,bassa:.15,critical:.05,empty:0}[v];
    return {k:v,l:m==null?null:m,lo:['low','bassa','critical','empty'].includes(v),tx:v};
  }
  set hass(h){
    this._h=h; const c=this.c; if(!c) return;
    const rs=c.rooms.map(r=>{ const st=h.states[r.temperature], t=this._n(r.temperature), hu=r.humidity?this._n(r.humidity):null;
      return {e:r.temperature,n:r.name||(st&&st.attributes.friendly_name)||r.temperature,t,hu,hh:!!r.humidity,b:this._b(r.battery),
        s:t==null?'':t<c.temp_min?'c':t>c.temp_max?'w':'o',hs:hu==null?'':hu>c.humidity_max?'hum':hu<c.humidity_min?'dry':''}; });
    const oc=c.outdoor, o=oc&&oc.temperature?{e:oc.temperature,n:oc.name,t:this._n(oc.temperature),hu:oc.humidity?this._n(oc.humidity):null,hh:!!oc.humidity}:null;
    const k=JSON.stringify([rs.map(x=>[x.n,x.t,x.hu,x.b&&x.b.k]),o&&[o.t,o.hu]]);
    if(k===this._k) return; this._k=k; this._draw(rs,o);
  }
  _draw(rs,o){
    const c=this.c, st=HTC_S[c.style]?c.style:'futuristic', S=HTC_S[st], T=HTC_T[c.lang]||HTC_T.it;
    const f=v=>{ if(v==null) return '—'; const s=(Math.round(v*10)/10+0).toFixed(1); return c.lang==='en'?s:s.replace('.',','); };
    const av=rs.filter(x=>x.t!=null), avg=av.length?av.reduce((a,x)=>a+x.t,0)/av.length:null;
    let hi=null, lo=null; av.forEach(x=>{ if(!hi||x.t>hi.t) hi=x; if(!lo||x.t<lo.t) lo=x; });
    const cell=(k,v,s,e)=>`<div class="st"${e?` data-e="${htcEsc(e)}" tabindex="0" role="button"`:''}><span class="k">${k}</span><span class="v">${v}</span>${s!=null?`<span class="s">${s}</span>`:''}</div>`;
    let sts='';
    if(o) sts+=cell(htcEsc(o.n||T.out),f(o.t)+'°',o.hh?`${HTC_DROP}${o.hu==null?'—':Math.round(o.hu)+'%'}`:null,o.e);
    sts+=cell(T.avg,f(avg)+'°',av.length?`${av.filter(x=>x.s==='o').length}/${rs.length} ${T.inr}`:null);
    if(hi) sts+=cell(`<b class="up">▲</b> ${T.hot}`,f(hi.t)+'°',htcEsc(hi.n),hi.e);
    if(lo) sts+=cell(`<b class="dn">▼</b> ${T.cold}`,f(lo.t)+'°',htcEsc(lo.n),lo.e);
    const n=rs.length, m3=n%3;
    const tiles=rs.map((x,i)=>{
      let p=''; if(n%2&&i===n-1) p+=' o2'; if(m3===1&&i===n-1) p+=' a1'; if(m3===2&&i===n-2) p+=' a2'; if(m3===2&&i===n-1) p+=' b2';
      const nm=htcEsc(x.n), ch=x.s?`<span class="ch">${T[x.s]}</span>`:'';
      const hm=x.hh?`<div class="hm ${x.hs}"><span class="hv">${HTC_DROP}${x.hu==null?'—':Math.round(x.hu)+'%'}</span>${st==='sport'?`<span class="hb"><i style="width:${x.hu==null?0:htcCl(x.hu/100)*100}%"></i><u style="left:${c.humidity_min}%"></u><u style="left:${c.humidity_max}%"></u></span>`:''}${x.hs?`<span class="wt">${T[x.hs]}</span>`:''}</div>`:'';
      return `<div class="t k-${x.s||'n'}${p}${x.t==null?' na':''}" data-e="${htcEsc(x.e)}" tabindex="0" role="button" aria-label="${nm}"><div class="nr"><span class="nm">${nm}</span>${x.b?this._bat(x.b,T):''}</div>${this['_'+st](x,S,c,f,ch,hm)}</div>`;
    }).join('');
    const defs=st==='industrial'?'<linearGradient id="hib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a1"/><stop offset=".45" stop-color="#c9a03c"/><stop offset="1" stop-color="#6e5214"/></linearGradient><radialGradient id="hif" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbf6e6"/><stop offset="1" stop-color="#d4c6a0"/></radialGradient>'
      :st==='retro'?'<linearGradient id="hrc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f9fa"/><stop offset=".48" stop-color="#b4b9c0"/><stop offset=".55" stop-color="#959aa2"/><stop offset="1" stop-color="#eceef0"/></linearGradient><linearGradient id="hrm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f454d"/><stop offset=".45" stop-color="#d9dde1"/><stop offset="1" stop-color="#4c525a"/></linearGradient><radialGradient id="hrb" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".6" stop-color="#9aa0a8"/><stop offset="1" stop-color="#555b63"/></radialGradient>':'';
    const title=c.title!=null?c.title:T.title;
    const _cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');this.shadowRoot.innerHTML=`<style>${this._css(S)}${HTC_CSS[st](S)}</style><ha-card class="${st}">${defs?`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`:''}
      <div class="hd">${title?`<div class="tt">${HTC_ICO}<span>${htcEsc(title)}</span></div>`:''}<div class="sts">${sts}</div></div>
      <div class="bn${av.some(x=>x.s!=='o')?' al':''}"></div><div class="wr"><div class="gr">${tiles}</div></div></ha-card>`;_cm.forEach(n=>this.shadowRoot.appendChild(n));
  }
  _css(S){ return `:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;padding:16px;box-sizing:border-box;color:${S.tx};font-family:${S.f};background:${S.bg};border:${S.bd};border-radius:${S.r};box-shadow:${S.sh};
 --acc:${S.acc};--dim:${S.dim};--c:${S.c};--o:${S.o};--w:${S.w};--wn:${S.wn};--lo:${S.lo};--n:${S.n}}
ha-card::before{content:'';position:absolute;inset:0;background:${S.deco};pointer-events:none}
.hd,.bn,.wr{position:relative;z-index:1}
.tt{display:flex;align-items:center;gap:8px;line-height:1.2}.tt svg{width:18px;height:18px;flex:none;color:var(--acc)}
.sts{display:grid;grid-template-columns:repeat(auto-fit,minmax(116px,1fr));gap:8px;margin-top:12px}
.st{position:relative;min-width:0;padding:7px 10px 8px}
.st[data-e],.t{cursor:pointer;-webkit-tap-highlight-color:transparent}
.k,.s{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.k{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--dim)}
.k b{font-weight:400}.up{color:var(--w)}.dn{color:var(--c)}
.v{display:block;font:700 20px/1.15 var(--n);white-space:nowrap}
.s{font-size:12px;color:var(--dim)}.s .dr{width:9px;height:11px;vertical-align:-1px;margin-right:3px}
.bn{margin:14px 0}
.wr{container:htc/inline-size}
.gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.t{grid-column:span 2;position:relative;min-width:0;padding:10px 12px;box-sizing:border-box;outline:none;--k:var(--dim)}
.t.o2{grid-column:2/span 2}
@container htc (min-width:520px){.gr{grid-template-columns:repeat(6,minmax(0,1fr))}.t.o2{grid-column:span 2}.t.a1{grid-column:3/span 2}.t.a2{grid-column:2/span 2}.t.b2{grid-column:4/span 2}}
@container htc (max-width:290px){.gr{grid-template-columns:minmax(0,1fr)}.t,.t.o2{grid-column:auto}}
.t.k-c{--k:var(--c)}.t.k-o{--k:var(--o)}.t.k-w{--k:var(--w)}
.t:focus-visible,.st:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.nr{display:flex;align-items:center;gap:6px;margin-bottom:8px;position:relative}
.nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;letter-spacing:1px;text-transform:uppercase}
.bt{flex:none;width:20px;height:10px;color:var(--dim);opacity:.85}
.bt.lo{color:var(--lo);opacity:1;animation:bp 1.4s ease-in-out infinite}@keyframes bp{50%{opacity:.5}}
.ch{display:inline-block;white-space:nowrap}
.tv{white-space:nowrap}
.hm{display:flex;align-items:center;white-space:nowrap}
.hv{display:inline-flex;align-items:center;gap:4px}
.dr{width:10px;height:13px;flex:none}
.wt{white-space:nowrap}
.na .tv{opacity:.5}`; }
  _bat(b,T){
    const w=b.l==null?0:Math.max(1.2,14.4*b.l);
    return `<svg class="bt${b.lo?' lo':''}" viewBox="0 0 22 11"><title>${T.bat} ${htcEsc(b.tx||b.k)}${b.lo?' — '+T.low:''}</title><rect x=".75" y=".75" width="18" height="9.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="19.6" y="3.4" width="2" height="4.2" rx=".9" fill="currentColor"/>${w?`<rect x="2.6" y="2.6" width="${w.toFixed(1)}" height="5.8" rx="1" fill="currentColor"/>`:''}</svg>`;
  }
  /* futuristic: neon tube thermometer */
  _futuristic(x,S,c,f,ch,hm){
    const y=t=>(106-94*htcPct(t)).toFixed(1), col=x.s?S[x.s]:S.dim; let tk='';
    for(let v=10;v<=30;v++) tk+=`<line x1="23.5" x2="${v%5?26:29}" y1="${y(v)}" y2="${y(v)}"/>`;
    const lq=x.t==null?'':`<g class="lq" style="filter:drop-shadow(0 0 3px ${col}) drop-shadow(0 0 7px ${col}99)"><line x1="15" x2="15" y1="112" y2="${y(x.t)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/><circle cx="15" cy="117" r="8" fill="${col}"/><line x1="15" x2="15" y1="113" y2="${y(x.t)}" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".75"/><circle cx="12.6" cy="114.6" r="2.2" fill="#fff" opacity=".65"/></g>`;
    return `<div class="bd"><svg class="tb" viewBox="0 0 30 132"><g stroke="#00E5FF" stroke-width=".8" opacity=".6">${tk}</g>
      <line x1="5" x2="5" y1="${y(c.temp_max)}" y2="${y(c.temp_min)}" stroke="${S.acc2}" stroke-width="2.2" stroke-linecap="round" style="filter:drop-shadow(0 0 3px ${S.acc2})"/>
      <path d="M9 10A6 6 0 0 1 21 10V107.8A11 11 0 1 1 9 107.8Z" fill="#00E5FF10" stroke="#00E5FF80" stroke-width="1"/>${lq}
      <path d="M11.6 12V102" stroke="#fff" stroke-width="1" opacity=".22" stroke-linecap="round"/></svg>
      <div class="if"><div class="tv">${f(x.t)}<small>°C</small></div>${ch}${hm}</div></div>`;
  }
  /* industrial: brass dial gauge with needle */
  _industrial(x,S,c,f,ch,hm){
    const A=t=>-135+270*htcPct(t), t=x.t; let band='', lit='', tk='', nb='';
    [[10,c.temp_min,S.c],[c.temp_min,c.temp_max,S.o],[c.temp_max,30,S.w]].forEach(([a,b,col])=>{ a=htcCl(a,10,30); b=htcCl(b,10,30);
      band+=`<path d="${htcArc(60,60,40,A(a),A(b))}" stroke="${col}" opacity=".28"/>`;
      if(t!=null&&t>a) lit+=`<path d="${htcArc(60,60,40,A(a),A(Math.min(b,t)))}" stroke="${col}"/>`; });
    for(let v=10;v<=30;v++){ const m=v%5===0, p=htcXY(60,60,46,A(v)), q=htcXY(60,60,m?36.5:41.5,A(v));
      tk+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke-width="${m?1.7:.8}"/>`;
      if(m){ const r=htcXY(60,60,28.5,A(v)); nb+=`<text x="${r[0]}" y="${r[1]}">${v}</text>`; } }
    const na=(t==null?-135:A(t)).toFixed(1);
    return `<svg class="gg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="58.5" fill="#151515"/><circle cx="60" cy="60" r="56.5" fill="url(#hib)"/><circle cx="60" cy="60" r="50" fill="#1e1e1e"/><circle cx="60" cy="60" r="48.3" fill="url(#hif)"/>
      <g fill="none" stroke-width="5">${band}${lit}</g><g stroke="#2a2418">${tk}</g>
      <g font-family="'Courier New',monospace" font-weight="700" font-size="9.5" fill="#2a2418" text-anchor="middle" dominant-baseline="central">${nb}</g>
      <text x="60" y="91" text-anchor="middle" font-family="'Arial Black',Arial,sans-serif" font-size="7.5" fill="#7a6a4a" letter-spacing=".5">°C</text>
      <g style="filter:drop-shadow(1px 2px 1px #0007)"><g transform="rotate(${na} 60 60)"><g class="nd"><path d="M58.2 64L60 15.5L61.8 64Z" fill="#c0161c"/><path d="M58.6 64H61.4L60.7 75H59.3Z" fill="#2a2a2a"/></g></g>
      <circle cx="60" cy="60" r="6.2" fill="url(#hib)" stroke="#3a2a08" stroke-width=".8"/><circle cx="60" cy="60" r="1.8" fill="#222"/></g>
      <path d="M17 58A43 43 0 0 1 88 25A49 49 0 0 0 17 58Z" fill="#fff" opacity=".2"/></svg>
      <div class="rd"><span class="tv">${f(t)}°</span>${ch}</div>${hm}`;
  }
  /* sport: racing LED segment bar gauge */
  _sport(x,S,c,f,ch,hm){
    const t=x.t, on=t==null?0:Math.round(htcPct(t)*20); let g='';
    for(let i=0;i<20;i++){ const m=10.5+i, col=m<c.temp_min?S.c:m>c.temp_max?(m>c.temp_max+3?S.w:S.wn):S.o, X=i*10;
      g+=`<path d="M${X+3} 0h6.4l-3 17H${X}Z" fill="${col}"${i<on?` style="filter:drop-shadow(0 0 2.5px ${col})"${i===on-1?' class="pk"':''}`:' opacity=".14"'}/>`; }
    const xp=v=>((htcCl(v,10,30)-10)*10).toFixed(1);
    const lb=[10,15,20,25,30].map(v=>`<text x="${(v-10)*10}" y="31" text-anchor="${v===10?'start':v===30?'end':'middle'}">${v}</text>`).join('');
    return `<div class="rd"><span class="tv">${f(t)}<small>°C</small></span>${ch}</div>
      <svg class="ld" viewBox="-1 0 202 33">${g}<path d="M${xp(c.temp_min)} 22.5V20H${xp(c.temp_max)}V22.5" fill="none" stroke="${S.o}" stroke-width="1.2" opacity=".9"/><g font-family="Orbitron,monospace" font-size="8.5" font-weight="700" fill="#8d8d8d">${lb}</g></svg>${hm}`;
  }
  /* retro: mercury-glass thermometer + small dial hygrometer */
  _retro(x,S,c,f,ch,hm){
    const y=t=>104-88*htcPct(t), t=x.t; let tk='';
    for(let v=10;v<=30;v++){ const yy=y(v).toFixed(1); tk+=`<line x1="${v%5?8.5:5.5}" x2="12" y1="${yy}" y2="${yy}" stroke-width="${v%5?.5:.9}"/>`; }
    const nb=[10,20,30].map(v=>`<text x="26" y="${y(v).toFixed(1)}">${v}</text>`).join(''), lv=t==null?110:y(t);
    const th=`<svg class="rt" viewBox="0 0 34 132"><rect x="1.2" y="1.2" width="31.6" height="129.6" rx="15.8" fill="#fffaf0" stroke="url(#hrc)" stroke-width="2.4"/>
      <circle cx="17" cy="7.5" r="2.1" fill="url(#hrb)"/><circle cx="17" cy="125" r="2.1" fill="url(#hrb)"/>
      <rect x="13" y="${y(c.temp_max).toFixed(1)}" width="8" height="${Math.max(0,y(c.temp_min)-y(c.temp_max)).toFixed(1)}" fill="${S.o}" opacity=".3"/>
      <g stroke="#3d2b1f">${tk}</g><g font-family="Righteous,'Trebuchet MS',sans-serif" font-size="7.5" fill="#3d2b1f" text-anchor="middle" dominant-baseline="central">${nb}</g>
      <rect x="14" y="12.5" width="6" height="97" rx="3" fill="#fff" stroke="#b8b0a0" stroke-width=".7"/>
      <rect x="15" y="${lv.toFixed(1)}" width="4" height="${(111-lv).toFixed(1)}" fill="url(#hrm)"/>
      <circle cx="17" cy="113" r="7" fill="url(#hrb)" stroke="#7d828a" stroke-width=".6"/><path d="M15 15V105" stroke="#fff" stroke-width=".8" opacity=".9"/></svg>`;
    let hy='';
    if(x.hh){ const A=v=>-120+240*htcCl(v/100), h=x.hu, mn=htcCl(c.humidity_min,0,100), mx=htcCl(c.humidity_max,0,100); let ar='', tk2='';
      [[0,mn,S.wn],[mn,mx,S.o],[mx,100,S.c]].forEach(([a,b,col])=>ar+=`<path d="${htcArc(32,32,20.5,A(a),A(b))}" stroke="${col}"/>`);
      for(let v=0;v<=100;v+=10){ const p=htcXY(32,32,26,A(v)), q=htcXY(32,32,v%50?23.6:22.4,A(v)); tk2+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; }
      hy=`<svg class="hy" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31.5" fill="url(#hrc)"/><circle cx="32" cy="32" r="27" fill="#fffaf0" stroke="#cfc4aa" stroke-width=".6"/>
        <g fill="none" stroke-width="3.4">${ar}</g><g stroke="#3d2b1f" stroke-width=".8">${tk2}</g>
        <text x="32" y="47" text-anchor="middle" font-family="Righteous,'Trebuchet MS',sans-serif" font-size="6.5" fill="#7a6450">%RH</text>
        <g transform="rotate(${(h==null?-120:A(h)).toFixed(1)} 32 32)"><path d="M31.1 35L32 9.5L32.9 35Z" fill="#3d2b1f"/></g>
        <circle cx="32" cy="32" r="3.3" fill="${S.acc2}" stroke="#fffaf0" stroke-width=".9"/><path d="M9 27A24 24 0 0 1 45 11A27 27 0 0 0 9 27Z" fill="#fff" opacity=".55"/></svg>`; }
    return `<div class="bd">${th}<div class="if"><div class="tv">${f(t)}<small>°C</small></div>${ch}${hm?`<div class="hg">${hy}${hm}</div>`:''}</div></div>`;
  }
}
if(!customElements.get('home-thermometers-card')) customElements.define('home-thermometers-card',HomeThermometersCard);
window.customCards=window.customCards||[];
window.customCards.push({type:'home-thermometers-card',name:'Home Thermometers Card',description:'All the room thermometers of the house in one card, with comfort, humidity and battery warnings. Styles: futuristic, industrial, sport, retro'});
console.info(`%c HOME-THERMOMETERS-CARD %c v${HTC_VERSION} `,'color:#020814;background:#00E5FF;font-weight:700','color:#00E5FF;background:#020814');
