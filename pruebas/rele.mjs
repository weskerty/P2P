export const EV=[],SO=new Set(),MAL=[],SOLO={},PASO=[];let id=0;
const VA=(f,e)=>(!f.kinds||f.kinds.includes(e.kind))&&(!f.authors||f.authors.includes(e.pubkey))&&(!f.ids||f.ids.includes(e.id))&&(!f.since||e.created_at>=f.since)&&(!f['#t']||e.tags.some(t=>t[0]==='t'&&f['#t'].includes(t[1])))&&(!f['#p']||e.tags.some(t=>t[0]==='p'&&f['#p'].includes(t[1])));
globalThis.WebSocket=class{
  constructor(u){this.u=u;this.S=new Map();this.i=++id;SO.add(this);setTimeout(()=>{if(MAL.some(m=>u.includes(m)))return this.close();this.a=1;this.onopen?.();},5);}
  da(m){setTimeout(()=>this.a&&this.onmessage?.({data:JSON.stringify(m)}),2);}
  send(t){
    if(!this.a)throw new Error('cerrado');const m=JSON.parse(t);
    if(m[0]==='REQ'){const f=m.slice(2);this.S.set(m[1],f);EV.filter(e=>e.u===this.u&&f.some(x=>VA(x,e.v))).slice(-(f[0].limit||500)).forEach(e=>this.da(['EVENT',m[1],e.v]));this.da(['EOSE',m[1]]);}
    else if(m[0]==='CLOSE')this.S.delete(m[1]);
    else if(m[0]==='EVENT'){const v=m[1],h=this.u.slice(6);PASO.push([h,v.kind]);if(SOLO[h]&&!SOLO[h].includes(v.kind))return this.da(['OK',v.id,false,'blocked']);this.da(['OK',v.id,true,'']);if(v.kind<20000||v.kind>=30000)EV.push({u:this.u,v});for(const s of SO)if(s.a&&s.u===this.u)for(const[k,f]of s.S)if(f.some(x=>VA(x,v)))s.da(['EVENT',k,v]);}
  }
  close(){if(!SO.delete(this))return;this.a=0;setTimeout(()=>this.onclose?.(),1);}
};
globalThis.window=globalThis;globalThis.location=new URL('https://juegos.ejemplo/Prueba/');globalThis.addEventListener??=()=>{};globalThis.removeEventListener??=()=>{};
globalThis.fetch=async()=>new Response('ts='+Date.now()/1e3);
export const ES=ms=>new Promise(r=>setTimeout(r,ms));
let mal=0;export const SI=(n,x)=>{if(!x)mal++;console.log(x?'bien':'MAL ',n);};
export const HASTA=async(f,ms=6000)=>{const t=Date.now();while(Date.now()-t<ms){const v=await f();if(v)return v;await ES(20);}return null;};
export const FIN=()=>{console.log(mal?'MAL '+mal:'todo bien');process.exit(mal?1:0);};
