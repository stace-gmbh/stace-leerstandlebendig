
(function(){
const rnd=(a,b)=>a+Math.random()*(b-a);const U=p=>(window.MHIMG&&MHIMG[p])||p;
function polyCSS(p){return "polygon("+p.split(" ").map(xy=>{const [x,y]=xy.split(",");return x+"% "+y+"%"}).join(",")+")"}
const S = {
 1:{cx:58,t:"Frau Holle",s:"schüttelt die Betten aus – und über Kettwig fängt es an zu schneien. Wer fleißig ist, wird belohnt; wer faul ist, bekommt Pech ab.",
    parts:[{p:"58.4,25.2 70,25.2 83.4,32 92.6,47.3 98.8,68.6 95.9,87.7 75,90.7 53.4,86.1 44.6,68.6 46.7,53.4 51.7,39.6",o:"62% 30%",a:"m-holle"}],glow:[[9.8,26.7,22]],fx:{type:"feather",x:72,y:50,n:26,spread:40}},
 2:{t:"Der gestiefelte Kater",s:"zieht sich die Stiefel an – gleich geht's los, sein Glück zu machen. Mit Köpfchen kommt man weiter als mit Kraft.",
    parts:[{img:"m/f02_schwanz.png",o:"19.5% 76%",a:"m-tail"}],glow:[[20,21,30,"strong"]]},
 3:{t:"Hans im Glück",s:"lässt den schweren Mühlstein in den Brunnen plumpsen – und fühlt sich so frei wie nie. Glück hängt nicht davon ab, wie viel man besitzt.",
    parts:[{img:"m/f03_stein.png",o:"37.7% 44.5%",a:"m-stone",wrap:"polygon(0 0,100% 0,100% 51%,0 51%)"},{img:"m/f03_hans.png",o:"70% 44%",a:"m-cheer2"}],fx:{type:"splash",x:44,y:50,n:18,delay:1500}},
 4:{t:"Der Wolf und die sieben Geißlein",s:"Das Kleinste hat sich im Uhrkasten versteckt – und lugt vorsichtig heraus. Nicht jedem die Tür öffnen, der freundlich klingt!",
    parts:[{img:"m/f04_pendel.png",o:"71.4% 34.6%",a:"m-pend2",always:1},{img:"m/f04_zwink.png",o:"69% 58%",a:"m-wink"}],shade2:[47,57]},
 5:{t:"Der Froschkönig",s:"wartet auf dem Brunnenrand auf seinen Kuss. Ein Versprechen muss man halten – auch wenn es einem schwerfällt.",
    parts:[{img:"m/f05_frosch.png",o:"37% 59%",a:"m-frog"}],fx:{type:"heart",x:38,y:44,n:5,delay:1800},spark:[56,46]},
 6:{shop:1,t:"Tischlein, deck dich!",s:"Und schon schweben Teller und Krug herbei. Wer ehrlich bleibt, dem wird am Ende aufgetischt.",
    parts:[{img:"m/f06_essen.png",o:"69% 65%",a:"m-magic",d:.2},{img:"m/f06_krug.png",o:"64% 60%",a:"m-magic",d:1.4},{img:"m/f06_teller.png",o:"70% 60%",a:"m-magic",d:2.6}],fx:{type:"spark",x:68,y:58,n:24},steam:[66,60]},
 7:{t:"Hans Guck-in-die-Luft",s:"schaut den Schwalben nach – und tritt mitten ins Wasser. Platsch! Wer nicht schaut, wohin er läuft, wird eben nass.",
    parts:[{img:"m/f07_s1.png",o:"76% 35%",a:"m-swoop"},{img:"m/f07_s2.png",o:"65% 20%",a:"m-swoop2",d:.4},{img:"m/f07_s3.png",o:"69% 20%",a:"m-swoop",d:.8},{img:"m/f07_hans.png",o:"52% 84%",a:"m-guck"}],fx:{type:"splash",x:66,y:77,n:18,delay:1850},bubble:{x:50,y:36,txt:"Huch!",at:1900}},
 8:{t:"Sterntaler",s:"Die Sterne fallen vom Himmel und werden zu blanken Talern. Wer alles verschenkt, was er hat, wird reich beschenkt.",
    fx:{type:"coin",x:50,y:6,n:34,spread:30}},
 9:{t:"Rotkäppchen",s:"„Großmutter, warum hast du so große Ohren?“ – „Damit ich dich besser hören kann!“ Bleib auf dem Weg und trau nicht jedem, der lieb tut.",
    parts:[{img:"m/f09_ol.png",o:"62% 34%",a:"m-ear2"},{img:"m/f09_or.png",o:"80% 37.5%",a:"m-ear2",d:.12}],glow:[[22,23,24]],bubble:{x:42,y:6,txt:"Damit ich dich besser hören kann!",at:1400}},
 10:{t:"Rapunzel",s:"Rapunzel, Rapunzel, lass dein Haar herunter! Liebe findet immer einen Weg – selbst in den höchsten Turm.",
    parts:[{img:"m/f10_blink.jpg",o:"50% 50%",a:"m-blink2"}]},
 11:{t:"Dornröschen",s:"schläft und schläft, während um sie herum die Rosen wachsen. Manches braucht einfach Zeit – und dann blüht es umso schöner.",
    roses:1,zzz:[42,52]},
 12:{t:"Die Bremer Stadtmusikanten",s:"geben ein Ständchen – Kikeriki, Wau, Miau und I-Aah! Gemeinsam sind wir stärker als allein.",
    parts:[{img:"m/f12_tiere.png",o:"47% 100%",a:"m-sing"}],notes:[[60,15],[56,34],[63,50],[67,73]],glow:[[12,28,24],[12,28,10,"strong"],[85,64,22],[85,64,9,"strong"],[11,82,26],[11,82,11,"strong"],[86,87,24],[86,87,10,"strong"]]},
 13:{shop:1,t:"Die Prinzessin auf der Erbse",s:"Zwanzig Matratzen – und trotzdem spürt sie die winzige Erbse. Wahre Feinheit zeigt sich im ganz Kleinen.",
    parts:[{img:"m/f13_turm.png",o:"50% 95%",a:"m-tower2"}]},
 14:{t:"Hänsel und Gretel",s:"„Knusper, knusper, knäuschen, wer knuspert an meinem Häuschen?“ Gemeinsam und mutig findet man auch aus dem dunkelsten Wald.",
    crumbs:[[39,50],[84,50]],glow:[[13,66,34],[13,68,16,"strong"]],bubble:{x:6,y:8,txt:"Knusper, knusper, knäuschen …",at:500}},
 15:{t:"Aschenputtel",s:"„Die guten ins Töpfchen, die schlechten ins Kröpfchen.“ Wer freundlich bleibt, bekommt Hilfe von unerwarteter Seite.",
    parts:[{p:"46,22 68,22 68,41 46,41",o:"57% 40%",a:"m-flapsoft"},{p:"76,24 100,24 100,44 76,44",o:"88% 42%",a:"m-flapsoft",d:.2},{p:"32.4,55.2 36.5,56.8 41.5,60.1 44.1,59.2 46.8,55.5 49.2,52.8 51.1,54.0 52.4,55.9 51.7,59.2 51.1,62.5 54.0,65.4 55.9,67.2 55.0,68.6 51.7,68.7 47.4,68.8 43.8,68.6 40.8,66.2 38.2,65.4 38.1,63.2 35.9,59.9 32.8,56.7",o:"45% 62%",a:"m-flapsoft",d:.1}],fx:{type:"lentil",x:38,y:72,n:18},glow:[[10,74,22]]},
 16:{t:"Das hässliche Entlein",s:"In der Pfütze sieht es plötzlich, wer es wirklich ist: ein Schwan. Jeder findet seinen Platz – genau so, wie er ist.",
    parts:[{img:"m/f16_kopf.png",o:"45% 46%",a:"m-sad"}]},
 17:{t:"Schneewittchen",s:"„Spieglein, Spieglein an der Wand, wer ist die Schönste im ganzen Land?“ Neid macht hässlich – von innen heraus.",
    parts:[{m:"radial-gradient(ellipse 8% 5.2% at 47.7% 25.2%, #000 72%, transparent 100%)",o:"47.7% 25.2%",a:"m-pulse"}],bubble:{x:52,y:3,txt:"Spieglein, Spieglein an der Wand …",at:700}},
 18:{shop:1,t:"Der Lebkuchenmann",s:"springt aus dem Ofen und haut ab: „Lauf, so schnell du kannst – mich kriegst du nicht!“ Wer zu übermütig ist, wird am Ende doch erwischt.",
    parts:[{img:"m/f18_l2.png",o:"30% 58%",a:"m-gb1"},{img:"m/f18_l1.png",o:"51% 70%",a:"m-gb2"}],dur:7900,fx:{type:"flour",x:52,y:66,n:12},glow:[[22,36,26]]},
 19:{t:"Schneeweißchen und Rosenrot",s:"schneiden dem grantigen Männchen den Bart aus dem Baumstamm. Hilfsbereit bleiben – auch wenn sich keiner bedankt.",
    parts:[{img:"m/f19_zwerg.png",o:"46% 74%",a:"m-stomp"},{img:"m/f19_schere.png",o:"70% 59%",a:"m-snip2",d:.3}],bubble:{x:30,y:22,txt:"Mein schöner Bart!",at:1500}},
 20:{t:"Rumpelstilzchen",s:"tanzt ums Feuer und singt sein Geheimnis in die Nacht. Wer zu laut prahlt, verrät sich am Ende selbst.",
    parts:[{img:"m/f20_figur.png",o:"34% 80%",a:"m-dance2"}],fx:{type:"spark",x:76,y:76,n:22},glow:[[76,74,40]],bubble:{x:4,y:6,txt:"Ach, wie gut, dass niemand weiß …",at:600}},
 21:{shop:1,t:"Des Kaisers neue Kleider",s:"Alle loben das prächtige Gewand – bis ein Kind ruft: „Der hat ja gar nichts an!“ Es braucht Mut, die Wahrheit auszusprechen.",
    parts:[{img:"m/f21_kaiser.png",o:"51% 78%",a:"m-strut"},{img:"m/f21_kind.png",o:"75% 96%",a:"m-bounce"}],bubble:{x:66,y:38,txt:"Der hat ja gar nichts an!",at:1000}},
 22:{t:"Das tapfere Schneiderlein",s:"Klatsch – sieben Fliegen auf einen Streich! Wer an sich glaubt, traut sich auch Großes zu.",
    parts:[{img:"m/f22_hand.png",o:"45% 80%",a:"m-cloth"},{img:"m/f22_f1.png",o:"17% 77.6%",a:"m-fly2"},{img:"m/f22_f2.png",o:"39.5% 91.5%",a:"m-fly2",d:.15},{img:"m/f22_f3.png",o:"80.5% 90.8%",a:"m-fly2",d:.3}]},
 23:{shop:1,t:"Der Hase und der Igel",s:"Der Hase rennt und rennt – doch der Igel ist schon da. Hochmut kommt vor dem Fall.",
    parts:[{img:"m/f23_hase.png",o:"40% 89%",a:"m-dash"}],bubble:{x:52,y:30,txt:"Ich bin schon da!",at:2300}},
 24:{shop:1,t:"Die Schneekönigin",s:"In ihrem Eispalast wachsen Eisblumen an den Fenstern. Wärme und Freundschaft tauen jedes Eis.",
    fx:{type:"ice",x:50,y:-2,n:80,spread:100},snowfloor:1,frost:[[74,40,22],[12,40,18],[45,30,14],[92,48,14]]}
};
const ROSES=[[5,12],[8,25],[4,38],[9,52],[5,66],[8,80],[12,9],[22,5],[34,4],[48,4],[62,4],[75,6],[86,9],[92,20],[95,33],[90,45],[94,58],[91,72],[95,86],[30,22],[70,22],[24,38],[76,36]];
function particle(fx,type,x,y,i,d){
  const e=document.createElement('div');e.className='mpt';let html='',dur=rnd(1.8,3),dx=0,dy=0,rot=0,size=1;
  const sp=(d.fx&&d.fx.spread)||10;
  const sx=x+rnd(-sp/2,sp/2), sy=y+rnd(-3,3);
  switch(type){
    case'feather':html='<svg width="14" height="7" viewBox="0 0 14 7"><ellipse cx="7" cy="3.5" rx="7" ry="3" fill="#fff"/></svg>';dx=rnd(-40,25);dy=rnd(20,60);rot=rnd(-200,200);dur=rnd(2.5,4);break;
    case'coin':html=Math.random()<.35?'<span style="color:#fff3a0;font-size:14px;text-shadow:0 0 6px #ffd54a">★</span>':'<svg width="11" height="11"><circle cx="5.5" cy="5.5" r="5" fill="#f2c23c" stroke="#a87a10"/></svg>';dx=rnd(-4,4);dy=rnd(85,110);rot=rnd(-180,180);dur=rnd(2,3.2);break;
    case'splash':html='<svg width="8" height="8"><circle cx="4" cy="4" r="3.5" fill="#cfe9ff" fill-opacity=".9"/></svg>';dx=rnd(-14,14);dy=rnd(-16,-4);dur=rnd(.7,1.1);break;
    case'heart':html='<span style="color:#ff6f86;font-size:16px">♥</span>';dx=rnd(-6,6);dy=rnd(-25,-14);dur=rnd(2,2.8);break;
    case'spark':html='<svg width="7" height="7"><circle cx="3.5" cy="3.5" r="2.5" fill="#fff3b0"/></svg>';dx=rnd(-12,12);dy=rnd(-22,-6);dur=rnd(1.2,2.4);break;
    case'note':html=`<span style="color:#fff4d6;font-size:${rnd(13,19)|0}px">${Math.random()<.5?'♪':'♫'}</span>`;dx=rnd(-10,10);dy=rnd(-22,-10);dur=rnd(1.8,2.8);break;
    case'rose':html='<svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="#f2a3b5" stroke="#c76a83"/><circle cx="6" cy="6" r="2" fill="#c76a83"/></svg>';dx=0;dy=0;dur=rnd(2.5,4);size=0;break;
    case'crumb':html='<svg width="6" height="5"><rect width="6" height="5" rx="1" fill="#a8683a"/></svg>';dx=rnd(-6,4);dy=rnd(25,45);rot=rnd(-300,300);dur=rnd(1,1.6);break;
    case'lentil':html='<svg width="5" height="4"><ellipse cx="2.5" cy="2" rx="2.5" ry="1.8" fill="#b58a3a"/></svg>';dx=rnd(-3,3);dy=rnd(-10,-4);dur=rnd(.6,1);break;
    case'ice':html=Math.random()<.5?'<span style="color:#eef8ff;font-size:'+(rnd(9,15)|0)+'px;text-shadow:0 0 6px #fff">❄</span>':'<svg width="6" height="6"><circle cx="3" cy="3" r="2.6" fill="#fff"/></svg>';dx=rnd(-10,10);dy=rnd(95,120);rot=rnd(-120,120);dur=rnd(3.5,5);break;
    case'flour':html='<svg width="10" height="10"><circle cx="5" cy="5" r="4.5" fill="#fff" fill-opacity=".7"/></svg>';dx=rnd(-10,10);dy=rnd(-10,-3);dur=rnd(.9,1.5);break;
  }
  e.innerHTML=html;e.style.left=sx+'%';e.style.top=sy+'%';fx.append(e);
  const delay=(d.fx&&d.fx.delay||0)+i*rnd(40,130);
  const anim= type==='rose'
   ? e.animate([{transform:'scale(0)',opacity:0},{transform:'scale(1.2)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.8},{transform:'scale(1)',opacity:0}],{duration:dur*1000,delay,fill:'both',easing:'ease-out'})
   : e.animate([{transform:'translate(0,0) rotate(0)',opacity:0},{opacity:1,offset:.1},{transform:`translate(${dx*3}px,${dy*3}px) rotate(${rot}deg)`,opacity:0}],{duration:dur*1000,delay,fill:'both',easing:type==='splash'||type==='lentil'?'cubic-bezier(.2,.8,.5,1)':'ease-in'});
  anim.onfinish=()=>e.remove();
}

// Effekte außerhalb der Fenster (Koordinaten in % des Bildes, Bewegung in px bei 240 px Fensterbreite)
function opart(host,x,y,o,i){const e=document.createElement('div');e.className='mpt';e.innerHTML=o.html();
  e.style.left=(x+rnd(-(o.sp||0)/2,(o.sp||0)/2))+'%';e.style.top=(y+rnd(-1,1))+'%';host.append(e);
  const dx=rnd(...o.dx),dy=rnd(...o.dy),dur=rnd(...o.dur)*1000,rot=o.rot?rnd(-o.rot,o.rot):0;
  e.animate([{transform:'translate(0,0) rotate(0)',opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.75},{transform:`translate(${dx}px,${dy}px) rotate(${rot}deg)`,opacity:0}],
    {duration:dur,delay:(o.delay||0)+i*(o.gap||120)+rnd(0,120),fill:'both',easing:o.ease||'cubic-bezier(.4,0,.8,.6)'}).onfinish=()=>e.remove()}
const FEATHER=()=>'<svg width="14" height="7" viewBox="0 0 14 7"><ellipse cx="7" cy="3.5" rx="7" ry="3" fill="#fff"/></svg>';
const STAR=()=>Math.random()<.5?'<span style="color:#fff3a0;font-size:15px;text-shadow:0 0 8px #ffd54a">★</span>':'<svg width="11" height="11"><circle cx="5.5" cy="5.5" r="5" fill="#f2c23c" stroke="#a87a10"/></svg>';
const CRUMB=()=>'<svg width="7" height="6"><rect width="7" height="6" rx="1.5" fill="#a8683a"/></svg>';
const SNOW=()=>`<svg width="7" height="7"><circle cx="3.5" cy="3.5" r="${rnd(1.6,3.2).toFixed(1)}" fill="#fff"/></svg>`;
const NOTE=()=>`<span style="color:#fff1cc;text-shadow:0 0 6px rgba(255,200,90,.9);font-size:${rnd(15,21)|0}px">${Math.random()<.5?'♪':'♫'}</span>`;
const OUT={
 1:o=>{for(let i=0;i<16;i++)opart(o,rnd(35,90),96,{html:FEATHER,dx:[-60,40],dy:[160,340],dur:[3,4.6],rot:260,delay:700,gap:170},i)},
 8:o=>{for(let i=0;i<18;i++)opart(o,rnd(25,75),96,{html:STAR,dx:[-20,20],dy:[220,420],dur:[2.4,3.6],rot:200,delay:900,gap:140},i)},
 12:o=>{[[60,15],[56,34],[63,50],[67,73]].forEach(([x,y],k)=>{for(let i=0;i<3;i++)opart(o,x+3,y,{html:NOTE,dx:[110,200],dy:[-90,-20],dur:[2.4,3.4],rot:25,delay:500+k*300,gap:650,ease:'cubic-bezier(.3,.2,.4,1)'},i)})},
 14:o=>{[[39,52],[84,52]].forEach(([x,y],k)=>{for(let i=0;i<8;i++)opart(o,x+rnd(-4,4),97,{html:CRUMB,dx:[-15,15],dy:[90,220],dur:[1.4,2.2],rot:300,delay:900+k*500,gap:420},i)})},
 18:o=>{for(let i=0;i<14;i++)opart(o,rnd(38,62),78,{html:CRUMB,dx:[-20,20],dy:[90,170],dur:[1.3,2],rot:300,delay:3200,gap:260},i)},
 24:o=>{for(let i=0;i<26;i++)opart(o,rnd(5,95),98.5,{html:SNOW,dx:[-12,12],dy:[25,110],dur:[1.6,2.8],delay:1800,gap:150},i)},
 10:(o,w)=>{const z=w.querySelector('.mzopf');if(!z)return;
   z.animate([{transform:'translate3d(0,-101%,0)'},{transform:'translate3d(0,0,0)',offset:.36},{transform:'translate3d(0,0,0)',offset:.78},{transform:'translate3d(0,-101%,0)'}],{duration:8200,delay:400,fill:'both',easing:'cubic-bezier(.42,0,.58,1)'})}
};
const DUR={10:8800};
// Aufbau über den Fenstern des Hauses
const svg=document.getElementById('house'),stage=document.getElementById('stage');
const layer=document.createElement('div');layer.id='mhl';svg.after(layer);
const W=240,K=60/W,win={};
const SWAP={12:17,17:12},KEY=n=>SWAP[n]||n,S2={};for(let i=1;i<=24;i++)S2[i]=S[KEY(i)];
document.querySelectorAll('#rooms .w').forEach(room=>{const n=+room.dataset.n,g=room.firstElementChild,r=g&&g.querySelector('rect');if(!g||!r||!S[n])return;
  const hit=document.querySelector(`.hit[data-n="${n}"]`);if(!hit)return;
  const P=[...hit.points].map(p=>[p.x,p.y]).sort((a,b)=>a[0]-b[0]),L=P.slice(0,2).sort((a,b)=>a[1]-b[1]),R=P.slice(2).sort((a,b)=>a[1]-b[1]);
  const lh=+r.getAttribute('height'),TL=L[0],BL=L[1],TR=R[0],H=W*Math.hypot(BL[0]-TL[0],BL[1]-TL[1])/Math.hypot(TR[0]-TL[0],TR[1]-TL[1]);
  const G=g.transform.baseVal.consolidate().matrix,gp=(x,y)=>[G.a*x+G.c*y+G.e,G.b*x+G.d*y+G.f],T=0.5,mix=(p,q)=>[p[0]+(q[0]-p[0])*T,p[1]];
  const tl=mix(TL,gp(0,0)),tr=mix(TR,gp(60,0)),bl=mix(BL,gp(0,lh));
  const Q={a:(tr[0]-tl[0])/W,b:(tr[1]-tl[1])/W,c:(bl[0]-tl[0])/H,d:(bl[1]-tl[1])/H,e:tl[0],f:tl[1]},d=S[KEY(n)];
  const w=document.createElement('div');w.className='mh mwin';w.dataset.n=n;Object.assign(w.style,{width:W+'px',height:H+'px'});
  const clip=document.createElement('div');clip.className='mclip';w.append(clip);
  const pic=document.createElement('div');pic.className='mpic';clip.append(pic);
  const src=`m/f${String(KEY(n)).padStart(2,'0')}.jpg`;const img=document.createElement('img');img.src=U(src);img.alt='';pic.append(img);
  (d.parts||[]).forEach(pt=>{let host=pic;if(pt.wrap){host=document.createElement('div');Object.assign(host.style,{position:'absolute',inset:0,clipPath:pt.wrap,webkitClipPath:pt.wrap});pic.append(host)}
    const l=document.createElement('div');l.className='mlayer '+(pt.always?pt.a:'');l.dataset.a=pt.a;l.style.backgroundImage=`url(${U(pt.img||src)})`;
    if(!pt.img){if(pt.m){l.style.webkitMaskImage=pt.m;l.style.maskImage=pt.m}else{const c=pt.c||polyCSS(pt.p);l.style.clipPath=c;l.style.webkitClipPath=c}}
    l.style.transformOrigin=pt.o;if(pt.d)l.style.animationDelay=pt.d+'s';host.append(l)});
  (d.glow||[]).forEach(([x,y,r,k])=>{const gl=document.createElement('div');gl.className='mglow'+(k?' '+k:'');Object.assign(gl.style,{left:(x-r/2)+'%',top:`calc(${y}% - ${r/2}%)`,width:r+'%',aspectRatio:'1'});gl.style.animationDelay=rnd(0,1)+'s';pic.append(gl)});
  const fx=document.createElement('div');fx.className='mfx';pic.append(fx);
  if(d.bubble){const bb=document.createElement('div');bb.className='mbub';bb.textContent=d.bubble.txt;bb.style.left=d.bubble.x+'%';bb.style.top=d.bubble.y+'%';pic.append(bb)}
  const out=document.createElement('div');out.className='mpico';w.append(out);
  if(KEY(n)===10){const zw=document.createElement('div');zw.className='mzopfw';Object.assign(zw.style,{position:'absolute',left:(296/720*100)+'%',top:'100%',width:(104/720*100)+'%',overflow:'hidden'});const z=document.createElement('img');z.className='mzopf';z.src=U('m/f10_zopf.png');z.alt='';Object.assign(z.style,{transform:'translate3d(0,-101%,0)',willChange:'transform',backfaceVisibility:'hidden'});zw.append(z);out.append(zw)}
  const CROP={1:[12,99]},cr=CROP[KEY(n)];const fit=(HH)=>{HH=+HH||H;const pw=cr?W*100/(cr[1]-cr[0]):W;const st={width:pw+'px',height:HH+'px',left:(cr?-pw*cr[0]/100:0)+'px',top:'0px'};Object.assign(pic.style,st);Object.assign(out.style,st)};
  img.onload=()=>fit();if(img.complete)fit();
  layer.append(w);win[n]={w,g,room,pic,fx,out,d,Q,H,fit,img,cr}});
function place(){const sr=stage.getBoundingClientRect(),vr=svg.getBoundingClientRect(),vb=(svg.getAttribute('viewBox')||'0 0 1 1').split(/[\s,]+/).map(Number);
  const s=Math.min(vr.width/vb[2],vr.height/vb[3]),tx=vr.left-sr.left+(vr.width-vb[2]*s)/2-vb[0]*s,ty=vr.top-sr.top+(vr.height-vb[3]*s)/2-vb[1]*s;
  for(const n in win){const o=win[n];const open=o.room.classList.contains('open');o.w.style.display=open?'':'none';if(!open||o.flat)continue;
    const m=o.Q;
    o.w.style.transform=`matrix(${m.a*s},${m.b*s},${m.c*s},${m.d*s},${m.e*s+tx},${m.f*s+ty})`}}
new MutationObserver(place).observe(svg,{attributes:true,attributeFilter:['viewBox']});
document.querySelectorAll('#rooms .w').forEach(r=>new MutationObserver(place).observe(r,{attributes:true,attributeFilter:['class']}));
addEventListener('resize',()=>requestAnimationFrame(place));new ResizeObserver(()=>requestAnimationFrame(place)).observe(stage);
requestAnimationFrame(place);setTimeout(place,300);setTimeout(place,1200);

// Projektion: Fenster unverzerrt und gerade als Bild zeigen
function flat(n,cx,cy,h){const o=win[n];if(!o||!o.img.naturalWidth)return false;const r=o.img.naturalHeight/o.img.naturalWidth*(o.cr?(o.cr[1]-o.cr[0])/100:1),Hn=W*r,s=h/Hn;
  o.flat=true;o.w.style.zIndex=5;o.w.style.transition='transform 1.1s cubic-bezier(.45,0,.55,1),height 1.1s cubic-bezier(.45,0,.55,1)';
  o.w.style.height=Hn+'px';o.fit(Hn);o.pic.style.transition=o.w.style.transition.replace(/transform/,'height');
  o.w.style.transform=`matrix(${s},0,0,${s},${cx-W*s/2},${cy-h/2})`;return true}
function unflat(n){const o=win[n];if(!o||!o.flat)return;o.flat=false;o.w.style.height=o.H+'px';o.fit(o.H);place();
  setTimeout(()=>{o.w.style.transition='';o.pic.style.transition='';o.w.style.zIndex=''},1200)}
const timers={};
function play(n){const o=win[n];if(!o)return;const d=o.d,pic=o.pic,fx=o.fx,c=o.w;
  pic.classList.remove('mplay');void pic.offsetWidth;pic.classList.add('mplay');
  pic.querySelectorAll('.mlayer').forEach(l=>{if(!l.classList.contains(l.dataset.a))l.classList.add(l.dataset.a)});
  clearTimeout(timers[n]);timers[n]=setTimeout(()=>{pic.classList.remove('mplay');pic.querySelectorAll('.mlayer').forEach(l=>{const a=(d.parts||[]).find(p=>p.a===l.dataset.a);if(!a||!a.always)l.classList.remove(l.dataset.a)})},Math.max(d.dur||5200,DUR[KEY(n)]||0));
  if(d.fx)for(let i=0;i<d.fx.n;i++)particle(fx,d.fx.type,d.fx.x,d.fx.y,i,d);
  if(d.bubble){const b=pic.querySelector('.mbub');setTimeout(()=>b.classList.add('on'),d.bubble.at);setTimeout(()=>b.classList.remove('on'),d.bubble.at+2600)}
  if(d.steam)for(let i=0;i<8;i++)particle(fx,'flour',d.steam[0],d.steam[1],i,{fx:{spread:6}});
  if(d.spark){const s={fx:{spread:4}};for(let i=0;i<8;i++)particle(fx,'spark',d.spark[0],d.spark[1],i,s)}
  if(d.snowfloor){let sf=pic.querySelector('.snowfloor');if(!sf){sf=document.createElement('div');sf.className='snowfloor';Object.assign(sf.style,{position:'absolute',left:0,right:0,bottom:0,height:'14%',background:'linear-gradient(to top, rgba(255,255,255,.95), rgba(255,255,255,.6) 45%, rgba(255,255,255,0))',opacity:0,transition:'opacity 4s',pointerEvents:'none'});pic.insertBefore(sf,fx)}requestAnimationFrame(()=>sf.style.opacity=1);clearTimeout(timers['sf'+n]);timers['sf'+n]=setTimeout(()=>sf.style.opacity=0,9000)}
  if(d.roses){ROSES.forEach(([x,y],i)=>particle(fx,'rose',x,y,i,{fx:{spread:2}}))}
  if(d.frost){d.frost.forEach(([x,y,r],i)=>{const g=document.createElement('div');Object.assign(g.style,{position:'absolute',left:(x-r/2)+'%',top:`calc(${y}% - ${r/2}%)`,width:r+'%',aspectRatio:'1',borderRadius:'50%',background:'radial-gradient(circle,rgba(235,248,255,.85),rgba(200,230,255,0) 70%)',mixBlendMode:'screen'});fx.append(g);g.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.1)',offset:.5},{opacity:0,transform:'scale(1.3)'}],{duration:3400,delay:i*350,fill:'both'}).onfinish=()=>g.remove()})}
  if(d.zzz){for(let i=0;i<3;i++){const z=document.createElement('div');z.className='mpt';z.innerHTML=`<span style="color:#fff;font:${12+i*3}px Righteous">z</span>`;z.style.left=d.zzz[0]+'%';z.style.top=d.zzz[1]+'%';fx.append(z);z.animate([{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${20+i*8}px,-${40+i*12}px)`,opacity:0}],{duration:2600,delay:i*700,fill:'both'}).onfinish=()=>z.remove()}}
  if(d.shade){const [x,y,w,h]=d.shade,s=document.createElement('div');Object.assign(s.style,{position:'absolute',left:x+'%',top:y+'%',width:w+'%',height:h+'%',background:'radial-gradient(ellipse,rgba(40,30,60,.55),rgba(40,30,60,0) 70%)'});fx.append(s);s.animate([{transform:'translateX(-30%) scaleX(.6)',opacity:0},{opacity:1,offset:.3},{transform:'translateX(25%) scaleX(1.1)',opacity:.9,offset:.7},{transform:'translateX(40%)',opacity:0}],{duration:3600,fill:'both'}).onfinish=()=>s.remove()}
  if(d.notes){d.notes.forEach(([x,y],k)=>{for(let i=0;i<4;i++){const e=document.createElement('div');e.className='mpt';e.innerHTML=`<span style="color:#fff1cc;text-shadow:0 0 6px rgba(255,200,90,.8);font-size:${rnd(13,18)|0}px">${Math.random()<.5?'♪':'♫'}</span>`;e.style.left=(x+rnd(0,3))+'%';e.style.top=(y+rnd(-2,2))+'%';fx.append(e);const dx=rnd(25,60),dy=rnd(-45,-15);e.animate([{transform:'translate(0,0) scale(.5)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${dx}px,${dy}px) rotate(${rnd(-20,20)}deg) scale(1)`,opacity:0}],{duration:rnd(2000,2800),delay:k*250+i*700+rnd(0,300),fill:'both',easing:'cubic-bezier(.3,.2,.4,1)'}).onfinish=()=>e.remove()}})}
  if(d.shade2){const [x,y]=d.shade2,s=document.createElement('div');Object.assign(s.style,{position:'absolute',left:(x-38)+'%',top:(y-4.5)+'%',width:'38%',height:'9%',transformOrigin:'100% 50%',background:'radial-gradient(ellipse at 100% 50%,rgba(40,25,35,.8),rgba(40,25,35,.55) 45%,rgba(40,25,35,0) 75%)',filter:'blur(4px)'});fx.append(s);s.animate([{transform:'rotate(-34deg) scaleX(0)',opacity:0},{transform:'rotate(-34deg) scaleX(.5)',opacity:.9,offset:.35},{transform:'rotate(-34deg) scaleX(1.05)',opacity:.85,offset:.7},{transform:'rotate(-34deg) scaleX(1.1)',opacity:0}],{duration:3800,fill:'both',easing:'cubic-bezier(.45,0,.55,1)'}).onfinish=()=>s.remove()}
  if(d.crumbs){d.crumbs.forEach(([x,y],k)=>{for(let i=0;i<9;i++)setTimeout(()=>particle(fx,'crumb',x,y,i,{fx:{spread:5}}),k*400+i*380)})}
  if(d.pea){const p=document.createElement('div');p.className='mpt';p.innerHTML='<svg width="14" height="14"><circle cx="7" cy="7" r="5" fill="#7ccf5a" stroke="#3f8a2a"/></svg>';p.style.left=d.pea[0]+'%';p.style.top=d.pea[1]+'%';fx.append(p);p.animate([{transform:'scale(0)',opacity:0,filter:'drop-shadow(0 0 0 #fff)'},{transform:'scale(1.4)',opacity:1,filter:'drop-shadow(0 0 8px #d8ff9a)',offset:.4},{transform:'scale(1)',opacity:1,offset:.8},{opacity:0}],{duration:3200,delay:600,fill:'both'}).onfinish=()=>p.remove()}
  if(d.ripple){for(let i=0;i<4;i++){const r=document.createElement('div');Object.assign(r.style,{position:'absolute',left:d.ripple[0]+'%',top:d.ripple[1]+'%',width:'10%',aspectRatio:'2.4',border:'2px solid rgba(255,255,255,.75)',borderRadius:'50%',transform:'translate(-50%,-50%)'});fx.append(r);r.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:.9},{transform:'translate(-50%,-50%) scale(5)',opacity:0}],{duration:2200,delay:i*500,fill:'both',easing:'ease-out'}).onfinish=()=>r.remove()}
    const sw=document.createElement('div');Object.assign(sw.style,{position:'absolute',left:'25%',top:'70%',width:'50%',height:'22%',background:'radial-gradient(ellipse,rgba(255,255,255,.55),rgba(255,255,255,0) 70%)',mixBlendMode:'screen'});fx.append(sw);sw.animate([{opacity:0},{opacity:1,offset:.4},{opacity:0}],{duration:3000,fill:'both'}).onfinish=()=>sw.remove()}
  if(d.faceGlow){const [x,y,r]=d.faceGlow,g=document.createElement('div');Object.assign(g.style,{position:'absolute',left:(x-r/2)+'%',top:`calc(${y}% - ${r/2}%)`,width:r+'%',aspectRatio:'1',borderRadius:'50%',background:'radial-gradient(circle,rgba(220,240,255,.95),rgba(180,210,255,0) 70%)',mixBlendMode:'screen'});fx.append(g);g.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.1)',offset:.3},{opacity:.8,transform:'scale(1)',offset:.6},{opacity:1,transform:'scale(1.1)',offset:.8},{opacity:0}],{duration:3800,fill:'both'}).onfinish=()=>g.remove()}
  if(d.flies){const src=pic.querySelector('img').src;[[10.5,78.5],[7.5,83.5],[88,83]].forEach(([x,y],i)=>{const f=document.createElement('div');f.className='mlayer';Object.assign(f.style,{backgroundImage:`url(${src})`,clipPath:`circle(3.6% at ${x}% ${y}%)`,transformOrigin:`${x}% ${y}%`});pic.insertBefore(f,fx);f.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate(.4%,-.3%) rotate(12deg)'},{transform:'translate(-.3%,.2%) rotate(-10deg)'},{transform:'translate(0,0) rotate(0)'}],{duration:260,iterations:10,delay:i*60}).onfinish=()=>f.remove()})}

  if(OUT[KEY(n)])OUT[KEY(n)](o.out,o.w);
}

// Dauerschnee mit wechselnder Stärke und liegenbleibendem Schnee vorne auf der Straße
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.createElement('canvas');cv.id='msnow';layer.after(cv);const cx=cv.getContext('2d');
  let Wc=0,Hc=0,dpr=1;const size=()=>{dpr=Math.min(2,devicePixelRatio||1);Wc=stage.clientWidth;Hc=stage.clientHeight;cv.width=Wc*dpr;cv.height=Hc*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener('resize',size);
  const F=[],mk=top=>({x:Math.random()*Wc,y:top?-10:Math.random()*Hc,r:.8+Math.random()*2.4,v:.35+Math.random()*.9,ph:Math.random()*6.3});
  const t0=performance.now()/1000+Math.random()*500;
  const inten=t=>{const a=Math.sin(t/37)+.6*Math.sin(t/23+1.3)+.4*Math.sin(t/71+2.1);return Math.max(.12,Math.min(1,.42+.28*a))};
  const NS='http://www.w3.org/2000/svg',ground=document.getElementById('strasse');let fl=null;
  if(ground){fl=document.createElementNS(NS,'path');fl.setAttribute('fill','#f4f2fa');fl.setAttribute('opacity','.92');ground.after(fl)}
  const bumps=[...Array(40)].map(()=>Math.random());let acc=window.MHACC||0,lastT=performance.now();
  function floor(){if(!fl)return;const h=acc*22;if(h<.4){fl.setAttribute('d','');return}
    const x0=-200,x1=2600,n=bumps.length;let d=`M${x0} 1470 L${x0} ${1436-h*.6}`;
    for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,base=x<1296?1432+(x-240)*20/1056:1452-(x-1534)*12/626;const y=Math.min(1452,Math.max(1430,base))-h*(.65+.5*bumps[i%n]);d+=` L${x.toFixed(0)} ${y.toFixed(1)}`}
    fl.setAttribute('d',d+` L${x1} 1470Z`)}
  function step(now){const dt=Math.min(.1,(now-lastT)/1000);lastT=now;const t=t0+now/1000,I=inten(t);
    const target=Math.round((Wc*Hc/9000)*(.15+1.1*I*I));while(F.length<target)F.push(mk(F.length>0));
    cx.clearRect(0,0,Wc,Hc);const wind=Math.sin(t/13)*.4;cx.fillStyle='#fff';
    for(let i=F.length-1;i>=0;i--){const f=F[i];f.y+=f.v*(1+I*.6)*60*dt;f.x+=(wind+Math.sin(t*1.3+f.ph)*.3)*60*dt*.6;
      if(f.y>Hc+6||f.x<-10||f.x>Wc+10){if(F.length>target)F.splice(i,1);else Object.assign(f,mk(true));continue}
      cx.globalAlpha=.55+f.r*.15;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill()}
    acc=Math.max(0,Math.min(1,acc+(I-.5)*dt*.03));floor();requestAnimationFrame(step)}
  requestAnimationFrame(step)})();
window.MH={S:S2,play,flat,unflat,dur:n=>{const d=S2[n];return d?Math.max(d.dur||5200,DUR[KEY(n)]||0):5200}};
})();
