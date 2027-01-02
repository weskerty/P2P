# P2P

Salas, busqueda de partidas, voz, amigos, chat privado y perfil Nostr entre navegadores, sin servidor propio. Un solo archivo.

Demo: https://git.cheagana.com/P2P/

```js
import{RD1}from'https://git.cheagana.com/P2P/1/p2p.js';
const R=RD1({j:'mi-juego-1',max:8,entra:p=>{},sale:p=>{},dato:(p,d)=>{}});
await R.jugar();
R.todos({hola:1});
```

- `/1/` trae siempre lo ultimo. Un cambio que rompa los juegos sale en `/2/`; `/1/` no se rompe nunca.
- Version fija o copia propia: `https://cdn.jsdelivr.net/gh/weskerty/P2P@<commit>/1/p2p.js`, o bajar el archivo.
- Usa WebRTC y servidores publicos de Nostr (`SL_PV`). Hora comun: `cloudflare.com/cdn-cgi/trace`. QR: jsDelivr, solo al abrir el panel de invitar.
- Con `Content-Security-Policy`: `connect-src` = `https://www.cloudflare.com/cdn-cgi/trace` + `wss://` de cada servidor de `SL_PV`; `worker-src blob:` (sin eso anda igual, pero en segundo plano el navegador frena los relojes); `script-src https://cdn.jsdelivr.net` para el QR.

## Salas: `R=RD1(o)`

`o`: `j` juego + version (cambia el formato de los mensajes = cambiar `j`), `v` opcional (version para la busqueda publica), `max`, `entra(p)`, `sale(p)`, `dato(p,obj)`, `rapido(p,bytes)`, `sala(codigo)`, `lleno()` (ya salio solo), `conecta(p,c)` (conexion directa, para la voz), `bl(p)` no conectar con ese, `aj(p)` no cuenta para elegir quien manda, `ca()` no anunciarse, `ms` cada cuanto avisa que sigue ahi (30000).

| | |
|---|---|
| `R.jugar()` | entra a una publica con lugar o crea una |
| `R.entrar(cod,publica,crea)` | codigo de 4 a 8 `[A-Z0-9]`; `RD_C(n)` da uno |
| `R.ver(f)` / `R.lista()` | partidas abiertas `{c,n,m}` |
| `R.todos(obj)` `R.a(p,obj)` | llega siempre y en orden |
| `R.rapido(Uint8Array)` | se puede perder: posiciones, 10 a 15 por segundo |
| `R.fija()` | compartio el enlace: no se muda de sala por 3 minutos |
| `R.salir()` `R.fin()` | dejar la sala / terminar |
| `R.yo` `R.sala` `R.host` `R.publica` `R.gente` | `host` = soy el de id menor; `gente` = `[{id,directo,ms}]` |

- `RD_T()`: hora en ms igual en todos. Con ella y el codigo como semilla sale el mismo mundo sin mandarlo.
- Dos que no logran conectarse se hablan por un tercero, menos la voz.
- Lo que llega de otros se valida SIEMPRE: tipo, rango, `Number.isFinite`; texto por `textContent`.

## Voz: `VZ=VZ1({ctx,on,cerca:25,lejos:120})`

`ctx:()=>({c:audioContext,g:salida})`, `conecta:(p,c)=>VZ.une(p,c)`. `await VZ.abre()` (`false` = sin permiso), `VZ.calla()`, `VZ.on`, `VZ.MU` (Set de silenciados), `VZ.habla(p)`, `VZ.lugar(p,dx,dz,giro)` unas 10 veces por segundo (`0,0,0` = parejo), `VZ.lejos(p)`, `VZ.fin()`.

## Perfil y amigos

| | |
|---|---|
| `AM_N()` `AM_G(apodo)` | apodo guardado / guardar |
| `y=await AM_Y()` | `{n,p,...}` o `null` si es invitado |
| `AM_F(y,juego,R.yo)` | firma para mandar a los demas |
| `AM_V(firma,juego,p)` | `{n,p}` verificado o `null`; sin esto el apodo NO vale |
| `AM_S(p)` `AM_C(p,n)` `AM_L()` | lo sigo / seguir o dejar / lista |
| `BL_S(p)` `BL_C(p,n)` `BL_C(p,'',1)` | bloqueado / bloquear 30 dias / quitar |
| `PE_P(listo,claseBoton,nombre)` | panel: apodo o entrar con perfil Nostr |
| `PE_7()` `PE_46(enlace,{url,nombre})` | entrar por extension (NIP-07) o app que firma (NIP-46), sin panel |
| `AM_X()` `PE_S()` | perfil externo o `null` / salir |

- NUNCA se pide la clave. El perfil firma una vez un permiso de 30 dias para la llave de ese navegador; con ella se firma cada sala.
- Al entrar trae el nombre y a quienes sigue; no publica nada en el perfil.
- Todo en `localStorage` (`pp_*`): lo comparten las webs del mismo dominio.

## Chat privado e invitaciones

- `c=await PV1({llega(m),desde})`: `m`=`{id,p,yo,n,x,t}`; `c.manda(p,texto)`, `c.fin()`. NIP-17: lo leen otras apps de Nostr.
- Opciones de `PV1`: `local` (la llave de este navegador aunque haya perfil externo: no pide permiso a la app en cada mensaje), `P` (usar una conexion `SL_R1()` ya abierta), `atras`, `tope`, `archivos` (los recibe en `m.f`), `u` servidores de Nostr en lugar de `SL_PV`, `us` otros solo para las senales que no se guardan (`c.senal(p,obj,segundos,servidores)`).
- Archivos: `c.manda(p,'',{u,m,k,v,x,s})` = enlace, tipo, clave y nonce AES-GCM en hexadecimal, huella y tamano. Subirlo cifrado queda a cargo de la web.
- Senales: `c.senal(p,obj,segundos)` -> `true` si algun servidor la recibio; llegan por `senal({p,d,t})`. Cifradas igual que el chat y firmadas por quien manda. `segundos` 0 = no se guarda (posiciones, timbres); con un numero queda guardada ese tiempo y llega aunque el otro este desconectado.
- `AM_P(codigo,nombre,claseBoton)`: elemento con QR, enlace e invitar a quienes sigo.
- `AM_R(f)`: invitaciones que llegan ahora a esta misma web, `{p,n,x,u}`. Con perfil externo no escucha: llegan a su app. `AM_A(claseBoton)` las escucha y las muestra solo (Entrar, bloquear, cerrar); devuelve `{fin()}` o `null`.
- `PU_CADA(f,ms)` / `PU_FIN(i)`: `setInterval` que no se frena con la pestana oculta.

## Cambiar la libreria

`src/` -> `./armar.sh` -> `1/p2p.js` (se sube armado). `node pruebas/salas.mjs` y `node pruebas/perfil.mjs`. Sin `armar.sh` o con una prueba mal, no se publica. En `/1/`: no sacar ni renombrar funciones, no cambiar el formato de los mensajes ni los servidores de `SL_PV`.

MIT. `src/Noble/` lleva su propia licencia.
