import{EV,ES,SI,HASTA,FIN,MAL}from'./rele.mjs';
Object.defineProperty(globalThis,'localStorage',{value:{getItem(){throw new Error('x');},setItem(){throw new Error('x');},removeItem(){throw new Error('x');}},configurable:true});
MAL.push('nos.lol');
const L=n=>import('../1/p2p.js?'+n),A=await L('a'),B=await L('b'),N=A.SL_N,NW=()=>Date.now()/1e3|0,ME='a'.repeat(64),J=x=>JSON.parse(JSON.stringify(x));
const PER=(s,n,c)=>{const l=[N.finalizeEvent({kind:0,created_at:NW(),tags:[],content:JSON.stringify({name:n})},s)];if(c)l.push(N.finalizeEvent({kind:3,created_at:NW(),tags:c.map(p=>['p',p]),content:''},s));for(const v of l)EV.push({u:'wss://relay.damus.io',v});};
{
  SI('sin apodo es invitado',await A.AM_Y()===null);A.AM_G('  Ana\u202e <b>  ');const y=await A.AM_Y();SI('apodo limpio',y.n==='Ana <b>'&&y.p===y.d);
  const e=J((A.AM_F(y,'x',ME)));SI('firma vale',B.AM_V(e,'x',ME)?.p===y.p&&B.AM_V(e,'x',ME).n==='Ana <b>');
  SI('otra sala no vale',!B.AM_V(e,'x','b'.repeat(64)));SI('otro juego no vale',!B.AM_V(e,'y',ME));SI('nombre cambiado no vale',!B.AM_V(J({...e,content:e.content+'z'}),'x',ME));SI('autor cambiado no vale',!B.AM_V(J({...e,pubkey:'c'.repeat(64)}),'x',ME));
  for(const x of[null,1,'x',[],{},{content:'x:'+ME+':a'},{...e,tags:null},{...e,c:{}},{...e,c:e},{...e,c:'x'}])SI('basura '+JSON.stringify(x)?.slice(0,40),!B.AM_V(J(x),'x',ME));
}
{
  const s=N.generateSecretKey(),p=N.getPublicKey(s),am=N.generateSecretKey(),q=N.getPublicKey(am);PER(s,'Nostrero',[q,'malo']);PER(am,'Amiga');let n=0;
  globalThis.nostr={getPublicKey:async()=>p,signEvent:async e=>{n++;return N.finalizeEvent({...e},s);},nip44:{encrypt:async(p,t)=>N.enc(t,N.ck(s,p)),decrypt:async(p,t)=>N.dec(t,N.ck(s,p))}};
  const C=await L('c');await C.PE_7();const y=await C.AM_Y();SI('extension: perfil y apodo',y.p===p&&y.n==='Nostrero'&&y.d!==p);SI('extension: trae a quienes sigue',C.AM_S(q)&&C.AM_L()[0].n==='Amiga'&&C.AM_L().length===1);
  const e=J((C.AM_F(y,'x',ME)));SI('extension: otros la reconocen',B.AM_V(e,'x',ME)?.p===p);SI('extension: firmo una sola vez',n===1);
  const D=await L('d');D.AM_G('Trucho');const t=J((D.AM_F(await D.AM_Y(),'x',ME)));SI('permiso ajeno no vale',!B.AM_V(J({...t,c:e.c}),'x',ME));
  const vie=N.finalizeEvent({kind:20007,created_at:NW(),tags:[['expiration',String(NW()-5)]],content:'p2p:'+t.pubkey},s),lar=N.finalizeEvent({kind:20007,created_at:NW(),tags:[['expiration',String(NW()+9e7)]],content:'p2p:'+t.pubkey},s);SI('permiso vencido no vale',!B.AM_V({...t,c:J((vie))},'x',ME));SI('permiso eterno no vale',!B.AM_V({...t,c:J((lar))},'x',ME));
  const G=[],cb=await C.PV1({llega:m=>G.push(m)}),yb=(B.AM_G('Beto'),await B.AM_Y());SI('mensaje a la extension',await B.AM_I(p,'hola'));SI('llega y dice quien',await HASTA(()=>G.find(m=>m.x==='hola'&&m.p===yb.p&&m.n==='Beto')));
  SI('no se ve quien lo mando',EV.filter(x=>x.v.kind===1059).every(x=>x.v.pubkey!==yb.p&&!x.v.content.includes('hola')));
  const H=[],bb=await B.PV1({llega:m=>H.push(m)});SI('respuesta',await cb.manda(yb.p,'todo bien'));SI('llega la respuesta',await HASTA(()=>H.find(m=>m.x==='todo bien'&&m.p===p&&!m.yo)));SI('copia propia no se repite',G.filter(m=>m.yo).length===0);
  B.BL_C(p,'x');await cb.manda(yb.p,'spam');await ES(400);SI('bloqueado no llega',!H.some(m=>m.x==='spam')&&B.BL_S(p));B.BL_C(p,'',1);SI('desbloqueado',!B.BL_S(p));
  const r={kind:14,created_at:NW(),tags:[['p',yb.p]],content:'falso',pubkey:p},k=N.generateSecretKey(),se=N.finalizeEvent({kind:13,created_at:NW(),tags:[],content:N.enc(JSON.stringify(r),N.ck(k,yb.p))},k),wr=N.finalizeEvent({kind:1059,created_at:NW(),tags:[['p',yb.p]],content:N.enc(JSON.stringify(se),N.ck(k,yb.p))},k);
  const w=new WebSocket('wss://relay.damus.io');await ES(20);w.send(JSON.stringify(['EVENT',wr]));await ES(300);SI('no se puede fingir ser otro',!H.some(m=>m.x==='falso'));
  const I=[],ri=await B.AM_R(m=>I.push(m));await cb.manda(yb.p,'🎮 Te invito a jugar X: https://juegos.ejemplo/Otro/#ABCDEF');SI('invitacion',await HASTA(()=>I[0]?.u==='https://juegos.ejemplo/Otro/#ABCDEF'&&I[0].n==='Nostrero'));
  const E=await L('e');E.AM_G('Malo');await E.AM_I(yb.p,'🎮 Ven: https://malo.ejemplo/#ABCDEF');await E.AM_I(yb.p,'javascript:alert(1)#ABCDEF');await ES(400);SI('invitacion a otra web se ignora',I.length===1);cb.fin();bb.fin();ri.fin();
  const F=await L('f');globalThis.nostr={getPublicKey:async()=>p,signEvent:async e=>N.finalizeEvent({...e},am)};SI('extension que firma con otra cuenta',await F.PE_7().then(()=>0,e=>/distinto/.test(e.message))&&!F.AM_X());delete globalThis.nostr;
}
{
  const M=await L('m'),O=await L('o');M.AM_G('Mara');O.AM_G('Omar');const ym=await M.AM_Y(),yo=await O.AM_Y(),G=[],H=[],X=[];
  const P=O.SL_R1(),cm=await M.PV1({local:1,senal:x=>G.push(x)}),co=await O.PV1({local:1,P,archivos:1,llega:x=>H.push(x),senal:x=>X.push(x)});
  SI('senal sale',await co.senal(ym.p,{k:'q',a:1}));SI('senal llega firmada',await HASTA(()=>G.find(x=>x.p===yo.p&&x.d.k==='q'&&x.d.a===1)));SI('senal no se guarda',!EV.some(x=>x.v.kind===21059));
  const f={u:'https://archivos.ejemplo/a.bin',m:'audio/mp4',k:'a'.repeat(64),v:'b'.repeat(24),x:'c'.repeat(64),s:10};
  SI('archivo sale',await cm.manda(yo.p,'',f));SI('archivo llega',await HASTA(()=>H.find(x=>x.f?.u===f.u&&x.f.k===f.k&&x.f.m===f.m&&x.x==='')));
  await cm.manda(yo.p,'',{...f,u:'javascript:alert(1)'});await cm.manda(yo.p,'hola');SI('texto llega',await HASTA(()=>H.find(x=>x.x==='hola')));SI('archivo con enlace raro no llega',H.length===2);
  co.fin();await ES(50);await cm.senal(yo.p,{k:'f'},600);const c2=await O.PV1({local:1,desde:600,senal:x=>X.push(x)});SI('senal guardada llega al volver',await HASTA(()=>X.find(x=>x.d.k==='f')));
  O.BL_C(ym.p,'x');await cm.senal(yo.p,{k:'z'});await ES(200);SI('senal de bloqueado no llega',!X.some(x=>x.d.k==='z'));cm.fin();c2.fin();P.fin();
}
const FIRMA=(s,o={})=>{
  const b=N.generateSecretKey(),bp=N.getPublicKey(b),w=new WebSocket('wss://relay.primal.net');
  const R=(p,d)=>w.send(JSON.stringify(['EVENT',N.finalizeEvent({kind:24133,created_at:NW(),tags:[['p',p]],content:N.enc(JSON.stringify(d),N.ck(b,p))},b)]));
  w.onopen=()=>w.send(JSON.stringify(['REQ','x',{kinds:[24133],'#p':[bp]}]));
  w.onmessage=m=>{const[k,,v]=JSON.parse(m.data);if(k!=='EVENT')return;const d=JSON.parse(N.dec(v.content,N.ck(b,v.pubkey))),a=d.params;let r;o.l?.push(d.method);
    if(d.method==='connect'){if(a[1]!==o.s)return R(v.pubkey,{id:d.id,error:'no'});r='ack';if(o.url){R(v.pubkey,{id:d.id,result:'auth_url',error:o.url});return setTimeout(()=>R(v.pubkey,{id:d.id,result:'ack'}),200);}}
    else if(d.method==='get_public_key')r=N.getPublicKey(s);else if(d.method==='sign_event')r=JSON.stringify(N.finalizeEvent(JSON.parse(a[0]),s));else if(d.method==='nip44_encrypt')r=N.enc(a[1],N.ck(s,a[0]));else if(d.method==='nip44_decrypt')r=N.dec(a[1],N.ck(s,a[0]));
    R(v.pubkey,{id:d.id,result:r});};
  return{bp,une:u=>{const x=new URL(u);R(x.host||x.pathname.replace(/\//g,''),{id:'1',result:x.searchParams.get('secret')});}};
};
{
  const s=N.generateSecretKey(),p=N.getPublicKey(s),l=[],f=FIRMA(s,{l});PER(s,'Remota');const C=await L('g');await ES(20);const c=C.PE_46('',{nombre:'Juego'});await ES(100);
  const x=FIRMA(N.generateSecretKey());await ES(20);const u=new URL(c.uri);SI('enlace nostrconnect',u.protocol==='nostrconnect:'&&u.searchParams.getAll('relay').length===3&&/^[0-9a-f]{16}$/.test(u.searchParams.get('secret'))&&u.searchParams.get('perms').includes('sign_event:13'));
  f.une(c.uri);await c.ok;const y=await C.AM_Y();SI('app que firma: entra',y.p===p&&y.n==='Remota');SI('app que firma: otros la reconocen',B.AM_V(J((C.AM_F(y,'x',ME))),'x',ME)?.p===p);SI('pidio lo justo',l.join()==='get_public_key,sign_event');
  const G=[],yb=await B.AM_Y(),cb=await C.PV1({llega:m=>G.push(m)});await B.AM_I(p,'por la app');SI('app que firma: recibe',await HASTA(()=>G.find(m=>m.x==='por la app')));const H=[],bb=await B.PV1({llega:m=>H.push(m)});SI('app que firma: manda',await cb.manda(yb.p,'desde la app'));SI('app que firma: llega',await HASTA(()=>H.find(m=>m.x==='desde la app'&&m.p===p)));cb.fin();bb.fin();
  C.PE_S();SI('salir del perfil',!C.AM_X()&&(await C.AM_Y()).p!==p);
}
{
  const s=N.generateSecretKey(),f=FIRMA(s,{s:'abc',url:'https://firma.ejemplo/ok'}),C=await L('h');let url='';await ES(20);await C.PE_46(`bunker://${f.bp}?relay=wss%3A%2F%2Frelay.primal.net&secret=abc`,{url:u=>url=u}).ok;SI('bunker con aprobacion en la web',(await C.AM_Y()).p===N.getPublicKey(s)&&url==='https://firma.ejemplo/ok');
  const D=await L('i');SI('bunker con clave mala',await D.PE_46(`bunker://${f.bp}?relay=wss%3A%2F%2Frelay.primal.net&secret=no`).ok.then(()=>0,e=>/Error Firma/.test(e.message)));for(const u of['bunker://x','https://a','bunker://'+f.bp,'bunker://'+f.bp+'?relay=ws://a'])SI('enlace malo '+u.slice(0,20),(()=>{try{D.PE_46(u);return 0;}catch(e){return e.message==='Error Enlace';}})());
}
FIN();
