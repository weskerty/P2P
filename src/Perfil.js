/*! P2P - Copyright (c) 2026 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_R1,SL_PV,SL_NW as NW,SL_T0}from'./Salas.js';
const ME={},IH=/^[0-9a-f]{64}$/,CK=20007,DI=2592000,PM='sign_event:13,sign_event:20007,nip44_encrypt,nip44_decrypt',RB=['relay.nsec.app','relay.primal.net','nos.lol'];
const LG=k=>{try{return ME[k]??localStorage.getItem(k)??'';}catch(e){return ME[k]??'';}},LP=(k,v)=>{ME[k]=v;try{v?localStorage.setItem(k,v):localStorage.removeItem(k);}catch(e){}};
const LJ=k=>{try{const v=JSON.parse(LG(k));return v&&typeof v==='object'?v:{};}catch(e){return{};}};
const HX=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16)),AZ=n=>HX(crypto.getRandomValues(new Uint8Array(n)));
if(typeof addEventListener==='function')addEventListener('storage',e=>{if(!e.key)for(const k in ME)delete ME[k];else delete ME[e.key];});
export const AM_T=(s,n)=>[...String(s??'').replace(/[\s\u200b-\u200f\u202a-\u202e\u2066-\u2069]+/g,' ').trim()].slice(0,n).join('').trim();
export const AM_N=()=>AM_T(LG('pp_n'),24);
const KL=()=>{let k=LG('pp_k');if(!IH.test(k))LP('pp_k',k=AZ(32));return k;};
const CV=(c,d)=>{try{const t=+c.tags.find(t=>t[0]==='expiration')[1],n=NW();return c.kind===CK&&c.content==='p2p:'+d&&t>n&&t<n+DI+86400&&IH.test(c.pubkey)&&N.verifyEvent(c)?c.pubkey:'';}catch(e){return'';}};
export const AM_X=()=>{const x=LJ('pp_x');return x.c&&CV(x.c,N.getPublicKey(UH(KL())))===x.p?x:null;};
export async function AM_Y(){await SL_T0;const n=AM_N();if(!n)return null;const s=UH(KL()),d=N.getPublicKey(s),x=AM_X();return{n,s,d,x,p:x?x.p:d};}
export function AM_G(n){n=AM_T(n,24);if(n){KL();LP('pp_n',n);}}
export const AM_F=(y,j,me)=>{if(!y)return y;const{id,pubkey,created_at,kind,tags,content,sig}=N.finalizeEvent({kind:CK,created_at:NW(),tags:[],content:j+':'+me+':'+y.n},y.s),e={id,pubkey,created_at,kind,tags,content,sig};if(y.x)e.c=y.x.c;return e;};
export function AM_V(e,j,p){
  const c=j+':'+p+':';if(!e||typeof e.content!=='string'||!e.content.startsWith(c)||!IH.test(e.pubkey))return null;
  try{if(e.kind!==CK||!N.verifyEvent(e))return null;const d=e.c?CV(e.c,e.pubkey):e.pubkey;return d?{n:AM_T(e.content.slice(c.length),24)||'anon',p:d}:null;}catch(x){return null;}
}
export const AM_S=p=>Object.hasOwn(LJ('pp_f'),p);
export function AM_C(p,n){if(!IH.test(p))return;const s=LJ('pp_f');if(Object.hasOwn(s,p))delete s[p];else s[p]=AM_T(n,24);LP('pp_f',JSON.stringify(s));}
export const BL_S=p=>LJ('pp_b')[p]?.[0]>NW();
export function BL_C(p,n,q){if(!IH.test(p))return;const s=LJ('pp_b');if(q)delete s[p];else s[p]=[NW()+DI,AM_T(n,24)];LP('pp_b',JSON.stringify(s));}
export const AM_L=()=>Object.entries(LJ('pp_f')).filter(([p])=>IH.test(p)&&!BL_S(p)).map(([p,n])=>({p,n:AM_T(n,24)||'anon'})).sort((a,b)=>a.n.localeCompare(b.n));

export const PE_B=(u,f,ms=5000)=>new Promise(r=>{
  const P=SL_R1(),L=new Map(),Q=new Set(u),z=()=>{clearTimeout(t);P.fin();r([...L.values()]);},t=setTimeout(z,ms);
  P.s('b',u,()=>f,e=>{const k=e.kind+':'+e.pubkey,v=L.get(k);if((v?e.created_at>v.created_at:L.size<600)&&IH.test(e.pubkey)&&N.verifyEvent(e))L.set(k,e);},q=>{Q.delete(q);if(!Q.size)z();});
});
const NM=e=>{try{const j=JSON.parse(e.content);return AM_T(j.display_name||j.name,24);}catch(x){return'';}};
async function IM(p){
  const u=[...SL_PV,'purplepag.es'],l=await PE_B(u,[{kinds:[0,3],authors:[p]}]),n=l.find(e=>e.kind===0&&e.pubkey===p),f=l.find(e=>e.kind===3&&e.pubkey===p);
  if(n&&NM(n))LP('pp_n',NM(n));
  const S=[...new Set((f?.tags||[]).filter(t=>t[0]==='p'&&IH.test(t[1])).map(t=>t[1]))].slice(0,300);if(!S.length)return;
  const q=new Map((await PE_B(u,[{kinds:[0],authors:S}])).map(e=>[e.pubkey,NM(e)])),s=LJ('pp_f');
  S.forEach(p=>{s[p]=q.get(p)||s[p]||'';});LP('pp_f',JSON.stringify(s));
}
const CE=(e,p,q)=>{if(!e||e.pubkey!==p||e.content!==q.content||e.kind!==q.kind||!N.verifyEvent(e))throw new Error('Error Perfil distinto');return e;};
function BK(x,o){
  o=o||{};const P=SL_R1(),k=UH(x.k),me=N.getPublicKey(k),W=new Map();
  P.s('bk',x.u,()=>[{kinds:[24133],'#p':[me],since:NW()-20}],v=>{
    if(x.r&&v.pubkey!==x.r||!IH.test(v.pubkey))return;let d;try{if(!N.verifyEvent(v))return;d=JSON.parse(N.dec(v.content,N.ck(k,v.pubkey)));}catch(e){return;}
    if(!d||typeof d!=='object')return;
    if(!x.r){if(d.result===x.s){x.r=v.pubkey;o.une?.();}return;}
    const f=W.get(d.id);if(!f)return;
    if(d.result==='auth_url'){let u;try{u=new URL(d.error);}catch(e){return;}if(u.protocol==='https:')o.url?.(u.href);return;}
    W.delete(d.id);d.error?f[1](new Error('Error Firma '+AM_T(d.error,60))):f[0](String(d.result));
  });
  return{me,
    q:(method,params)=>new Promise((ok,no)=>{const id=AZ(8);W.set(id,[ok,no]);P.p(N.finalizeEvent({kind:24133,created_at:NW(),tags:[['p',x.r]],content:N.enc(JSON.stringify({id,method,params}),N.ck(k,x.r))},k),x.u,()=>{});setTimeout(()=>{if(W.delete(id))no(new Error('Error Firma sin respuesta'));},90000);}),
    fin:()=>P.fin()};
}
const CT=()=>({kind:CK,created_at:NW(),tags:[['expiration',String(NW()+DI)],['alt','Usar este perfil en los juegos de este navegador por 30 dias']],content:'p2p:'+N.getPublicKey(UH(KL()))});
export async function PE_7(){
  await SL_T0;const w=window.nostr,p=await w.getPublicKey(),q=CT();if(!IH.test(p))throw new Error('Error Perfil');
  const c=CE(await w.signEvent(q),p,q);LP('pp_x',JSON.stringify({t:'07',p,c}));await IM(p).catch(()=>{});if(!AM_N())LP('pp_n','anon');
}
export function PE_46(u,o){
  const x={k:AZ(32),r:'',u:RB,s:AZ(8)};let b=null;o=o||{};
  if(u){
    const m=/^bunker:\/\/([0-9a-f]{64})\?(.+)$/i.exec(u.trim());if(!m)throw new Error('Error Enlace');const q=new URLSearchParams(m[2]);
    x.r=m[1].toLowerCase();x.s=q.get('secret')||'';x.u=q.getAll('relay').filter(r=>/^wss:\/\/[\w.:/-]+$/.test(r)).map(r=>r.slice(6).replace(/\/$/,'')).slice(0,5);if(!x.u.length)throw new Error('Error Enlace');
  }
  const ok=SL_T0.then(()=>new Promise((r,no)=>{
    const E=async()=>{
      if(u)await b.q('connect',[x.r,x.s,PM]);
      const p=await b.q('get_public_key',[]),q=CT();if(!IH.test(p))throw new Error('Error Perfil');
      const c=CE(JSON.parse(await b.q('sign_event',[JSON.stringify(q)])),p,q);LP('pp_x',JSON.stringify({t:'46',p,c,k:x.k,r:x.r,u:x.u}));await IM(p).catch(()=>{});if(!AM_N())LP('pp_n','anon');
    },F=()=>E().then(r,no);
    b=BK(x,{url:o.url,une:F});if(u)F();
  })).finally(()=>b?.fin());
  return{ok,fin:()=>b?.fin(),uri:u?'':'nostrconnect://'+N.getPublicKey(UH(x.k))+'?'+x.u.map(r=>'relay='+encodeURIComponent('wss://'+r)).join('&')+'&secret='+x.s+'&perms='+encodeURIComponent(PM)+'&name='+encodeURIComponent(o.nombre||'P2P')+'&url='+encodeURIComponent(location.origin)};
}
export const PE_S=()=>LP('pp_x','');
export function PE_F(y){
  const x=y.x;
  if(!x)return{p:y.d,sign:async e=>N.finalizeEvent(e,y.s),enc:async(p,t)=>N.enc(t,N.ck(y.s,p)),dec:async(p,t)=>N.dec(t,N.ck(y.s,p)),fin(){}};
  if(x.t==='07'){const w=window.nostr;if(!w?.nip44)throw new Error('Error Extension sin mensajes privados');return{p:x.p,sign:async e=>CE(await w.signEvent(e),x.p,e),enc:(p,t)=>w.nip44.encrypt(p,t),dec:(p,t)=>w.nip44.decrypt(p,t),fin(){}};}
  const b=BK({...x});return{p:x.p,sign:async e=>CE(JSON.parse(await b.q('sign_event',[JSON.stringify(e)])),x.p,e),enc:(p,t)=>b.q('nip44_encrypt',[p,t]),dec:(p,t)=>b.q('nip44_decrypt',[p,t]),fin:b.fin};
}
