{
const $=q=>document.querySelector(q);
/* ---------- pantallas recreadas de la Guía Administrativa ---------- */
const f=(id,c='')=>`<i id="${id}" class="${c}"></i>`;
const row=(...x)=>`<div class="r">${x.join('')}</div>`;
const lb=s=>`<span>${s}</span>`;
const web=`<div class="w0"><img src="rseh.png" alt="" width="314" height="84"><h3>Reportes y pagos en línea</h3>
<div>Formulario de pago directo automático</div><div>Instrucciones para reportar en línea</div>
<div class="y" id="wi">Reporte iglesia local</div><div class="y" id="wm">Reporte ministerial</div>
<div>Donación general</div><div class="y" id="wd">Diezmos y reportes mensuales</div></div>`;
const kit=(tit,num)=>{
 const top=(menu)=>`<div class="hd">Iglesia de Dios<br>${tit}</div><div class="mn">${menu}</div>`;
 const m0=top('<u>Red de la IDD</u><u>Entrar</u><u>Registrarse</u><u>Ayuda</u>');
 const m1=top('<u>Red de la IDD</u><u id="mr">Reporte</u><u id="mv">Ver reporte</u><u>Información financiera</u><u id="ma">Actualizar información</u><u>Ayuda</u><u>Salir</u>');
 return{m1,
 login:`<div class="k">${m0}<h3>Entrar</h3><div class="c"><u id="noreg">¿No está registrado(a)?</u></div>
 <div class="b" id="lg" style="width:380px;margin:8px auto">${row('<span style="width:130px">Nombre de usuario</span>',f('lu','w'))}${row('<span style="width:130px">Contraseña</span>',f('lp','w'))}<div class="c"><b class="bt" id="le">Entrar</b></div><u>Olvidé la contraseña</u></div></div>`,
 reg:`<div class="k">${m0}<h3>Registrarse</h3><div id="rg" style="width:480px;margin:auto"><div class="b">${row(`<span style="width:220px">${num}:</span>`,f('r1','w'))}${row('<span style="width:220px">Correo electrónico:</span>',f('r2','w'))}</div>
 <div class="b">${row('<span style="width:220px">Nombre de usuario:<br><small>(16 caracteres máximo; sin espacios ni comillas)</small></span>',f('r3','w'))}${row('<span style="width:220px">Entre la Contraseña:<br><small>(use de 6 a 16 caracteres; sin espacios o comillas)</small></span>',f('r4','w'))}${row('<span style="width:220px">Entre la Contraseña Nuevamente:</span>',f('r5','w'))}<div class="c"><b class="bt" id="rs">submit</b></div></div></div></div>`,
 list:`<div class="k">${m1}<h3>Lista de reporte</h3><div class="c">Haga clic sobre Reporte para someter el reporte que le falta.</div>
 <table id="tb"><tr><td>Mes</td><td>Año</td><td>Estado</td><td></td></tr><tr><td>12</td><td>2026</td><td></td><td><b class="bt" id="tr">Reporte</b></td></tr></table></div>`,
 ver:`<div class="k">${m1}</div>`}};
const M=kit('Reporte del/la Ministro','Número Ministerial'),I=kit('Reporte Mensual de la Iglesia','Número de Archivo de la Iglesia');
const cell=(t,id)=>`<div class="r"><span>${t}</span>${f(id)}</div>`;
const S={web,
mlogin:M.login,mreg:M.reg,mlist:M.list,mver:M.ver,ilogin:I.login,ireg:I.reg,ilist:I.list,iver:I.ver,
mconf:`<div class="k">${M.m1}<div class="c" style="margin:18px auto 8px;width:470px"><strong>Si el Estado/Región que Reporta está incorrecto, su estado/región no recibirá su reporte.</strong></div>
<div id="cf" style="width:470px;margin:auto"><div class="b">Usted reporta a <strong>Southeastern Spanish</strong><div class="r"><span>Si está correcto, haga clic en la casilla.</span>${f('cq','q')}</div></div><div class="c"><b class="bt" id="cc">Continuar</b></div></div></div>`,
mform:`<div class="k">${M.m1}
<div class="b" id="f1" style="width:460px">${row(lb('¿Ha cambiado su estado civil<br>desde el último reporte?'),f('e1','o'),'Sí',f('e2','o'),'No')}${row(lb('¿Tiene alguna vocación además de su ministerio?'),f('v1','o'),'Sí',f('v2','o'),'No')}${row(lb('Contexto ministerial:'),f('cx','w s'))}${row(lb('Número de archivo de la iglesia<br>(Sólo el/la pastor/a principal):'),f('na'))}</div>
<div class="b g" id="f2"><div id="g1">${cell('Avivamientos:','a1')}${cell('Servicios especiales:','a2')}${cell('Sermones:','a3')}${cell('Charlas o conferencias:','a4')}${cell('Horas de consejería:','a5')}</div><div id="g2">${cell('Visitas:','a6')}${cell('Otro:','a7')}${cell('Reuniones de evangelismo personal:','a8')}${cell('Clases para obreros:','a9')}${cell('Reuniones de entrenamiento del coro:','a10')}</div><div id="g3">${cell('Convertidos:','a11')}${cell('Restaurados:','a12')}${cell('Santificados:','a13')}${cell('Bautizados con el Espíritu Santo:','a14')}${cell('Bautizados en agua:','a15')}${cell('Miembros añadidos:','a16')}</div></div>
<div class="b" id="f3" style="width:520px">${row(lb('Eventos de entrenamiento/compañerismo ministerial:'),f('d1'))}${row(lb('Educación:'),f('d2'))}</div>
<div class="b" id="f4" style="width:460px">${row(lb('Compensación ministerial: $'),f('p1'))}${row(lb('Gastos ministeriales: $'),f('p2'))}${row(lb('¿Paga sus diezmos?'),f('p3','o'),'Sí',f('p4','o'),'No')}${row(lb('¿Dónde los paga?'),f('p5','w'))}</div>
<div class="b" style="width:520px"><u>Cantidad enviada a la oficina estatal/regional</u>${row(lb('Prima por hospitalización: $'),f('h1'))}${row(lb('Otro:'),f('h2','w'),'$',f('h3'))}</div>
<div class="b" style="width:520px"><u>Cantidad enviada a las oficinas internacionales</u>${row(lb('Programa de beneficios por muerte: $'),f('j1'))}${row(lb('Seguro por accidente: $'),f('j2'))}${row(lb('Cuidado Ministerial: $'),f('j3'))}${row(lb('Entrenamiento de ministros: $'),f('j4'))}${row(lb('Otro:'),f('j5','w'),'$',f('j6'))}</div>
<div id="f5" style="width:460px"><div class="b">Petición de oración/comentarios<br><i id="or" style="width:400px;height:70px;white-space:normal"></i></div><div class="c"><b class="bt" id="ms">someter editar</b></div></div></div>`,
iconf:`<div class="k">${I.m1}<h3>Favor de Verificar que Toda la Información Está Correcta</h3>
<div class="b" style="background:#f2f2f2;width:560px;margin:8px auto" id="iv">Número de Archivo de la Iglesia: 00000<br>Nombre: Iglesia de ejemplo<br>Dirección física de la iglesia<br>Dirección de envíos<br>Tesorero(a)</div>
<div id="ic" style="width:480px;margin:auto;text-align:center"><p style="margin:8px"><b class="bt" id="ix">Si hay información que necesita corrección, haga un clic aquí.</b></p><p style="margin:8px"><b class="bt" id="io">Si toda la información es correcta haga un clic aquí.</b></p></div></div>`,
iform:`<div class="k">${I.m1}<div class="c"><strong>Reporte : 12 2026</strong></div>
<div class="b" id="q1" style="width:460px">${row(lb('Reporte sometido por:'),f('s1','o'),'Tesorero(a)',f('s2','o'),'Pastor(a)',f('s3','o'),'Otro')}<div class="r">Promedio de Discipulado/Evangelismo (Asistencia promedio en la semana, combinando la Esc. Dom., culto semanal, etc.): ${f('t1')}</div><div class="r">Asistencia promedio del discipulado/evangelismo fuera de la iglesia: ${f('t2')}</div>${row(lb('Asistencia promedio los domingos por la mañana:'),f('t3'))}${row(lb('Código del Idioma para el Alcance Étnico:'),f('t4','w s'))}${row(lb('Promedio del Alcance Étnico:'),f('t5'))}</div>
<div class="b" id="q2" style="width:460px"><div class="r">Total Membership Last Month 100</div>${row(lb('Nuevos miembros:'),f('u1'),lb('Miembros transferidos:'),f('u2'))}${row(lb('Miembros excluidos:'),f('u3'),lb('Miembros fallecidos:'),f('u4'))}${row(lb('Miembros transferidos a otra iglesia:'),f('u5'))}${row(lb('Miembros masculinos:'),f('u6'),lb('Miembros femeninos:'),f('u7'))}</div>
<div class="b" id="q3" style="width:460px">${row(lb('Valor estimado de la propiedad: $'),f('x1'),'.00')}${row(lb('Deuda de la propiedad de la iglesia: $'),f('x2'),'.00')}${row(lb('¿Hay alguna cuenta atrasada sin pagar<br>por más de 60 días? (S/N)'),f('x3'))}</div>
<div class="b" id="q4" style="width:460px">${row(lb('Total de diezmos: $'),f('y1'))}${row(lb('Otras entradas: $'),f('y2'))}${row('<b class="bt" id="yc">Calculate Percentage</b>','0.05')}<div class="r">Oficinas Internacionales $ ${f('y3')}</div><div class="r">Oficina Estatal/Regional $ ${f('y4')}</div></div>
<div class="b" style="width:640px"><strong>Finanzas Oficinas Internacionales</strong>${row(f('z1','w s'),'$',f('z2'))}${row(f('z3','w s'),'$',f('z4'))}<strong>Finanzas Oficina Estatal/Regional</strong>${row(lb('Descripción de Pago:'),f('z5','w'),'Cantidad $',f('z6'))}</div>
<div id="q5" style="width:460px"><div class="b">Comentarios:<br><i style="width:400px;height:70px"></i></div><div class="c" style="text-align:left"><b class="bt" id="is">Submit Report</b></div></div></div>`};
/* ---------- pasos. a: [segundo, 'escribe'|'marca'|'clic', elemento, valor]; c: cámara [segundo, elemento] ---------- */
const U={w:'www.sehcog.org/reporte-en-linea',m:'lookup.coghq.org/report/minister',i:'lookup.coghq.org/report/church'};
const nums=(o,t,d)=>Object.entries(o).map(([k,v],i)=>[t+i*d,'escribe',k,String(v)]);
const login=(s,u)=>({s,u,t:'Entre con su cuenta',d:'Escriba su nombre de usuario y su contraseña, y presione “Entrar”. Si no la recuerda, use “Olvidé la contraseña”.',c:[[0,'lg']],a:[[1.6,'escribe','lu','miusuario'],[2.8,'escribe','lp','••••••••']],k:'le'});
const noreg=(s,u)=>({s,u,t:'¿Es su primera vez?',d:'Presione “¿No está registrado(a)?” para crear su cuenta. Si ya tiene una, continúe con el paso 4.',c:[[0,'lg']],k:'noreg'});
const reg=(s,u,q,v)=>({s,u,t:'Cree su cuenta',d:`Escriba ${q}, su correo, un nombre de usuario y una contraseña de 6 a 16 caracteres, sin espacios. Repita la contraseña y presione “submit”.`,c:[[0,'rg']],a:[[1.6,'escribe','r1','00000'],[2.5,'escribe','r2','correo@ejemplo.com'],[3.7,'escribe','r3','miusuario'],[4.7,'escribe','r4','••••••••'],[5.7,'escribe','r5','••••••••']],k:'rs'});
const list=(s,u)=>({s,u,t:'Escoja el mes',d:'Presione “Reporte” al lado del mes que va a informar. Si la lista está vacía, usted está al día.',c:[[0,'tb']],k:'tr'});
const ver=(s,u)=>({s,u,t:'Confirme que se envió',d:'En “Ver reporte” puede revisar los reportes que ya envió. Si cambió su dirección, use “Actualizar información” y avise también a la oficina regional.',c:[[0,'mv']],k:'mv'});
const P={
ministro:{n:'Reporte ministerial',e:[
 {s:'web',u:U.w,t:'Entre a sehcog.org',d:'Vaya a la página “Reportar” y presione “Reporte Ministerial”. Envíe su reporte en los primeros cinco días de cada mes.',c:[[0,'wm']],k:'wm'},
 noreg('mlogin',U.m+'/login.php'),reg('mreg',U.m+'/register.php','su número ministerial'),login('mlogin',U.m+'/login.php'),list('mlist',U.m+'/report.php'),
 {s:'mconf',u:U.m+'/report.php',t:'Confirme su región',d:'Debe decir “Southeastern Spanish”. Marque la casilla y presione “Continuar”. Si la región no es correcta, cámbiela en “Actualizar información”.',c:[[0,'cf']],a:[[2.4,'marca','cq','✓']],k:'cc'},
 {s:'mform',u:U.m+'/report.php',t:'Sus datos ministeriales',d:'Conteste las preguntas y escoja su contexto ministerial. El número de archivo de la iglesia lo llena solo el pastor principal.',c:[[0,'f1']],a:[[2,'marca','e2','●'],[3,'marca','v2','●'],[4,'escribe','cx','(escoja de la lista)'],[5.4,'escribe','na','00000']]},
 {s:'mform',u:U.m+'/report.php',t:'Actividades del mes',d:'Escriba cuántas actividades realizó. No deje casillas en blanco. Los bautizados los reporta solo el pastor, para no duplicar los datos.',c:[[0,'g1'],[4.2,'g2'],[7.4,'g3']],a:[...nums({a1:1,a2:2,a3:6,a4:1,a5:8},1.6,.45),...nums({a6:10,a7:0,a8:3,a9:2,a10:0},5.2,.4),...nums({a11:4,a12:1,a13:2,a14:1,a15:2,a16:3},8.4,.4)]},
 {s:'mform',u:U.m+'/report.php',t:'Compensación y diezmos',d:'Anote su compensación y sus gastos ministeriales del mes, si paga sus diezmos y dónde los paga.',c:[[0,'f4']],a:[[1.8,'escribe','p1','1000'],[2.8,'escribe','p2','200'],[3.8,'marca','p3','●'],[4.6,'escribe','p5','Mi iglesia local']]},
 {s:'mform',u:U.m+'/report.php',t:'Envíe el reporte',d:'Si envía ofrendas o cuotas, anótelas en sus secciones. También puede escribir una petición de oración. Revise todo y presione el botón “someter editar”.',c:[[0,'f5']],a:[[1.8,'escribe','or','Petición de oración']],k:'ms'},
 ver('mver',U.m+'/lookup.php'),
 {s:'web',u:U.w,t:'Haga su pago en línea',d:'El reporte y el pago van por separado. Para pagar, vuelva a sehcog.org y presione “Diezmos y reportes mensuales”.',c:[[0,'wd']],k:'wd'}]},
iglesia:{n:'Iglesia local',e:[
 {s:'web',u:U.w,t:'Entre a sehcog.org',d:'Vaya a la página “Reportar” y presione “Reporte Iglesia Local”. Envíe el reporte en los primeros cinco días de cada mes.',c:[[0,'wi']],k:'wi'},
 noreg('ilogin',U.i+'/login.php'),reg('ireg',U.i+'/register.php','el número de archivo de la iglesia'),login('ilogin',U.i+'/login.php'),list('ilist',U.i+'/report.php'),
 {s:'iconf',u:U.i+'/report.php',t:'Verifique los datos',d:'Revise la dirección de la iglesia y los datos del tesorero. Si todo está correcto, presione el segundo botón. Si no, use el primero para corregir.',c:[[0,'ic']],k:'io'},
 {s:'iform',u:U.i+'/report.php',t:'Asistencia',d:'Indique quién envía el reporte y escriba los promedios de asistencia: discipulado, trabajo fuera del templo y domingos por la mañana.',c:[[0,'q1']],a:[[1.8,'marca','s1','●'],[2.8,'escribe','t1','60'],[3.8,'escribe','t2','15'],[4.8,'escribe','t3','85']]},
 {s:'iform',u:U.i+'/report.php',t:'Membresía',d:'Anote los miembros nuevos, transferidos, excluidos y fallecidos. La suma de hombres y mujeres debe dar el total de miembros, con niños y jóvenes.',c:[[0,'q2']],a:nums({u1:3,u2:1,u3:0,u4:1,u5:1,u6:46,u7:56},1.8,.7)},
 {s:'iform',u:U.i+'/report.php',t:'Propiedad',d:'Escriba el valor y la deuda de la propiedad, y si hay alguna cuenta atrasada por más de 60 días: S para sí, N para no.',c:[[0,'q3']],a:[[1.8,'escribe','x1','250000'],[3,'escribe','x2','80000'],[4.2,'escribe','x3','N']]},
 {s:'iform',u:U.i+'/report.php',t:'Diezmos: 5% y 5%',d:'Escriba el total de diezmos del mes, sin comas, y presione “Calculate Percentage”. Se calcula el 5% internacional y el 5% regional.',c:[[0,'q4']],a:[[1.8,'escribe','y1','4000'],[3,'escribe','y2','500'],[5,'clic','yc'],[5.5,'pone','y3','200.00'],[5.5,'pone','y4','200.00']]},
 {s:'iform',u:U.i+'/report.php',t:'Envíe el reporte',d:'Si envía otras ofrendas, anótelas en sus secciones. Revise todo y presione “Submit Report” al final de la página.',c:[[0,'q5']],k:'is'},
 ver('iver',U.i+'/lookup.php'),
 {s:'web',u:U.w,t:'Haga su pago en línea',d:'Presione “Diezmos y reportes mensuales”. Si la iglesia ya envió el Formulario de Pago Directo, los diezmos se retiran de su cuenta automáticamente.',c:[[0,'wd']],k:'wd'}]}};
/* ---------- motor: pinta el paso i en el segundo t ---------- */
const V=document.body.classList.contains('video');
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const box=id=>{let e=document.getElementById(id),x=0,y=0,w=e.offsetWidth,h=e.offsetHeight;const b=$('#stage').getBoundingClientRect(),s=b.width/720,r=e.getBoundingClientRect();return{x:(r.left-b.left)/s,y:(r.top-b.top)/s,w:r.width/s,h:r.height/s}};
const last=e=>Math.max(0,...(e.a||[]).map(a=>a[0]+(a[1]=='escribe'?.5:0)));
const clickAt=e=>Math.max(last(e)+1.2,e.d.length/(V?15.5:40)+1);
const dur=e=>clickAt(e)+(e.k?1.1:1.2);
let cur='';
const camFor=id=>{const v=$('#cam'),W=v.clientWidth,H=v.clientHeight,b=box(id),m=V?2.1:1.35;
 const s=Math.max(W/720*.8,Math.min(m,W*.9/b.w,H*.8/b.h));const full=720*s;
 let x=W/2-(b.x+b.w/2)*s,y=H*.46-(b.y+b.h/2)*s;
 x=full<=W?(W-full)/2:Math.min(0,Math.max(W-full,x));y=Math.min(0,Math.max(H-$('#stage').offsetHeight*s,y));return{x,y,s}};
const mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,s:a.s+(b.s-a.s)*k});
function paint(p,i,t){
 const E=P[p].e,e=E[i],st=$('#stage');
 if(cur!=e.s){st.innerHTML=S[e.s];cur=e.s}
 st.querySelectorAll('i').forEach(x=>x.textContent='');
 const put=(a,q)=>{const el=document.getElementById(a[2]);if(a[1]=='escribe')el.textContent=a[3].slice(0,Math.ceil(a[3].length*q));else if(a[1]!='clic')el.textContent=q>0?a[3]:''};
 for(let j=0;j<i;j++)if(E[j].s==e.s&&e.s.endsWith('form'))(E[j].a||[]).forEach(a=>put(a,1));
 (e.a||[]).forEach(a=>put(a,Math.max(0,Math.min(1,(t-a[0])/(a[1]=='escribe'?.45:.01)))));
 $('#url').textContent='https://'+e.u;
 const v=$('#cam'),same=i&&E[i-1].s==e.s;st.style.transform='none';
 let from=same?camFor(E[i-1].c.at(-1)[1]):{x:Math.max(0,(v.clientWidth-720*Math.min(1.6,v.clientWidth/720))/2),y:0,s:Math.min(1.6,v.clientWidth/720)},c=from;
 for(const[ct,id]of e.c)c=mix(c,camFor(id),ease((t-ct-.5)/.9));
 /* cursor */
 const pts=[...(e.a||[]).filter(a=>a[1]!='pone').map(a=>[a[0]-.1,a[2]])];if(e.k)pts.push([clickAt(e),e.k]);
 let pos={x:640,y:-c.y/c.s+80},rip=0,ro;
 for(const[pt,id]of pts){const b=box(id),q=ease((t-pt+.65)/.6);pos={x:pos.x+(b.x+b.w*.6-pos.x)*q,y:pos.y+(b.y+b.h*.6-pos.y)*q}}
 for(const[ct,id]of[...(e.a||[]).filter(a=>a[1]=='clic').map(a=>[a[0],a[2]]),...(e.k?[[clickAt(e),e.k]]:[])])if(t>=ct&&t<ct+.6){rip=(t-ct)/.6;ro=box(id)}
 st.style.transform=`translate(${c.x}px,${c.y}px) scale(${c.s})`;
 const C=$('#cur'),R=$('#rip'),G=$('#ring'),off=v.offsetTop;
 C.hidden=!pts.length;C.style.width=(V?52:34)+'px';C.style.transform=`translate(${pos.x*c.s+c.x}px,${pos.y*c.s+c.y+off}px)`;
 R.hidden=!rip;if(rip){R.style.left=(ro.x+ro.w*.6)*c.s+c.x+'px';R.style.top=(ro.y+ro.h*.6)*c.s+c.y+off+'px';R.style.transform=`scale(${.4+rip*1.4})`;R.style.opacity=1-rip}
 const show=e.k&&t>1.3;G.hidden=!show;if(show){st.style.transform='none';const b=box(e.k),m=7;st.style.transform=`translate(${c.x}px,${c.y}px) scale(${c.s})`;
  G.style.left=b.x*c.s+c.x-m+'px';G.style.top=b.y*c.s+c.y+off-m+'px';G.style.width=b.w*c.s+2*m+'px';G.style.height=b.h*c.s+2*m+'px'}
}
const words=(p,i)=>{const e=P[p].e[i];$('#txt h2').textContent=e.t;$('#txt p').textContent=e.d;$('#txt').dataset.n=`${P[p].n}: paso ${i+1} de ${P[p].e.length}`;$('#n').textContent=`Paso ${i+1} de ${P[p].e.length}`};
if(V)window.G={P,paint,words,dur};
else{
 let p,i,t0,raf;
 const loop=()=>{const e=P[p].e[i],end=e.k?clickAt(e)-.05:dur(e),t=matchMedia('(prefers-reduced-motion:reduce)').matches?end:Math.min(end,(performance.now()-t0)/1000);paint(p,i,t);if(t<end)raf=requestAnimationFrame(loop)};
 const go=j=>{cancelAnimationFrame(raf);i=j;words(p,i);const z=i==P[p].e.length-1;$('#prev').disabled=!i;$('#next').textContent=z?'Terminar':'Siguiente';t0=performance.now();loop()};
 const home=()=>{cancelAnimationFrame(raf);$('#tour').hidden=true;$('#home').hidden=false;if(location.hash)history.replaceState(null,'',location.pathname+location.search)};
 const start=x=>{p=x;document.querySelectorAll('video').forEach(v=>v.pause());$('#home').hidden=true;$('#tour').hidden=false;scrollTo(0,0);go(0)};
 const next=()=>i==P[p].e.length-1?home():go(i+1);
 document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.p});
 const route=()=>{const h=location.hash.slice(1);P[h]?start(h):home()};
 addEventListener('hashchange',route);
 $('#next').onclick=next;$('#prev').onclick=()=>go(i-1);$('#out').onclick=home;
 $('#view').onclick=ev=>{const k=P[p].e[i].k;if(!k)return;const r=document.getElementById(k).getBoundingClientRect(),m=14;if(ev.clientX>r.left-m&&ev.clientX<r.right+m&&ev.clientY>r.top-m&&ev.clientY<r.bottom+m)next()};
 addEventListener('keydown',ev=>{if($('#tour').hidden)return;if(ev.key=='ArrowRight')next();if(ev.key=='ArrowLeft'&&i)go(i-1)});
 addEventListener('resize',()=>{if(!$('#tour').hidden){cancelAnimationFrame(raf);loop()}});
 route();
}
}
