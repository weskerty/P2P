/*! P2P - Copyright (c) 2026 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_R1,SL_PV,SL_NW as NW,SL_MS}from'./Salas.js';
import{AM_Y,AM_T,AM_N,BL_S,PE_F,PE_B}from'./Perfil.js';
const IH=/^[0-9a-f]{64}$/,TG=(r,k)=>r.tags.find(t=>Array.isArray(t)&&t[0]===k)?.[1],RP=new Map(),DI=2592000,SN=20007;
const RE=(p,U)=>{const k=p+U;if(!RP.has(k))RP.set(k,PE_B(U,[{kinds:[10050],authors:[p]}],3000).then(l=>[...new Set([...U,...(l[0]?.tags||[]).filter(t=>t[0]==='relay'&&/^wss:\/\/[\w.:/-]+$/.test(t[1])).slice(0,4).map(t=>t[1].slice(6).replace(/\/$/,''))])]));return RP.get(k);};
const AR=r=>{
  const g=k=>String(TG(r,k)??''),f={u:r.content,m:g('file-type').slice(0,80),k:g('decryption-key'),v:g('decryption-nonce'),x:g('x'),s:+g('size')||0};
  return/^https:\/\/[^\s"'<>]{1,400}$/.test(f.u)&&g('encryption-algorithm')==='aes-gcm'&&/^[0-9a-f]{32,64}$/.test(f.k)&&/^[0-9a-f]{24,32}$/.test(f.v)?f:0;
};
export async function PV1(o){
  const y=await AM_Y();if(!y)return null;
  o=o||{};const U=o.u||SL_PV,F=PE_F(o.local?{...y,x:null}:y),P=o.P||SL_R1(),VI=new Set(),ds=NW()-(o.desde||0);
  const GW=async(r,p,s=DI)=>{
    const q={kind:13,created_at:NW()-(Math.random()*172800|0),tags:[],content:await F.enc(p,JSON.stringify(r))},z=await F.sign(q),e=N.generateSecretKey();
    return N.finalizeEvent({kind:s?1059:21059,created_at:NW(),tags:[['p',p],...(s?[['expiration',String(NW()+s)]]:[])],content:N.enc(JSON.stringify(z),N.ck(e,p))},e);
  };
  const IN=async v=>{
    if(VI.has(v.id))return;VI.add(v.id);if(!N.verifyEvent(v))return;
    let s,r;try{s=JSON.parse(await F.dec(v.pubkey,v.content));if(s.kind!==13||!N.verifyEvent(s))return;r=JSON.parse(await F.dec(s.pubkey,s.content));}catch(e){return;}
    if(!r||r.pubkey!==s.pubkey||typeof r.content!=='string'||!Array.isArray(r.tags)||!r.tags.every(Array.isArray)||!(r.created_at>=ds))return;
    const yo=r.pubkey===F.p,p=yo?TG(r,'p'):r.pubkey,id=N.getEventHash(r);if(!IH.test(p||'')||VI.has(id)||BL_S(p))return;
    if(r.kind===SN){
      if(yo||!o.senal||r.content.length>30000||v.kind===21059&&Math.abs(NW()-r.created_at)>60)return;VI.add(id);
      let d;try{d=JSON.parse(r.content);}catch(e){return;}if(d&&typeof d==='object')o.senal({p,d,t:r.created_at});return;
    }
    const f=r.kind===15&&o.archivos?AR(r):0;if(v.kind!==1059||r.kind!==14&&!f||!o.llega)return;VI.add(id);
    o.llega({id,p,yo,n:yo?AM_N():AM_T(TG(r,'n'),24)||'anon',x:f?'':r.content.slice(0,4000),...(f?{f}:{}),t:Math.min(r.created_at,NW())});
  };
  const IL=v=>{IN(v).catch(()=>{});},SF=()=>[{kinds:[21059],'#p':[F.p],since:NW()-60}];
  if(o.llega||o.senal)P.s('pv',U,()=>[{kinds:[1059],'#p':[F.p],since:ds-(o.atras??172800),limit:o.tope||200},...(o.senal&&!o.us?SF():[])],IL);
  if(o.senal&&o.us)P.s('ps',o.us,SF,IL);
  return{p:F.p,
    async manda(p,x,f){
      if(!IH.test(p))return false;
      const t=SL_MS(),r={kind:f?15:14,created_at:t/1000|0,tags:[['p',p],['n',y.n],['ms',String(t%1000|0)],...(f?[['file-type',f.m],['encryption-algorithm','aes-gcm'],['decryption-key',f.k],['decryption-nonce',f.v],['x',f.x],['size',String(f.s)]]:[])],content:f?f.u:String(x).slice(0,4000),pubkey:F.p};r.id=N.getEventHash(r);VI.add(r.id);
      const[v,u]=await Promise.all([GW(r,p),RE(p,U)]),k=await new Promise(z=>P.p(v,u,s=>z(s===1)));
      if(k&&p!==F.p&&!o.sincopia)GW(r,F.p).then(v=>P.p(v,U,()=>{})).catch(()=>{});return k;
    },
    async senal(p,d,s=0,u=s?U:o.us||U){
      if(!IH.test(p))return false;
      const r={kind:SN,created_at:NW(),tags:[['p',p]],content:JSON.stringify(d),pubkey:F.p};r.id=N.getEventHash(r);
      const v=await GW(r,p,s);return new Promise(z=>P.p(v,u,k=>z(k===1)));
    },
    fin(){P.x('pv');P.x('ps');setTimeout(()=>{if(!o.P)P.fin();F.fin();},3000);}
  };
}
export async function AM_I(p,x){const c=await PV1({sincopia:1});if(!c)return false;try{return await c.manda(p,x);}finally{c.fin();}}
export async function AM_R(f){
  const y=await AM_Y();if(!y||y.x)return null;const L=new Map();
  return PV1({desde:900,atras:0,tope:20,llega(m){
    if(m.yo)return;let u;try{u=new URL(/https?:\/\/\S+/.exec(m.x)[0]);}catch(e){return;}
    const t=Date.now();if(u.origin!==location.origin||!/^#[A-Z0-9]{4,8}$/.test(u.hash)||t-(L.get(m.p)||-1e9)<20000)return;L.set(m.p,t);
    f({p:m.p,n:m.n,x:AM_T(m.x.replace(/https?:\/\/\S+/,'').replace(/:\s*$/,''),80),u:u.origin+u.pathname+u.hash});
  }});
}
