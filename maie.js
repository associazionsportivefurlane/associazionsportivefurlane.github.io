/* La tô maie: la schene de maie de Selezion cul non, il numar e il paîs. Dut al reste tal telefon di cui che le fâs. */
(()=>{const D=document,$=i=>D.getElementById(i),BLU='#0a4fd0',NOT='#071d49',ZAL='#ffd000',F=s=>`900 ${s}px SofiaX,"Arial Narrow",Impact,sans-serif`,S=(s,w=700)=>`${w} ${s}px Sofia,"Segoe UI",sans-serif`;
const st={non:'',num:'28',pais:'',m:'blu',f:'post'},im={};let url='',blob=null,n=0;
const car=s=>new Promise((r,e)=>{const i=new Image;i.onload=()=>r(i);i.onerror=e;i.src=s});
const tl=(w,h)=>{const c=D.createElement('canvas');c.width=w;c.height=h;return c};
const tint=(i,c)=>{const k=tl(400,450),g=k.getContext('2d');g.drawImage(i,0,0,400,450);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,400,450);return k};
const up=s=>s.toLocaleUpperCase('it');
const un=(g,t,w,max)=>{g.font=F(100);return Math.min(max,Math.floor(w/Math.max(1,g.measureText(t).width)*100))};
const tx=(g,t,x,y,f,c,a='left')=>{g.font=f;g.fillStyle=c;g.textAlign=a;g.textBaseline='alphabetic';g.fillText(t,x,y)};
const poli=(g,p,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=c;g.fill()};
/* sagome: spazi 1000×1080, spiegle su x=500 */
const cuarp=()=>{const p=new Path2D;p.moveTo(398,62);p.quadraticCurveTo(500,34,602,62);p.lineTo(742,112);p.quadraticCurveTo(812,142,846,220);p.lineTo(966,446);p.quadraticCurveTo(900,500,812,518);p.lineTo(764,418);p.quadraticCurveTo(752,600,768,800);p.lineTo(782,1048);p.quadraticCurveTo(500,1086,218,1048);p.lineTo(232,800);p.quadraticCurveTo(248,600,236,418);p.lineTo(188,518);p.quadraticCurveTo(100,500,34,446);p.lineTo(154,220);p.quadraticCurveTo(188,142,258,112);p.closePath();return p};
const spi=(g,f)=>{f(g);g.save();g.translate(1000,0);g.scale(-1,1);f(g);g.restore()};
function maie(g,x,y,k,m){const b=m==='blu',P=cuarp();
  g.save();g.translate(x,y);g.scale(k,k);g.save();g.shadowColor='rgba(3,12,40,.45)';g.shadowBlur=60*k;g.shadowOffsetY=26*k;g.fillStyle=b?'#14307c':'#f6f8fd';g.fill(P);g.restore();g.clip(P);
  const G=g.createLinearGradient(0,40,0,1080);(b?[[0,'#1a3a94'],[.5,'#153180'],[1,'#0e2462']]:[[0,'#ffffff'],[.6,'#f7f9fe'],[1,'#e3e9f5']]).forEach(q=>G.addColorStop(...q));g.fillStyle=G;g.fillRect(0,0,1000,1100);
  if(b)spi(g,g=>{g.beginPath();g.moveTo(602,58);g.lineTo(746,108);g.quadraticCurveTo(818,140,850,222);g.lineTo(826,236);g.quadraticCurveTo(786,164,720,138);g.lineTo(612,96);g.closePath();g.fillStyle='#1b62e6';g.fill()});
  /* ombris: flancs, manis, plêis */
  const o=b?'4,10,40':'70,92,140',L=b?'120,160,255':'255,255,255';
  spi(g,g=>{let q=g.createLinearGradient(640,0,785,0);q.addColorStop(0,`rgba(${o},0)`);q.addColorStop(1,`rgba(${o},${b?.5:.26})`);g.fillStyle=q;g.beginPath();g.moveTo(640,96);g.lineTo(690,96);g.quadraticCurveTo(756,270,764,418);g.lineTo(790,1080);g.lineTo(600,1080);g.closePath();g.fill();
    q=g.createLinearGradient(750,330,840,290);q.addColorStop(0,`rgba(${o},${b?.55:.3})`);q.addColorStop(1,`rgba(${o},0)`);g.fillStyle=q;g.beginPath();g.moveTo(764,418);g.quadraticCurveTo(752,290,716,170);g.lineTo(880,250);g.lineTo(870,520);g.lineTo(812,518);g.closePath();g.fill();
    g.strokeStyle=`rgba(${o},${b?.6:.28})`;g.lineWidth=2.5;g.beginPath();g.moveTo(764,418);g.quadraticCurveTo(756,270,690,96);g.stroke();
    for(const[x0,y0,x1,y1,x2,y2,w,a]of[[756,452,690,560,704,760,34,.2],[740,600,650,740,690,980,40,.16],[640,880,600,960,620,1070,44,.15]]){for(let i=4;i;i--){g.strokeStyle=`rgba(${o},${a*(b?.5:.26)})`;g.lineWidth=w*i/4;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x1,y1,x2,y2);g.stroke()}}
    g.strokeStyle=`rgba(${L},${b?.07:.7})`;g.lineWidth=16;g.beginPath();g.moveTo(724,470);g.quadraticCurveTo(664,590,672,770);g.stroke();
    /* polsin */
    if(b){g.beginPath();g.moveTo(944,402);g.lineTo(972,452);g.quadraticCurveTo(900,506,810,522);g.lineTo(790,474);g.quadraticCurveTo(880,456,944,402);g.fillStyle=ZAL;g.fill();g.strokeStyle='#1b62e6';g.lineWidth=8;g.beginPath();g.moveTo(940,396);g.quadraticCurveTo(876,450,786,468);g.stroke()}else{g.strokeStyle='rgba(70,92,140,.32)';g.lineWidth=2.5;g.beginPath();g.moveTo(950,414);g.quadraticCurveTo(884,468,796,484);g.stroke()}});
  /* cuel */
  g.beginPath();g.moveTo(386,40);g.lineTo(392,74);g.quadraticCurveTo(500,112,608,74);g.lineTo(614,40);g.quadraticCurveTo(500,10,386,40);g.closePath();g.fillStyle=b?ZAL:'#fff';g.fill();g.strokeStyle=b?'#1b62e6':'rgba(70,92,140,.4)';g.lineWidth=b?7:3;g.beginPath();g.moveTo(392,76);g.quadraticCurveTo(500,114,608,76);g.stroke();
  g.strokeStyle=`rgba(${o},${b?.4:.25})`;g.lineWidth=2.5;g.setLineDash([9,6]);g.beginPath();g.moveTo(218,1030);g.quadraticCurveTo(500,1068,782,1030);g.stroke();g.setLineDash([]);
  /* stampe */
  const c=b?ZAL:'#1673de';(b?['Adun pal sport.','Adun pal Friûl.']:['19 di Març dal 1421','Marc di Murùs, ultin difensôr de Patrie']).forEach((t,i)=>tx(g,t,500,150+i*27,S(22),c,'center'));
  const N=up(st.non.trim())||'IL TO NON',z=un(g,N,470,150);tx(g,N,500,322,F(z),c,'center');
  const M=st.num===''?'0':st.num;tx(g,M,500,738,F(un(g,M,430,550)),c,'center');
  g.drawImage(im[b?'z':'a'],466,776,68,76.5);g.restore()}
