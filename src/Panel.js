/*! P2P - Copyright (c) 2026 Weskerty - LaWiskaPY - MIT */
import{AM_T,AM_N,AM_G,AM_L,AM_X,BL_C,PE_7,PE_46,PE_S}from'./Perfil.js';
import{AM_I,AM_R}from'./Chat.js';
const EL=(t,p,s)=>{const e=Object.assign(document.createElement(t),p);if(s)e.style.cssText=s;return e;},TX=t=>EL('p',{textContent:t},'margin:0;font-size:.85rem;opacity:.8'),CO='display:flex;flex-direction:column;gap:10px';
export const SL_U1=c=>location.origin+location.pathname+'#'+c;
export async function SL_Q1(b,u,s){
  const q=EL('div',{},'background:#fff;padding:8px;border-radius:12px;width:fit-content;margin:0 auto;line-height:0');b.replaceChildren(q);
  try{(await import('https://cdn.jsdelivr.net/npm/qr-creator@1/+esm')).default.render({text:u,radius:.4,ecLevel:u.length>120?'L':'M',size:s||150,quiet:2,fill:'#000',background:'#fff'},q);}
  catch(e){q.replaceWith('QR no disponible');}
}
export function AM_P(c,j,cl){
  const d=EL('div',{},CO),q=EL('div'),u=SL_U1(c),k=EL('button',{type:'button',textContent:u},'display:block;margin:0 auto;max-width:100%;background:none;border:none;color:inherit;opacity:.8;font-size:.75rem;text-decoration:underline;word-break:break-all;cursor:pointer');
  k.onclick=async()=>{try{if(matchMedia('(pointer:coarse)').matches&&navigator.share)await navigator.share({title:j,url:u});else{await navigator.clipboard.writeText(u);k.textContent='Copiado al portapapeles';}}catch(e){if(e.name!=='AbortError')k.textContent='Error Portapapeles';}setTimeout(()=>{k.textContent=u;},2000);};
  d.append(q,k);SL_Q1(q,u);
  const l=AM_N()?AM_L():[];if(!l.length){d.append(TX(AM_N()?'Cuando sigas a alguien, aca lo invitas por mensaje privado':'Con un apodo podes invitar por mensaje privado a quienes seguis'));return d;}
  d.append(TX('Invitar por mensaje privado'));
  for(const a of l){
    const f=EL('div',{},'display:flex;align-items:center;gap:8px'),n=EL('span',{textContent:a.n+' #'+a.p.slice(-4)},'flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'),b=EL('button',{type:'button',className:cl||'',textContent:'✉️ Invitar'});
    b.onclick=async()=>{b.disabled=true;b.textContent='Enviando';let k=false;try{k=await AM_I(a.p,'🎮 Te invito a jugar '+j+': '+u);}catch(e){}b.textContent=k?'✅ Enviado':'Error, reintentar';b.disabled=k;};
    f.append(n,b);d.append(f);
  }
  return d;
}
export function PE_P(f,cl,no){
  const d=EL('div',{},CO);let c=null;
  const BT=(t,g)=>EL('button',{type:'button',className:cl||'',textContent:t,onclick:g});
  const VA=async(p,m)=>{m.textContent='Esperando que lo apruebes';try{await p;if(d.isConnected)f();}catch(e){m.textContent=String(e?.message||'').startsWith('Error ')?e.message:'Error Perfil Nostr';}};
  const APP=()=>{
    const q=EL('div'),m=TX('Escanea el codigo con tu app Nostr (Amber, Primal, nsec.app) o abrila aca'),i=EL('input',{placeholder:'O pega un enlace bunker://',autocomplete:'off',spellcheck:false});i.setAttribute('aria-label','Enlace bunker');
    const url=u=>{const a=EL('a',{href:u,target:'_blank',rel:'noopener noreferrer',textContent:'Aprobar en tu app'},'color:inherit');m.replaceChildren(a);};
    const s=()=>{clearInterval(iv);c?.fin();c=null;};s0?.();s0=s;
    c=PE_46('',{url,nombre:no});SL_Q1(q,c.uri,200);const iv=setInterval(()=>{if(!d.isConnected)s();},2000);
    c.ok.then(()=>{s();if(d.isConnected)f();},()=>{});
    const ir=()=>{let n;try{n=PE_46(i.value,{url});}catch(e){m.textContent=e.message;return;}s();VA(n.ok,m);};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ir();};
    d.replaceChildren(TX('Entras con tu perfil sin dar tu clave: firma tu app.'),q,EL('a',{href:c.uri,textContent:'📱 Abrir app Nostr'},'color:inherit;text-align:center'),m,i,BT('Entrar con el enlace',ir),BT('Atras',()=>{s();PI();}));
  };
  let s0=null;
  const PI=()=>{
    const x=AM_X(),i=EL('input',{maxLength:24,placeholder:'Tu apodo',value:AM_N(),autocomplete:'off'}),m=TX(''),ok=()=>{const v=AM_T(i.value,24);if(!v)return i.focus();AM_G(v);f();};i.setAttribute('aria-label','Tu apodo');
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok();};
    d.replaceChildren(i,BT('Guardar',ok),...(x?[TX('🔑 Perfil Nostr conectado #'+x.p.slice(-4)),BT('Salir del perfil Nostr',()=>{PE_S();PI();})]:[TX('Ya tenes perfil Nostr? Entras sin dar tu clave'),...(window.nostr?[BT('🔑 Entrar con la extension',()=>VA(PE_7(),m))]:[]),BT('🔑 Entrar con una app Nostr',APP)]),m);
  };
  PI();return d;
}
export const AM_A=cl=>AM_R(m=>{
  document.getElementById('p2p-av')?.remove();
  const d=EL('div',{id:'p2p-av'},'position:fixed;z-index:2147483000;top:calc(10px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:calc(100vw - 20px);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 14px;border-radius:14px;background:#14202a;color:#fff;border:1px solid rgba(255,255,255,.25);font:15px/1.4 system-ui,sans-serif'),
  B=(t,f,a)=>{const b=EL('button',{type:'button',className:cl||'',textContent:t,onclick:f});if(a)b.setAttribute('aria-label',a);return b;},z=()=>d.remove();
  d.setAttribute('role','status');d.append(EL('span',{textContent:m.n+': '+m.x},'overflow-wrap:anywhere'),B('Entrar',()=>{const a=location.pathname;location.href=m.u;if(new URL(m.u).pathname===a)location.reload();}),B('🚫',()=>{BL_C(m.p,m.n);z();},'Bloquear'),B('✕',z,'Cerrar'));
  document.body.append(d);setTimeout(z,25000);
});
