const F=new Map(),HI='const T={};onmessage=({data:[i,m]})=>{if(m)T[i]=setInterval(()=>postMessage(i),m);else{clearInterval(T[i]);delete T[i];}}';let W=null,n=0;
const CAE=()=>{W?.terminate();W=0;for(const[i,x]of F)x.v??=setInterval(()=>F.get(i)?.f(),x.m);};
export const PU_CADA=(f,m)=>{
  const i=++n,x={f,m};F.set(i,x);
  if(W===null)try{const u=URL.createObjectURL(new Blob([HI],{type:'text/javascript'}));W=new Worker(u);W.onmessage=e=>F.get(e.data)?.f();W.onerror=CAE;setTimeout(()=>URL.revokeObjectURL(u),9000);}catch(e){W=0;}
  if(W)W.postMessage([i,m]);else x.v=setInterval(f,m);return i;
};
export const PU_FIN=i=>{const x=F.get(i);if(!x)return;F.delete(i);if(x.v!=null)clearInterval(x.v);else if(W)W.postMessage([i,0]);};