function imagjin(m,f){const H=f==='post'?1350:1920,su=f==='post'?0:230,k=tl(1080,H),g=k.getContext('2d'),b=m==='blu';g.fillStyle=b?ZAL:BLU;g.fillRect(0,0,1080,H);g.translate(0,su);
  const z=un(g,'FRIÛL',1010,700);tx(g,'FRIÛL',540,140+z*.86,F(z),b?BLU:ZAL,'center');
  const ky=su?.84:.82;maie(g,540-500*ky,372,ky,m);
  poli(g,[[-2,1140],[1082,1050],[1082,2000],[-2,2000]],NOT);const p=up(st.pais.trim())||'ADUN PAL FRIÛL',q=un(g,p,936,124);tx(g,p,72,1228,F(q),ZAL);
  tx(g,'associazionsportivefurlane.it/maie',72,1292,S(32),'#fff');
  /* bandieruie */
  const t='LA TÔ MAIE';g.font=F(66);const w=g.measureText(t).width,c=b?BLU:ZAL,d=b?ZAL:NOT;poli(g,[[0,0],[w+230,0],[w+190,124],[0,124]],c);g.drawImage(im[b?'z':'n'],50,13,87,98);tx(g,t,160,84,F(66),d);return k}
let td=0;const fas=()=>{clearTimeout(td);td=setTimeout(()=>{const q=++n,k=imagjin(st.m,st.f);url=k.toDataURL('image/jpeg',.92);const i=$('my-i');i.src=url;i.width=k.width;i.height=k.height;k.toBlob(b=>{if(q===n)blob=b},'image/jpeg',.93)},90)};
let pronte=0;self.MAIE={imagjin,st,viarç:async()=>{if(pronte)return;pronte=1;
  const l=await car('logo-zal.svg');im.z=tint(l,ZAL);im.n=tint(l,NOT);im.a=tint(l,'#1673de');await Promise.all([D.fonts.load('900 50px SofiaX','AÛ'),D.fonts.load('700 50px Sofia','Aûùç')]).catch(()=>{});
  $('my-n').oninput=e=>{st.non=e.target.value;fas()};$('my-p').oninput=e=>{st.pais=e.target.value;fas()};$('my-u').oninput=e=>{const v=e.target.value.replace(/\D/g,'').slice(0,2);if(v!==e.target.value)e.target.value=v;st.num=v;fas()};
  D.querySelectorAll('[data-my]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.my.split(':');st[k]=v;D.querySelectorAll(`[data-my^="${k}:"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));fas()});
  const file=()=>new File([blob],'la-me-maie.jpg',{type:'image/jpeg'});let ok=false;try{ok=!!navigator.canShare?.({files:[new File(['a'],'a.jpg',{type:'image/jpeg'})]})}catch(e){}
  $('my-s').hidden=!ok;$('my-s').onclick=async()=>{if(blob)try{await navigator.share({files:[file()]})}catch(e){}};
  $('my-d').onclick=()=>{const a=D.createElement('a');a.href=blob?URL.createObjectURL(blob):url;a.download='la-me-maie.jpg';a.click()};
  /* i valôrs za scrits dal navigadôr */
  st.non=$('my-n').value;st.pais=$('my-p').value;st.num=$('my-u').value.replace(/\D/g,'').slice(0,2);fas()}}})();
