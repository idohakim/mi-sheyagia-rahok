// "אמרתי לכם!" – kinetic-typography music video, 1920x1080, fully time-driven (frame(t)).
// Characters, items and worlds come from game-draw.js (extracted from index.html).
const VW=1920,VH=1080,CX=960,CY=540,DUR=120;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,k)=>a+(b-a)*k;
const eOut=k=>1-Math.pow(1-clamp(k),3), eIn=k=>Math.pow(clamp(k),3);
const eIO=k=>(k=clamp(k),k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2);
const eBack=k=>{k=clamp(k);const c1=1.8,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2)};
const eBounce=k=>{k=clamp(k);const n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984375};
const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const NAVY='#1b1f5a',YEL='#ffd21f',PINK='#ff4fa3';
const itemBy=s=>Object.keys(ITEMS).find(k=>ITEMS[k].s===s);
const MIC={hand:itemBy('mic')},CROWN=itemBy('crown');
// squash & stretch wobble after an impact at t0 -> [sx,sy]
const wob=(t,t0,amp=.25,dec=6,fr=16)=>{if(t<t0)return[1,1];const k=t-t0,a=amp*Math.exp(-k*dec)*Math.cos(k*fr);return[1+a,1-a]};
function jump(t,t0,dur,x0,y0,x1,y1,h){const k=prog(t,t0,t0+dur);return[lerp(x0,x1,k),lerp(y0,y1,k)-h*4*k*(1-k),k]}

// ---------- impacts (shake) & flashes ----------
const IMPACTS=[[.18,26],[16.35,10],[18.0,12],[31.46,14],[33.14,22],[35.68,22],[36.4,14],[37.54,14],[50.54,24],[62.36,20],[75.9,10],[77.25,14],[81.98,12],[83.86,12],[85.66,22],[86.84,24],[87.66,20],[101.84,20],[102.42,14],[105.4,20],[106.12,14],[109.06,30],[109.92,24],[111.1,18],[114.3,30]];
const FLASHES=[[.06,.8],[33.02,.6],[35.56,.5],[50.42,.7],[62.24,.45],[85.54,.45],[86.72,.6],[101.72,.5],[105.28,.5],[108.94,.7],[114.25,.8]];
function shakeAt(t){let x=0,y=0;for(const[ti,a]of IMPACTS){const d=t-ti;if(d<0||d>.8)continue;const m=a*Math.exp(-d*7);x+=m*Math.sin(d*93+ti);y+=m*Math.cos(d*71+ti*2)}return[x,y]}

// ---------- backgrounds ----------
function fill(c){ctx.fillStyle=c;ctx.fillRect(-300,-300,VW+600,VH+600)}
function grad(c1,c2){const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(-300,-300,VW+600,VH+600)}
function rays(c1,c2,rot,n=18,cx=CX,cy=CY){fill(c1);ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.fillStyle=c2;
  for(let i=0;i<n;i++){const a=i*2*Math.PI/n;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,2800,a,a+Math.PI/n);ctx.closePath();ctx.fill()}ctx.restore();
  const g=ctx.createRadialGradient(cx,cy,0,cx,cy,1100);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(-300,-300,VW+600,VH+600)}
const CH_COL=[['#ff595e','#ff924c'],['#1982c4','#4cc9f0'],['#38b000','#8ac926'],['#6a4c93','#9b5de5'],['#ff4fa3','#ff85c0']];
const chorusBG=(t,ci)=>{const[a,b]=CH_COL[ci%5];rays(a,b,t*.9,20)};
function world(i,t,scroll=0){G.state='play';G.level=Math.min(9,i*2);
  G.clouds=[0,1,2,3].map(j=>({x:(((j*230+t*25+scroll)%1000)+1000)%1000-100,y:28+(j*17)%40,s:.8+(j%2)*.3}));
  ctx.save();ctx.scale(2.4,2.4);ctx.translate(-((scroll%800)+800)%800,-25);drawBG();if(scroll){ctx.translate(800,0);drawBG()}ctx.restore()}
function cam(z=1,rot=0,ox=0,oy=0,px=CX,py=CY){ctx.translate(px+ox,py+oy);ctx.rotate(rot);ctx.scale(z,z);ctx.translate(-px,-py)}
function speedLines(t,dir=1,n=18,a=.5){ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineCap='round';for(let i=0;i<n;i++){const y=120+R(i+5)*840,len=220+R(i)*420;
  const x=((R(i+9)*(VW+800)+t*3600*dir)%(VW+800)+VW+800)%(VW+800)-400;ctx.lineWidth=4+R(i+2)*6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len*dir,y);ctx.stroke()}}

// ---------- characters & props ----------
function kid(x,y,s,o={}){ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale(s*(o.sx||1),s*(o.sy||1));
  drawDanny({hero:o.h||'m',eq:o.eq||{},face:o.face||1,t:o.t||0,walk:o.walk||0,shouting:!!o.shout});ctx.restore()}
function downer(x,y,s,o={}){G.t=o.t||0;ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale(s*(o.sx||1),s*(o.sy||1));
  drawDowner({x:0,y:0,ph:o.ph||0,fan:!!o.fan,hue:o.hue??220,talkT:0});ctx.restore()}
function bossD(x,y,s,o={}){G.t=o.t||0;ctx.save();ctx.translate(x,y);ctx.scale(s*(o.sx||1),s*(o.sy||1));drawBoss({pm:true,x:0,y:0,ph:o.ph||0,hitT:0,stunT:0,defeated:!!o.def,talkT:0});ctx.restore()}
function coin(x,y,r,spin){ctx.save();ctx.translate(x,y);ctx.scale(Math.max(.15,Math.abs(Math.cos(spin))),1);
  ctx.fillStyle='#c98a00';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle='#ffc300';ctx.beginPath();ctx.arc(0,0,r*.84,0,7);ctx.fill();
  ctx.fillStyle='#c98a00';ctx.font=`${r*1.1}px AlmU`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('₪',0,r*.05);ctx.restore()}
function bill(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,Math.cos(rot*3)*s);ctx.fillStyle='#2d9d5a';rr(-60,-30,120,60,8);ctx.fill();
  ctx.fillStyle='#8be3a8';rr(-52,-22,104,44,6);ctx.fill();ctx.fillStyle='#1b6b3a';ctx.font='40px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('₪',0,2);ctx.restore()}
function drop(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#4cc9f0';ctx.beginPath();ctx.moveTo(0,-36);ctx.bezierCurveTo(14,-14,24,-2,24,10);
  ctx.arc(0,10,24,0,Math.PI);ctx.bezierCurveTo(-24,-2,-14,-14,0,-36);ctx.fill();ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(-9,6,5,9,.3,0,7);ctx.fill();ctx.restore()}
function confetti(t,t0,n,seed,cx=CX,cy=CY,pow=1){const d=t-t0;if(d<0||d>3.4)return;ctx.save();ctx.globalAlpha=clamp((3.4-d)/.8);
  for(let i=0;i<n;i++){const a=R(seed+i)*Math.PI*2,sp=(500+R(seed+i*3.1)*1300)*pow,vx=Math.cos(a)*sp,vy=Math.sin(a)*sp-700*pow,dr=(1-Math.exp(-2.2*d))/2.2;
    const x=cx+vx*dr,y=cy+vy*dr+380*d*d;ctx.save();ctx.translate(x,y);ctx.rotate(d*(4+R(seed+i*5)*10));ctx.scale(Math.cos(d*(6+R(i)*12)),1);
    ctx.fillStyle=RAINBOW[i%6];ctx.fillRect(-9,-15,18,30);ctx.restore()}ctx.restore()}
function coinBurst(t,t0,n,seed,cx=CX,cy=CY){const d=t-t0;if(d<0||d>2.6)return;for(let i=0;i<n;i++){const a=-Math.PI*(.1+.8*R(seed+i)),sp=900+R(seed+i*2)*1200;
  const x=cx+Math.cos(a)*sp*d,y=cy+Math.sin(a)*sp*d+1300*d*d;coin(x,y,34,d*8+i)}}
function rain(t,t0,t1,n,seed,kind='coin',sp=700){for(let i=0;i<n;i++){const st=t0+R(seed+i)*Math.max(.1,t1-t0-.6);const d=t-st;if(d<0)continue;
  const y=-80+d*(sp+R(seed+i*3)*400);if(y>VH+120)continue;const x=R(seed+i*7)*VW;
  if(kind==='coin')coin(x,y,30,d*7+i);else if(kind==='bill')bill(x+Math.sin(d*3+i)*60,y,.9,Math.sin(d*2+i)*.6);else if(kind==='heart'){ctx.fillStyle=i%2?'#ff3d7f':'#ff85c0';heartPath(x,y,40);ctx.fill()}}}
function bub(x,y,txt,size,bg,fg,s=1,rot=0,a=1){if(s<=.01)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.font=`${size}px AlmB`;ctx.direction='rtl';
  const w=ctx.measureText(txt).width+size*1.1,h=size*1.7;ctx.fillStyle='rgba(0,0,0,.18)';rr(-w/2+6,-h/2+8,w,h,h/2);ctx.fill();
  ctx.fillStyle=bg;rr(-w/2,-h/2,w,h,h/2);ctx.fill();ctx.beginPath();ctx.moveTo(-size*.4,h/2-4);ctx.lineTo(size*.4,h/2-4);ctx.lineTo(-size*.1,h/2+size*.6);ctx.fill();
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,size*.06);ctx.restore()}
function grandma(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(0,0,30,7,0,0,7);ctx.fill();
  ctx.fillStyle='#8e6cc4';rr(-30,-62,60,62,20);ctx.fill();ctx.fillStyle='#fff';circ(0,-46,4);circ(0,-32,4);
  const a=Math.sin(t*9)*.35;ctx.strokeStyle='#ffd9b8';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-24,-50);ctx.lineTo(-30,-24);
  ctx.moveTo(24,-52);ctx.lineTo(34+Math.sin(a)*8,-82);ctx.stroke();ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(34+Math.sin(a)*8,-82);ctx.lineTo(36+Math.sin(a)*14,-96);ctx.stroke();
  ctx.fillStyle='#ffd9b8';circ(0,-86,25);ctx.fillStyle='#e3e3ee';circ(0,-118,13);ctx.beginPath();ctx.arc(0,-90,26,Math.PI*1.02,Math.PI*1.98);ctx.fill();
  ctx.strokeStyle='#5a3a00';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(-9,-88,7.5,0,7);ctx.moveTo(16.5,-88);ctx.arc(9,-88,7.5,0,7);ctx.moveTo(-1.5,-88);ctx.lineTo(1.5,-88);ctx.stroke();
  ctx.fillStyle='#222';circ(-9,-88,2.2);circ(9,-88,2.2);ctx.fillStyle='#ff9e9e';circ(-16,-78,4.5);circ(16,-78,4.5);
  ctx.strokeStyle='#7a1f1f';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,-78,7,.25,Math.PI-.25);ctx.stroke();ctx.restore()}
function toilet(x,y,s,sx=1,sy=1){ctx.save();ctx.translate(x,y);ctx.scale(s*sx,s*sy);ctx.fillStyle='#fff';ctx.strokeStyle='#9aa0b8';ctx.lineWidth=3;
  rr(-32,-124,64,52,9);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-36,-62);ctx.quadraticCurveTo(-32,-8,-16,0);ctx.lineTo(16,0);ctx.quadraticCurveTo(32,-8,36,-62);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-64,44,14,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#bfe9ff';ctx.beginPath();ctx.ellipse(0,-64,31,8,0,0,7);ctx.fill();
  ctx.fillStyle='#c9ced9';rr(10,-114,16,6,3);ctx.fill();ctx.restore()}
function safeBox(x,y,s,open,t,sx=1,sy=1){ctx.save();ctx.translate(x,y);ctx.scale(s*sx,s*sy);
  ctx.fillStyle='#8a5d00';rr(-96,-6,40,16,5);ctx.fill();rr(56,-6,40,16,5);ctx.fill();
  ctx.fillStyle='#c98a00';rr(-112,-206,224,204,24);ctx.fill();ctx.fillStyle='#ffd21f';rr(-102,-196,204,184,18);ctx.fill();
  if(open>0){ctx.fillStyle='#3a2a00';rr(-86,-180,172,152,12);ctx.fill();const g=ctx.createRadialGradient(0,-104,10,0,-104,220);g.addColorStop(0,`rgba(255,244,170,${open})`);g.addColorStop(1,'rgba(255,244,170,0)');ctx.fillStyle=g;ctx.fillRect(-240,-340,480,360)}
  ctx.save();ctx.translate(-90,0);ctx.scale(Math.cos(open*Math.PI*.82),1);ctx.translate(90,0);
  ctx.fillStyle='#ffdf5e';rr(-90,-184,180,160,14);ctx.fill();ctx.strokeStyle='#c98a00';ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#c98a00';circ(0,-104,40);ctx.fillStyle='#fff3b0';circ(0,-104,29);ctx.strokeStyle='#c98a00';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,-104);ctx.lineTo(Math.cos(t*4)*24,-104+Math.sin(t*4)*24);ctx.stroke();
  ctx.restore();ctx.restore()}
function stopSign(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle='#8d99ae';ctx.fillRect(-6,-150,12,150);
  ctx.translate(0,-185);ctx.fillStyle='#fff';ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;ctx.lineTo(Math.cos(a)*62,Math.sin(a)*62)}ctx.fill();
  ctx.fillStyle='#e63946';ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;ctx.lineTo(Math.cos(a)*54,Math.sin(a)*54)}ctx.fill();
  ctx.fillStyle='#fff';ctx.font='34px AlmB';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText('עצור',0,3);ctx.restore()}
function bag(x,y,s,col,label){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#5a3a00';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,9,Math.PI,0);ctx.stroke();
  ctx.fillStyle=col;rr(-17,0,34,38,5);ctx.fill();ctx.fillStyle='#fff';ctx.font='18px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,0,20);ctx.restore()}
function banana(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.strokeStyle='#ffd60a';ctx.lineWidth=12;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(0,-26,26,.35,Math.PI-.35);ctx.stroke();ctx.fillStyle='#6b3e1f';circ(24,-15,4);circ(-24,-15,4);ctx.restore()}
function waves(x,y,t,t0,col,n=5,spd=900,max=1300,lw=26){if(t<t0)return;for(let j=0;j<n;j++){const d=((t-t0)*spd+j*(max/n))%max;
  ctx.strokeStyle=col.replace('A',(1-d/max).toFixed(3));ctx.lineWidth=lw;ctx.beginPath();ctx.arc(x,y,d+40,0,7);ctx.stroke()}}
function sparkles(t,n=40,seed=50){for(let i=0;i<n;i++){const x=R(i+seed)*VW,y=R(i+seed+90)*VH,k=.5+.5*Math.sin(t*4+i);ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#fff';starPath(12,4,4);ctx.fill();ctx.restore()}}

// ---------- kinetic captions ----------
const isEmoji=w=>/\p{Extended_Pictographic}/u.test(w);
function cap(t,c){const t0=c.at[0];if(t<t0-1e-3||t>c.t1)return;
  const words=c.w.split(' ').map(w=>({w:w.replace(/\*/g,''),b:w.includes('*')})),n=words.length,style=c.style||'pop';
  let size=c.size||120;const fnt=wd=>style==='ultra'?'AlmU':wd.b?'AlmB':'AlmL',sz=wd=>style==='ultra'?size:wd.b?size*1.12:size;
  ctx.direction='rtl';let widths,gap,total;
  const measure=()=>{widths=words.map(wd=>{ctx.font=`${sz(wd)}px ${fnt(wd)}`;return ctx.measureText(wd.w).width});gap=size*.27;total=widths.reduce((a,b)=>a+b,0)+gap*(n-1)};
  measure();const maxW=c.maxW||1760;if(total>maxW){size*=maxW/total;measure()}
  const cx=c.x??CX,y=c.y??CY;let ex=1;if(c.exit!==false&&t>c.t1-.16)ex=clamp((c.t1-t)/.16);
  if(c.box){const k=eBack(prog(t,t0,t0+.3))*ex;ctx.save();ctx.translate(cx,y);ctx.scale(k,k);const bw=total+size*1.2,bh=size*1.75;
    ctx.fillStyle='rgba(0,0,0,.18)';rr(-bw/2+8,-bh/2+10,bw,bh,bh/2);ctx.fill();ctx.fillStyle=c.box;rr(-bw/2,-bh/2,bw,bh,bh/2);ctx.fill();
    ctx.beginPath();const tx=c.tail??-bw*.3;ctx.moveTo(tx-size*.35,bh/2-6);ctx.lineTo(tx+size*.35,bh/2-6);ctx.lineTo(tx-size*.6,bh/2+size*.8);ctx.fill();ctx.restore()}
  let x=cx+total/2;
  words.forEach((wd,i)=>{const w=widths[i],wx=x-w/2;x-=w+gap;const ti=c.at[Math.min(i,c.at.length-1)]+(i>=c.at.length?(i-c.at.length+1)*.1:0),d=t-ti;if(d<0)return;
    let sx=1,sy=1,ox=0,oy=0,al=1;
    switch(style){
      case 'ultra':case 'slam':if(d<.12){const s=lerp(3.2,1,eIn(d/.12));sx=sy=s;al=d/.12}else{[sx,sy]=wob(t,ti+.12,.28,6,18)}break;
      case 'drop':{const k=d/.5;oy=-300*(1-eBounce(k));al=clamp(k*5);break}
      case 'heavy':{const k=d/.28;oy=-340*(1-eIn(k));al=clamp(k*4);if(k>=1)[sx,sy]=wob(t,ti+.28,.35,7,20);break}
      case 'stretch':{const k=eOut(d/.35);sx=lerp(2.6,1,k);sy=lerp(.55,1,k);ox=lerp(500,0,k);al=clamp(d*8);if(d>.35)[sx,sy]=wob(t,ti+.35,.12,8,18);break}
      case 'bounce':{const k=d/.3;sx=sy=eBack(k);oy=-Math.abs(Math.sin((t-ti)*Math.PI*2.3))*size*.22;break}
      default:{const k=d/.32;sx=sy=eBack(k);if(k<1)sy*=1+.14*Math.sin(k*Math.PI);al=clamp(k*3)}}
    if(c.bounce2&&wd.b&&d>0){oy-=Math.abs(Math.sin(d*Math.PI*3.2))*size*.5*Math.exp(-d*1.6)}
    sx*=ex;sy*=ex;al*=ex;if(al<=0)return;
    ctx.save();ctx.globalAlpha=al;ctx.translate(wx+ox,y+oy);if(c.rot)ctx.rotate(c.rot);ctx.scale(sx,sy);ctx.font=`${sz(wd)}px ${fnt(wd)}`;ctx.textAlign='center';ctx.textBaseline='middle';
    if(!isEmoji(wd.w)&&c.sw!==0){ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillText(wd.w,size*.04,size*.08);ctx.lineJoin='round';ctx.lineWidth=sz(wd)*(c.sw||.14);ctx.strokeStyle=c.stroke||NAVY;ctx.strokeText(wd.w,0,0)}
    ctx.fillStyle=wd.b?(c.bcol||YEL):(c.col||'#fff');ctx.fillText(wd.w,0,0);ctx.restore()});
  if(c.stamp&&t>=c.stamp){const k=prog(t,c.stamp,c.stamp+.13);const s=lerp(1.9,1,eIn(k));const[a,b]=k<1?[s,s]:wob(t,c.stamp+.13,.12,8,20);
    ctx.save();ctx.globalAlpha=.92*ex*clamp(k*3);ctx.translate(cx,y);ctx.rotate(-.07);ctx.scale(a,b);ctx.strokeStyle='#e63946';ctx.lineWidth=16;rr(-total/2-50,-size*.85,total+100,size*1.7,24);ctx.stroke();ctx.restore()}
}
// caption list – times are the sung word onsets in song version 2 (whisper, ivrit-ai)
const C=[];const K=(w,at,t1,o={})=>C.push(Object.assign({w,at,t1},o));
K('*הלו!*',[.06],2.2,{style:'ultra',size:340,y:420});
K('שומעים *אותנו?*',[2.28,2.94],4.0,{y:880,size:130});
K('זה *יונתן* ו*הדס*!',[4.08,4.74,5.56],6.5,{y:170,size:130});
K('*מי* *שיגיע* *רחוק*',[6.55,6.7,6.85],7.95,{style:'drop',size:210,y:470});
K('10 שלבים • 2 גיבורים • חלום אחד',[7.1,7.15,7.2,7.25,7.3,7.35,7.4,7.45],7.95,{size:62,y:680});
K('קמתי *בבוקר*',[8.1,8.76],9.5,{y:170});
K('עם חלום *ענק* בכיס',[9.54,9.68,10.2,10.66],11.1,{y:170});
K('אמרו לי:',[11.14],14.75,{size:72,y:90,style:'pop'});
K('"ילד, *תרד* מהעננים"',[11.76,12.34,12.98],13.75,{style:'heavy',y:230,col:'#e8ecf5',stroke:'#4a4f66',bcol:'#ffd21f'});
K('זה לא *רציני*',[13.8,14.04,14.22],14.8,{y:250,size:130,stamp:14.04});
K('נפלתי *פעם*',[14.82,16.2],16.95,{style:'drop',y:190});
K('נפלתי *פעמיים*',[16.98,17.82],18.86,{style:'drop',y:190,bounce2:true});
K('ניערתי את *הברכיים*',[18.86,19.66,19.86],20.6,{y:180});
K('ורצתי *עוד* *פעמיים*!',[20.68,21.62,22.3],23.86,{style:'stretch',y:180});
K('טיפה ועוד *טיפה*',[23.86,25.14,25.58],26.2,{y:170,bcol:'#4cc9f0'});
K('צעד ועוד *צעד*',[26.28,27.2,27.74],28.26,{y:170});
K('מי *שמאמין*',[28.26,28.72],30.0,{y:190,size:140,bcol:'#ff85c0'});
K('אף פעם לא *נעצר*!',[30.0,30.44,31.16,31.46],32.0,{y:180});
K('*אמרתי* *לכם!*',[33.02,35.56],36.2,{style:'ultra',size:300,y:450});
K('*אמרתי* *לכם!*',[36.28,37.42],38.1,{style:'ultra',size:300,y:420,bcol:'#fff',stroke:'#d6006b'});
K('מי שלא *מוותר*',[38.14,38.68,39.08],39.74,{y:170});
K('מגיע לכל *מקום*',[39.74,40.64,41.18],42.4,{y:120,size:110});
K('עם פה *גדול*',[42.42,43.02],43.78,{y:160,size:140});
K('ולב הכי *חם*',[43.78,44.82,45.22],45.5,{y:930,size:140,bcol:'#fff',stroke:'#c9184a'});
K('אני מאמין *בעצמי*',[45.56,45.88,46.52],47.48,{y:170});
K('ו...',[47.48],50.35,{y:200,size:160});
K('*אמרתי* *לכם!*',[50.42,50.5],51.0,{style:'ultra',size:300,y:450});
K('ו*אמרתי* לכם',[52.96,54.14],54.7,{y:200,size:110});
K('*עשרה* שלבים',[54.72,55.32],55.8,{y:920,size:130});
K('ומורידי־ידיים *בכל* *פינה*',[55.8,56.84,57.22],57.6,{y:140});
K('"אין *סיכוי*!"',[57.62,58.2],58.8,{y:140,col:'#e8ecf5',stroke:'#4a4f66'});
K('"תהיה *ריאלי*!"',[58.84,59.1],59.6,{y:140,col:'#e8ecf5',stroke:'#4a4f66'});
K('נו באמת, מה *הבעיה*?',[59.64,59.94,60.4,60.64],61.3,{y:140});
K('צעקתי: *"אני* *אצליח!"*',[61.36,62.24,62.66],63.3,{style:'slam',y:150,size:130});
K('והם נהיו *מעריצים*',[63.36,63.78,64.18],65.0,{y:150,bcol:'#ff85c0'});
K('עכשיו הם *רוקדים* איתי',[65.02,65.48,65.66,66.1],66.5,{style:'bounce',y:170});
K('ומבקשים *חתימות* בשקלים',[66.5,67.28,67.88],68.7,{y:150});
K('סבתא תמיד *אמרה*',[68.72,69.88,70.14],70.5,{y:990});
K('טיפה ועוד טיפה עושה *ים*',[70.58,71.12,71.6,72.04,72.82],73.0,{y:170,bcol:'#4cc9f0'});
K('אז אני *טיפה*...',[73.0,73.18,73.36],75.7,{y:130,size:105,bcol:'#4cc9f0'});
K('ועוד *טיפה*...',[73.88,74.38],75.7,{y:270,size:105,bcol:'#4cc9f0'});
K('ועוד *טיפה*...',[74.84,75.28],75.7,{y:410,size:105,bcol:'#4cc9f0'});
K('*רגע*–',[75.78],76.4,{style:'ultra',size:260,y:300});
K('אני צריך *שירותים*! 🚽',[76.42,77.06,77.74,77.95],79.0,{y:170});
K('מי *מאמין*?',[79.02,81.06],81.8,{y:150});
K('*אני!*',[81.86],82.25,{style:'ultra',size:280,y:420});
K('מי *מתמיד*?',[82.26,82.94],83.7,{y:150});
K('*אני!*',[83.74],84.1,{style:'ultra',size:280,y:420});
K('מי הכי *גדול*?',[84.14,84.64,85.0],85.5,{y:150});
K('*כולנו!*',[85.54],86.7,{style:'ultra',size:380,y:430});
K('*אמרתי* *לכם!*',[86.72,87.54],88.3,{style:'ultra',size:300,y:430});
K('*אמרתי* *לכם!*',[88.36,89.36],90.1,{style:'ultra',size:270,y:290,bcol:'#fff',stroke:'#d6006b'});
K('מי שלא *מוותר*',[90.18,90.6,91.02],91.7,{y:170});
K('מגיע לכל *מקום*',[91.7,92.58,93.12],94.0,{y:170});
K('עם פה *גדול*!',[94.04,95.0],95.9,{y:150,size:140});
K('ולב הכי *חם*',[96.32,96.68,97.06],97.4,{y:200,size:140,bcol:'#fff',stroke:'#c9184a'});
K('אני מאמין *בעצמי*!',[97.42,97.88,98.5],99.7,{y:170});
K('ו*אמרתי* *לכם!*',[101.72,102.3],103.4,{style:'ultra',size:300,y:430});
K('*אמרתי* *לכם!*',[105.28,106.0],107.0,{style:'ultra',size:300,y:430,bcol:'#fff',stroke:'#1982c4'});
K('*אמרתי* *לכם!*',[108.94,109.8],110.45,{style:'ultra',size:340,y:430});
K('קיבלתם *תקציב* של...',[110.6,111.1,111.5],112.3,{y:170});
K('*מי* *שיגיע* *רחוק*',[116.3,116.36,116.42],120.1,{style:'pop',size:62,y:60,exit:false,bcol:NAVY,stroke:'#fff',sw:.1});
K('*100K* *₪* בארנק – *לחנות!* 🛍️',[116.14,116.3,116.5,116.62,116.75,116.9],120.1,{y:190,size:125,exit:false});
K('טוב נו... *צדקת.*',[118.04,118.7,118.96],120.1,{x:640,y:560,size:72,exit:false,box:'#ffe3f2',col:'#7a1f4f',bcol:'#d6006b',sw:0,tail:-180});

// ---------- scenes ----------
const S=[];const sc=(a,b,f)=>S.push([a,b,f]);
const bob=(t,ph=0,a=10,f=5)=>Math.abs(Math.sin(t*f+ph))*a;

sc(0,2.2,(t)=>{if(t<.06){fill('#000');return}rays('#ff7a1a','#ffb703',t*.4);confetti(t,.18,70,1,CX,420,.8);
  [[1260,'m',.42,-1],[660,'f',.52,1]].forEach(([x,h,t0,f])=>{if(t<t0)return;const[jx,jy,k]=jump(t,t0,.45,x,1500,x,1010,420);
    const[a,b]=k<1?[.9,1.12]:wob(t,t0+.45,.22,7,18);kid(jx,jy,4.4,{h,eq:h==='m'?MIC:{},face:f,t,shout:true,sx:a,sy:b})})});

sc(2.2,4.0,(t)=>{rays('#ff4fa3','#ff85c0',-t*.3);
  [[1240,'m',2.28,-1,'#8fe3ff'],[680,'f',2.94,1,'#d0b3ff']].forEach(([x,h,ta,f,bg],i)=>{const act=t>=ta,s0=eBack(prog(t,2.2+i*.12,2.55+i*.12));
    const pulse=act?1+.1*Math.exp(-(t-ta)*4)*Math.cos((t-ta)*18):1,r=190*s0*pulse;if(r<1)return;
    if(act)waves(x,470,t,ta,'rgba(255,255,255,A)',3,300,260,10);
    ctx.save();ctx.beginPath();ctx.arc(x,470,r,0,7);ctx.fillStyle=bg;ctx.fill();ctx.clip();kid(x,470+62*6.2+30,6.2,{h,face:f,t,shout:act&&(t-ta)<.7});ctx.restore();
    ctx.strokeStyle='#fff';ctx.lineWidth=16;ctx.beginPath();ctx.arc(x,470,r,0,7);ctx.stroke()})});

sc(4.0,6.5,(t,l)=>{ctx.save();cam(lerp(1,1.08,eIO(l/2.5)));rays('#3a86ff','#5fa8ff',t*.25);
  [[1230,'m',4.74,-1],[690,'f',5.56,1]].forEach(([x,h,ta,f])=>{if(t>=ta){const k=eBack(prog(t,ta,ta+.4))*1.2;ctx.save();ctx.translate(x,700);ctx.rotate(t*.8);ctx.scale(k,k);ctx.fillStyle=YEL;starPath(300,150,8);ctx.fill();ctx.restore()}
    const[a,b]=wob(t,ta,.2,6,18);kid(x,980-bob(t,x*.01,8),4.6,{h,face:f,t,sx:a,sy:b,eq:h==='m'?MIC:{}})});ctx.restore()});

sc(6.5,8.1,(t)=>{const wp=eIn(prog(t,7.9,8.1));ctx.save();ctx.translate(-wp*VW*1.2,0);rays('#241f6b','#2f2a85',t*.25);rain(t,6.5,8.1,26,7,'coin',900);
  kid(1500,1040,3,{h:'m',face:-1,t,walk:0});kid(420,1040,3,{h:'f',face:1,t});ctx.restore();if(wp>0)speedLines(t,-1,24,.7*wp)});

sc(8.1,11.14,(t)=>{const up=eIO(prog(t,9.5,11.1))*90;ctx.save();ctx.translate(0,up);grad('#ffe0a8','#ffcf85');
  ctx.fillStyle='#fff';rr(320,170,420,330,20);ctx.fill();const sk=ctx.createLinearGradient(0,190,0,480);sk.addColorStop(0,'#8fe3ff');sk.addColorStop(1,'#c9f3ff');ctx.fillStyle=sk;rr(340,190,380,290,12);ctx.fill();
  ctx.fillStyle='#ffe14d';circ(460,300,50);ctx.fillStyle='#fff';ctx.fillRect(524,190,12,290);ctx.fillRect(340,330,380,12);
  ctx.fillStyle='#c98a5a';ctx.fillRect(-300,860,VW+600,600);ctx.fillStyle='rgba(0,0,0,.07)';for(let i=0;i<12;i++)ctx.fillRect(i*190,860,8,400);
  ctx.fillStyle='#7b2cbf';rr(180,690,640,200,26);ctx.fill();ctx.fillStyle='#fff';rr(200,640,180,92,32);ctx.fill();ctx.fillStyle='#9b5de5';rr(380,680,450,160,32);ctx.fill();
  ctx.fillStyle='#a0522d';rr(880,760,150,130,12);ctx.fill();
  const ring=t<8.9,sh=ring?Math.sin(t*70)*.2:0;ctx.save();ctx.translate(955,760-(ring?Math.abs(Math.sin(t*35))*16:0));ctx.rotate(sh);
  ctx.fillStyle='#e63946';circ(-26,-78,14);circ(26,-78,14);circ(0,-50,48);ctx.fillStyle='#fff';circ(0,-50,36);ctx.strokeStyle='#222';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(0,-74);ctx.moveTo(0,-50);ctx.lineTo(16,-50);ctx.stroke();ctx.restore();
  if(ring){ctx.strokeStyle='#e63946';ctx.lineWidth=6;for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(955,712,70+j*22,-2.4,-1.9);ctx.stroke();ctx.beginPath();ctx.arc(955,712,70+j*22,-1.25,-.75);ctx.stroke()}}
  const st=prog(t,8.4,9.4),sy=1+.08*Math.sin(st*Math.PI);kid(1250,900,4.3,{h:'m',face:-1,t,shout:st>0&&st<1,sy,sx:1/Math.sqrt(sy)});
  [[1330,700,9.6,22],[1400,600,9.72,34]].forEach(([x,y,ti,r])=>{if(t>=ti){ctx.fillStyle='#fff';circ(x,y,r*eBack(prog(t,ti,ti+.25)))}});
  if(t>=9.85){const k=eBack(prog(t,9.85,10.25))*(t>=10.2?lerp(1,1.3,eBack(prog(t,10.2,10.5))):1);const[a,b]=wob(t,10.2,.15,5,14);
    ctx.save();ctx.translate(1520,360);ctx.scale(k*a,k*b);ctx.fillStyle='#fff';[[-150,20,110],[-40,-50,140],[100,-20,130],[170,50,90],[0,60,120],[-110,80,80]].forEach(([x,y,r])=>circ(x,y,r));
    ctx.fillStyle=YEL;ctx.font='150px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=14;ctx.strokeStyle='#c98a00';ctx.strokeText('₪',0,10);ctx.fillText('₪',0,10);
    coin(-150,40,30,t*5);coin(150,30,34,t*5+1);coin(40,120,26,t*5+2);ctx.restore()}
  ctx.restore()});

sc(11.14,14.8,(t)=>{world(0,t);const dk=prog(t,11.2,11.65),dx=lerp(-260,640,eOut(dk));const[a,b]=dk<1?[1.08,.94]:wob(t,11.65,.25,6,16);
  downer(dx,960-26*4.2,4.2,{t,ph:t*2,hue:225,sx:a,sy:b});const shr=eOut(prog(t,13.95,14.5));kid(1300,960,4.2*lerp(1,.8,shr),{h:'m',face:-1,t,sy:1-.06*shr})});

sc(14.8,18.86,(t)=>{world(0,t);
  const b1=t<16.15?[980,0]:[980-(t-16.15)*1400,(t-16.15)*14],b2=t<17.8?[640,0]:[640-(t-17.8)*1400,(t-17.8)*14];banana(b1[0],975,4,b1[1]);banana(b2[0],975,4,b2[1]);
  let x,rot=0,walk=0;
  if(t<16.1){x=lerp(1520,1030,prog(t,14.8,16.1));walk=t*12}
  else if(t<16.95){x=1030-eOut(prog(t,16.1,16.35))*60;rot=eIn(prog(t,16.1,16.35))*1.45}
  else if(t<17.25){x=970;rot=lerp(1.45,0,eOut(prog(t,16.95,17.25)))}
  else if(t<17.78){x=lerp(970,690,prog(t,17.25,17.78));walk=t*12}
  else{x=690-eOut(prog(t,17.78,18.0))*50;rot=-eIn(prog(t,17.78,18.0))*1.5}
  const s=4.2;kid(x,975,s,{h:'m',face:-1,t,walk,rot});
  if((t>16.35&&t<16.95)||t>18.0){const hx=x+Math.sin(rot)*62*s,hy=975-Math.cos(rot)*62*s;for(let j=0;j<4;j++){const a=t*6+j*Math.PI/2;ctx.save();ctx.translate(hx+Math.cos(a)*110,hy-60+Math.sin(a)*35);ctx.fillStyle=YEL;starPath(22,9,5);ctx.fill();ctx.restore()}}
  [[16.35,1030],[18.0,640]].forEach(([ti,px])=>{const d=t-ti;if(d<0||d>.6)return;ctx.fillStyle=`rgba(255,255,255,${.8*(1-d/.6)})`;for(let j=0;j<5;j++)circ(px+(j-2)*80*(1+d*2),980-d*80,30+d*70)})});

sc(18.86,20.6,(t)=>{grad('#8fe3ff','#c9f3ff');ctx.fillStyle='#7fd65b';ctx.fillRect(-300,930,VW+600,500);
  const k=prog(t,18.95,19.5),sy=lerp(.6,1,eBack(k)),sx=lerp(1.3,1,eBack(k));
  for(let i=0;i<8;i++){const d=t-19.55-i*.05;if(d<0||d>.8)continue;const sd=i%2?1:-1;ctx.fillStyle=`rgba(200,170,120,${.75*(1-d/.8)})`;circ(960+sd*(140+d*420)*(.6+R(i)),1000-R(i+3)*80-d*160,40+d*70)}
  const shk=t>19.55&&t<20.4;kid(960,1010,5.8,{h:'m',t,sx,sy,shout:shk,rot:shk?Math.sin((t-19.55)*40)*.06:0})});

sc(20.6,23.86,(t)=>{const sp=(t-20.6)*2400;grad('#7b6bff','#d0b3ff');
  for(let i=0;i<14;i++){const w=180,h=200+R(i)*300,x=((i*200+sp*.35)%2800)-400;ctx.fillStyle=['#4a3f8f','#5d4fb0','#3a2f78'][i%3];ctx.fillRect(x,830-h,w,h);
    ctx.fillStyle='#ffe98a';for(let r=0;r<h/60-1;r++)for(let q=0;q<3;q++)if((i+r+q)%2)ctx.fillRect(x+22+q*52,830-h+24+r*60,26,30)}
  ctx.fillStyle='#9aa0b8';ctx.fillRect(-300,830,VW+600,400);ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<10;i++){const x=((i*260+sp)%2600)-300;ctx.fillRect(x,930,140,20)}
  speedLines(t,1,18,.55);kid(900,1000,4.8,{h:'m',face:-1,t,walk:t*24,rot:-.08})});

sc(23.86,28.26,(t)=>{grad('#bde0fe','#e7f3ff');const camY=eIO(prog(t,26.1,28.2))*340;ctx.save();ctx.translate(0,camY);
  ctx.fillStyle='#7fd65b';ctx.fillRect(-300,1000,VW+600,700);
  for(let i=0;i<6;i++){const ti=23.95+i*.5;if(t<ti)continue;const fall=prog(t,ti,ti+.32),x=1460-i*180,top=1000-80*(i+1);
    if(fall<1)drop(x,lerp(-camY-150,top,eIn(fall)),1.6);
    else{const[a,b]=wob(t,ti+.32,.3,7,18);ctx.save();ctx.translate(x,1000);ctx.scale(a,b);const g=ctx.createLinearGradient(0,top-1000,0,0);g.addColorStop(0,'#4cc9f0');g.addColorStop(1,'#1982c4');
      ctx.fillStyle=g;rr(-86,top-1000,172,1000-top,18);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';rr(-70,top-990,140,16,8);ctx.fill();ctx.restore()}}
  const P=[[1660,1000]];for(let j=0;j<6;j++)P.push([1460-j*180,1000-80*(j+1)]);let hx=P[0][0],hy=P[0][1],sq=[1,1];
  for(let j=0;j<6;j++){const ts=26.28+j*.32;if(t>=ts){const[x,y]=jump(t,ts,.26,P[j][0],P[j][1],P[j+1][0],P[j+1][1],130);hx=x;hy=y;sq=wob(t,ts+.26,.18,9,22)}}
  kid(hx,hy,3.6,{h:'m',face:-1,t,sx:sq[0],sy:sq[1]});ctx.restore()});

sc(28.26,30.0,(t,l)=>{ctx.save();cam(lerp(1,1.15,eIO(l/1.74)),0,0,0,CX,760);grad('#2d1b4e','#5a4fb0');sparkles(t);
  kid(960,1230,7.5,{h:'m',t,face:1});if(t>28.72){const k=eBack(prog(t,28.72,29.1)),p=1+.15*Math.max(0,Math.sin((t-28.72)*9)),hs=k*p,hy=1230-31*7.5;
    const g=ctx.createRadialGradient(960,hy,0,960,hy,380*hs);g.addColorStop(0,'rgba(255,120,180,.8)');g.addColorStop(1,'rgba(255,120,180,0)');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
    ctx.fillStyle='#ff3d7f';heartPath(960,hy+20*hs,85*hs);ctx.fill()}ctx.restore()});

sc(30.0,32.0,(t)=>{world(3,t);const kick=31.42;
  if(t<kick)stopSign(720,975,2.4);else{const d=t-kick;stopSign(720-d*2600,975-d*1500+d*d*900,2.4,-d*14)}
  const x=t<31.1?lerp(1550,980,prog(t,30.0,31.1)):980,lean=t>31.2&&t<31.6?-Math.sin(prog(t,31.2,31.6)*Math.PI)*.3:0;
  kid(x,975,4.2,{h:'m',face:-1,t,walk:t<31.1?t*12:0,rot:lean,shout:t>31.3});if(t>kick&&t<kick+.4){ctx.fillStyle=YEL;ctx.save();ctx.translate(760,780);ctx.scale(eBack(prog(t,kick,kick+.15)),1);starPath(110,45,8);ctx.fill();ctx.restore()}});

sc(32.0,33.0,(t)=>{rays('#241f6b','#2f2a85',t*.6);['3','2','1'].forEach((n,i)=>{const ti=32.02+i*.33,d=t-ti;if(d<0||d>.33)return;
  const s=eBack(d/.2)*(1+d*.6);ctx.save();ctx.globalAlpha=1-Math.pow(d/.33,3);ctx.translate(CX,CY);ctx.scale(s,s);ctx.font='420px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=40;ctx.lineJoin='round';ctx.strokeStyle=NAVY;ctx.strokeText(n,0,0);ctx.fillStyle=YEL;ctx.fillText(n,0,0);ctx.restore()})});

function jumpers(t,y=1010,s=4,f=4.2){kid(1450,y-Math.abs(Math.sin((t)*f))*130,s,{h:'m',face:-1,t,shout:true,eq:MIC});kid(470,y-Math.abs(Math.sin(t*f+1.2))*130,s,{h:'f',face:1,t,shout:true})}
sc(33.0,36.2,(t)=>{chorusBG(t,t<35.56?0:1);confetti(t,33.02,110,11);confetti(t,35.56,110,23);jumpers(t)});
sc(36.2,38.1,(t)=>{ctx.save();cam(1.06,t<37.42?.07:-.07);chorusBG(t,t<37.42?4:2);
  for(let i=0;i<7;i++)downer(180+i*260,1000-26*3.2-Math.abs(Math.sin(t*6+i))*90,3.2,{fan:true,t:t+i});ctx.restore();confetti(t,36.28,60,31);confetti(t,37.42,60,37)});
sc(38.1,39.74,(t,l)=>{const wi=Math.min(4,Math.floor(l/.33));world(wi,t);speedLines(t,1,16,.5);kid(960,990,4.2,{h:wi%2?'f':'m',face:-1,t,walk:t*24,rot:-.06})});

const MAP=[[1610,760],[1270,430],[950,760],[620,420],[300,720]];
function mapPos(p){const f=p*4,i=Math.min(3,Math.floor(f)),k=f-i,[x0,y0]=MAP[i],[x1,y1]=MAP[i+1];return[lerp(x0,x1,k),lerp(y0,y1,k)-Math.sin(k*Math.PI)*90]}
sc(39.74,42.4,(t)=>{grad('#fff3d6','#ffe8b0');ctx.strokeStyle='rgba(0,0,0,.05)';ctx.lineWidth=2;for(let x=0;x<VW;x+=80){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,VH);ctx.stroke()}for(let y=0;y<VH;y+=80){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(VW,y);ctx.stroke()}
  const pr=eIO(prog(t,39.85,41.95));ctx.lineCap='round';ctx.setLineDash([30,24]);
  [[1,'rgba(201,138,90,.35)'],[pr,'#c0392b']].forEach(([p,col])=>{ctx.strokeStyle=col;ctx.lineWidth=16;ctx.beginPath();for(let s=0;s<=120;s++){if(s/120>p)break;const[x,y]=mapPos(s/120);s?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()});ctx.setLineDash([]);
  MAP.forEach(([x,y],j)=>{const w=WORLDS[j],k=eBack(clamp((pr*4-j+.02)*3)),s=.75+.25*k;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    ctx.fillStyle='rgba(0,0,0,.15)';circ(6,10,96);ctx.fillStyle=w.sky[0];circ(0,0,96);ctx.lineWidth=14;ctx.strokeStyle=k>.05?'#fff':'#e9dcc0';ctx.beginPath();ctx.arc(0,0,96,0,7);ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='70px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(j*10+10),0,4);
    ctx.font='50px AlmB';ctx.direction='rtl';ctx.fillStyle=NAVY;ctx.fillText(w.name,0,150);ctx.restore()});
  const[mx,my]=mapPos(Math.min(.999,pr));kid(mx,my+40,1.7,{h:'m',face:-1,t,walk:t*16});kid(mx+70,my+40,1.7,{h:'f',face:-1,t,walk:t*16+1})});

sc(42.4,43.78,(t)=>{rays('#ffb703','#ffd60a',t*.5);waves(976,768,t,42.42,'rgba(255,110,0,A)',5,1000,1400,28);kid(960,1200,8,{h:'m',t,shout:t>42.42})});
sc(43.78,45.5,(t)=>{grad('#ff85c0','#ff4fa3');sparkles(t,30,9);const k=eBack(prog(t,43.8,44.2)),beat=1+.13*Math.pow(Math.max(0,Math.sin((t-43.78)*Math.PI*2.2)),4),s=k*beat;
  const g=ctx.createRadialGradient(CX,470,0,CX,470,600*s);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  ctx.save();ctx.translate(CX,560);ctx.scale(s,s);ctx.fillStyle='#c9184a';heartPath(8,14,340);ctx.fill();ctx.fillStyle='#ff3d7f';heartPath(0,0,340);ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(-150,-190,48,26,-.6,0,7);ctx.fill();ctx.restore()});
sc(45.5,47.48,(t)=>{ctx.save();cam(1.08,0,0,40);grad('#120d2e','#2d1b4e');ctx.fillStyle='#5a3a8f';ctx.beginPath();ctx.ellipse(960,1030,1000,130,0,0,7);ctx.fill();
  const k=eOut(prog(t,45.5,45.78));ctx.fillStyle=`rgba(255,244,190,${.32*k})`;ctx.beginPath();ctx.moveTo(880,-60);ctx.lineTo(1040,-60);ctx.lineTo(1300,1020);ctx.lineTo(620,1020);ctx.closePath();ctx.fill();
  ctx.fillStyle=`rgba(255,244,190,${.5*k})`;ctx.beginPath();ctx.ellipse(960,1020,340,60,0,0,7);ctx.fill();sparkles(t,24,77);
  kid(960,1010,5,{h:'f',t,face:1,shout:t>46.52&&t<47.3});ctx.restore()});
sc(47.48,51.0,(t)=>{if(t<50.42){rays('#241f6b','#2f2a85',t*.15);[47.7,48.5,49.3].forEach((tj,j)=>{if(t<tj)return;const s=eBack(prog(t,tj,tj+.35))*(1+(t-tj)*.14),tr=t>49.9?Math.sin(t*80+j)*8:0;
    ctx.save();ctx.translate([1180,960,740][j]+tr,560+tr*.6);ctx.scale(s,s);ctx.fillStyle='#fff';circ(0,0,70);ctx.lineWidth=12;ctx.strokeStyle=NAVY;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.stroke();ctx.restore()})}
  else{chorusBG(t,3);confetti(t,50.42,140,41);jumpers(t)}});
function school(t,l){world(1,t);const x=t<52.6?lerp(1750,960,eOut(prog(t,51.5,52.6))):960;kid(x,990,4.2,{h:'f',face:-1,t,walk:t<52.6?t*12:0})}
sc(51.0,54.7,(t)=>{const k=prog(t,51.0,51.5),c=Math.cos(k*Math.PI);fill('#120d2e');ctx.save();ctx.translate(CX,CY);ctx.scale(Math.max(.002,Math.abs(c)),1);ctx.translate(-CX,-CY);
  if(c>0){chorusBG(t,3);jumpers(t)}else school(t);ctx.restore();
  if(t>52.96){[52.96,54.14].forEach((ti,j)=>{const d=t-ti;if(d<0||d>.8)return;ctx.save();ctx.globalAlpha=1-d/.8;ctx.translate(CX,200);ctx.scale(1+d*1.4,1+d*1.4);ctx.font='110px AlmB';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillText(j?'לכם':'ואמרתי',0,0);ctx.restore()})}});
sc(54.7,55.8,(t,l)=>{ctx.save();cam(lerp(1,1.15,eIO(l/1.1)));grad('#2d1b4e','#6a4c93');sparkles(t,30,3);
  const n=Math.round(lerp(1,10,eIO(prog(t,54.75,55.45))));const pk=wob(t,55.45,.2,7,18);ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
  ctx.font='110px AlmB';ctx.fillStyle='#fff';ctx.fillText('שלב',CX,250);ctx.save();ctx.translate(CX,560);ctx.scale(pk[0],pk[1]);ctx.font='480px AlmU';ctx.lineWidth=44;ctx.lineJoin='round';ctx.strokeStyle=NAVY;ctx.strokeText(String(n),0,0);ctx.fillStyle=YEL;ctx.fillText(String(n),0,0);ctx.restore();ctx.restore()});

// downers + bubbles + "I'll make it!" (55.8–63.3), one continuous set
const DP=[[170,300],[1750,300],[150,820],[1770,820],[480,990],[1440,990],[700,240],[1220,240]];
const BT=['אין סיכוי!','חלומות זה לא כסף!','זה לא בשבילך!','זה לא יקרה!','מי צריך חלומות?','חחח','אין מצב','בחיים לא','נו באמת...','זה לא רציני','תרדו מזה','עזבו'];
const BP=[[520,360],[1400,350],[330,560],[1600,560],[760,470],[1180,470],[560,720],[1360,720],[960,330],[300,400],[1640,420],[960,610]];
sc(55.8,63.3,(t)=>{let z=1,px=CX,py=CY;
  if(t>=57.6&&t<59.6)z=lerp(1,1.1,eIO(prog(t,57.6,59.6)));else if(t>=59.6&&t<61.3){z=lerp(1.1,1.6,eIO(prog(t,59.6,60.2)));py=700}else if(t>=61.3){z=t<62.24?1.25:lerp(1.25,1,eOut(prog(t,62.24,62.7)));py=700}
  ctx.save();cam(z,0,0,0,px,py);world(1,t);const blow=prog(t,62.24,62.9),mx=956,my=1000-54*4;
  DP.forEach(([x,y],i)=>{const ti=55.9+i*.17;if(t<ti)return;const k=eBack(prog(t,ti,ti+.3)),[a,b]=wob(t,ti+.3,.2,6,16),dx=Math.sign(x-mx)*140*eOut(blow);downer(x+dx,y,2.8*k,{t,ph:t*2+i,hue:200+i*12,sx:a,sy:b,rot:Math.sign(x-mx)*.25*eOut(blow)})});
  kid(960,1000,4,{h:'f',face:-1,t,shout:t>61.36,rot:t>59.6&&t<61.3?Math.sin((t-59.6)*6)*.1:0});
  if(t>62.24)waves(mx,my,t,62.24,'rgba(255,200,0,A)',4,1500,1800,34);
  BP.forEach(([x,y],i)=>{const ti=57.62+i*.13;if(t<ti)return;let s=eBack(prog(t,ti,ti+.25));if(t>59.6)s*=lerp(1,.6,eOut(prog(t,59.6,60.3)));
    const a=Math.atan2(y-my,x-mx),d=eIn(blow)*2600;bub(x+Math.cos(a)*d,y+Math.sin(a)*d,BT[i],46,'#e8ecf5','#4a4f66',s,blow*(i%2?3:-3),1-blow*.5)});
  ctx.restore()});
sc(63.3,65.0,(t)=>{world(1,t);const ring=[[300,830],[560,620],[820,520],[1100,520],[1360,620],[1620,830]];
  ring.forEach(([x,y],i)=>{const ts=64.18+i*.07,on=t>=ts,k=prog(t,ts,ts+.4),s=on?eBack(k)*.25+.75+.25*(1-k):1;
    downer(x,y-Math.abs(Math.sin(t*6+i))*(on?40:0),2.8*s,{t:t+i,fan:on,hue:210+i*10,rot:on?eOut(k)*Math.PI*2:0});
    if(on&&k<1){ctx.strokeStyle=`rgba(255,255,255,${1-k})`;ctx.lineWidth=12;ctx.beginPath();ctx.arc(x,y,60+k*160,0,7);ctx.stroke()}});
  [0,1,2,3,4,5].forEach(i=>{const d=t-64.4-i*.07;if(d<0)return;ctx.fillStyle='#ff3d7f';heartPath(ring[i][0]+Math.sin(d*5+i)*30,ring[i][1]-140-d*300,30+d*10);ctx.fill()});
  const[jx,jy]=t>64.2?jump(t,64.2,.45,960,1000,960,1000,160):[960,1000];kid(jx,jy,4,{h:'f',face:-1,t,shout:t>64.2})});
sc(65.0,66.5,(t)=>{ctx.save();cam(1,0,Math.sin((t-65)*3)*60);rays('#ff85c0','#ffb3d9',t*.3);
  for(let i=0;i<8;i++)downer(100+i*245,880-Math.abs(Math.sin(t*7+i*.5))*70,2.6,{fan:true,t:t+i,rot:Math.sin(t*7+i)*.15});
  kid(960,1040-Math.abs(Math.sin(t*7))*40,4.4,{h:'f',face:Math.sin(t*3.5)>0?1:-1,t,walk:t*14,rot:Math.sin(t*7)*.1,shout:Math.sin(t*3.5)>0});ctx.restore()});
sc(66.5,68.7,(t)=>{rays('#ffd6ef','#ffc2e5',t*.2);
  for(let i=0;i<8;i++){const ti=66.55+i*.1,k=eOut(prog(t,ti,ti+.5));if(t<ti)continue;const a=i/8*Math.PI*2,sx=CX+Math.cos(a)*1500,sy=CY+Math.sin(a)*900,ex=CX+Math.cos(a)*780,ey=560+Math.sin(a)*400;
    ctx.save();ctx.translate(lerp(sx,ex,k),lerp(sy,ey,k));ctx.rotate((1-k)*6+a*.2);ctx.fillStyle='#fff';rr(-70,-90,140,180,10);ctx.fill();ctx.strokeStyle='#bcd4ff';ctx.lineWidth=4;for(let q=0;q<6;q++){ctx.beginPath();ctx.moveTo(-55,-60+q*26);ctx.lineTo(55,-60+q*26);ctx.stroke()}ctx.fillStyle=RAINBOW[i%6];ctx.fillRect(-70,-90,16,180);ctx.restore()}
  ctx.save();ctx.translate(CX,600);ctx.rotate(-.04);ctx.fillStyle='rgba(0,0,0,.15)';rr(-390,-210,800,440,24);ctx.fill();ctx.fillStyle='#fffdf5';rr(-400,-220,800,440,24);ctx.fill();
  ctx.strokeStyle='#ffb3d9';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-330,120);ctx.lineTo(330,120);ctx.stroke();
  const sp=prog(t,67.28,68.2);if(sp>0){ctx.strokeStyle=NAVY;ctx.lineWidth=13;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();let px=0,py=0;
    for(let s=0;s<=200;s++){const u=s/200;if(u>sp)break;px=-320+u*640+Math.sin(u*Math.PI*8)*28;py=40-Math.sin(u*Math.PI*6)*75*(1-u*.4)-Math.cos(u*Math.PI*2)*20;s?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
    if(sp<1){ctx.save();ctx.translate(px,py);ctx.rotate(-.7);ctx.fillStyle='#ff4fa3';rr(-10,-130,20,120,6);ctx.fill();ctx.fillStyle='#333';ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(10,-10);ctx.lineTo(0,10);ctx.fill();ctx.restore()}}
  ctx.restore();coinBurst(t,67.88,26,71,CX,700)});
sc(68.7,70.5,(t)=>{fill('#120d2e');const r=eOut(prog(t,68.72,69.1))*440;if(r>1){ctx.save();ctx.beginPath();ctx.arc(CX,470,r,0,7);ctx.clip();grad('#ffe0a8','#ffb36b');sparkles(t,18,40);grandma(CX,830,5.2,t);ctx.restore();
  ctx.strokeStyle='#fff';ctx.lineWidth=16;ctx.beginPath();ctx.arc(CX,470,r,0,7);ctx.stroke()}});
sc(70.5,73.0,(t)=>{grad('#bde0fe','#e0f4ff');const lvl=lerp(1130,560,eIO(prog(t,70.6,72.9))),amp=t>72.82?lerp(1,2.6,eOut(prog(t,72.82,73)))*20:20;
  for(let i=0;i<14;i++){const ti=70.58+i*.17,k=prog(t,ti,ti+.4);if(t<ti||k>=1)continue;drop(110+R(i+100)*1700,lerp(-80,lvl,eIn(k)),1.4)}
  const g=ctx.createLinearGradient(0,lvl,0,VH);g.addColorStop(0,'#4cc9f0');g.addColorStop(1,'#1258a0');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-50,VH+50);
  for(let x=-50;x<=VW+50;x+=20)ctx.lineTo(x,lvl+Math.sin(x*.01+t*4)*amp+Math.sin(x*.023-t*3)*amp*.5);ctx.lineTo(VW+50,VH+50);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=8;ctx.beginPath();for(let x=-50;x<=VW+50;x+=20){const y=lvl+Math.sin(x*.01+t*4)*amp+Math.sin(x*.023-t*3)*amp*.5;x>-50?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()});
sc(73.0,75.7,(t,l)=>{ctx.save();cam(lerp(1,1.08,l/2.7),0,0,0,CX,900);grad('#c9f3ff','#8fe3ff');ctx.fillStyle='#7fd65b';ctx.fillRect(-300,1000,VW+600,400);
  [[73.36,1520,700],[74.38,420,760],[75.28,1560,930]].forEach(([ti,x,y])=>{if(t>=ti){const k=eBack(prog(t,ti,ti+.3));drop(x,y,2.4*k)}});
  kid(960,1050,3.8,{h:'f',face:-1,t,walk:t*28,rot:Math.sin(t*14)*.07,sx:1+Math.sin(t*28)*.03});ctx.restore()});
sc(75.7,79.0,(t)=>{const frz=t>=75.78&&t<76.42;ctx.save();if(t<76.42&&t>=75.78)cam(1.9,0,0,0,960,820);
  grad('#c9f3ff','#8fe3ff');ctx.fillStyle='#7fd65b';ctx.fillRect(-300,1000,VW+600,400);
  if(t>76.9){const k=prog(t,76.9,77.25),[a,b]=k<1?[.92,1.1]:wob(t,77.25,.3,6,16);toilet(1500,lerp(-200,1010,eIn(k)),3.6,a,b)}
  let x=960,f=-1,walk=t*28,rot=Math.sin(t*14)*.07;if(t>77.8){x=lerp(960,1300,eIO(prog(t,77.8,78.6)));f=1;walk=t*30;rot=.08}if(t>78.6){walk=0;rot=0}
  kid(x,1050-(t>78.6?Math.abs(Math.sin(t*10))*50:0),3.8,{h:'f',face:f,t,walk,rot,shout:t>78.6});ctx.restore();
  if(frz){ctx.fillStyle='rgba(90,90,110,.4)';ctx.fillRect(0,0,VW,VH);ctx.fillStyle='#fff';rr(80,80,34,110,8);ctx.fill();rr(136,80,34,110,8);ctx.fill()}});
sc(79.0,86.7,(t)=>{const camY=t>85.54?-eOut(prog(t,85.54,86.3))*40:0;ctx.save();cam(1+(t>85.54?.06*eOut(prog(t,85.54,86.3)):0),0,0,camY);world(5,t);
  const resp=[81.86,83.74],up=resp.some(r=>t>r&&t<r+.6)||t>85.54;
  for(let i=0;i<7;i++){const x=150+i*270,j=up?Math.abs(Math.sin((t-79)*8+i))*80:Math.abs(Math.sin(t*3+i))*10;downer(x,860-j,2.4,{fan:true,t:t+i})}
  const bx=lerp(2200,1700,eOut(prog(t,82.3,82.9)));if(t>82.3){const bh=(t>83.74&&t<84.3)?Math.sin(prog(t,83.74,84.3)*Math.PI)*60:t>85.54?Math.abs(Math.sin((t-85.54)*8))*90:0;bossD(bx,1010-64*1.8-bh,1.8,{t,def:t>83.74})}
  const jy=t>85.54?Math.abs(Math.sin((t-85.54)*8))*140:0;kid(1180,1010-jy,4,{h:'m',face:-1,t,shout:up});kid(740,1010-jy,4,{h:'f',face:1,t,shout:up});ctx.restore();
  if(t>85.54)confetti(t,85.54,120,51)});
sc(86.7,88.3,(t)=>{chorusBG(t,t<87.54?0:2);confetti(t,86.72,140,61);coinBurst(t,87.54,30,63,CX,900);
  kid(1150,1010-Math.abs(Math.sin(t*5))*120,4.2,{h:'m',face:-1,t,shout:true,eq:MIC});kid(770,1010-Math.abs(Math.sin(t*5+1))*120,4.2,{h:'f',face:1,t,shout:true})});
const IDS=Object.keys(ITEMS);
function randEq(seed){const eq={};['hat','glasses','shirt','shoes','back','hand'].forEach((s,j)=>{const ids=IDS.filter(k=>ITEMS[k].slot===s);eq[s]=ids[Math.floor(R(seed*7.3+j*1.7)*ids.length)]});return eq}
sc(88.3,90.1,(t)=>{chorusBG(t,1);const n=Math.floor((t-88.3)*4);[[1150,'m',-1],[770,'f',1]].forEach(([x,h,f],i)=>{const[a,b]=wob(t,88.3+n*.25,.14,10,20);
  kid(x,1010,4.2,{h,eq:randEq(n*2+i+1),t,face:f,sx:a,sy:b,shout:n%2===0});const d=t-(88.3+n*.25);if(d<.15){ctx.fillStyle=`rgba(255,255,255,${.8*(1-d/.15)})`;circ(x,800,200*(.6+d*3))}})});
sc(90.1,91.7,(t)=>{world(3,t,-(t-90.1)*400);speedLines(t,1,16,.5);kid(lerp(2150,-250,prog(t,90.15,91.65)),1000,4.4,{h:'m',eq:{ride:itemBy('skate'),hat:CROWN},face:-1,t})});
sc(91.7,94.0,(t)=>{world(4,t);if(t<92.85){speedLines(t,-1,16,.5);kid(lerp(-250,2150,prog(t,91.72,92.85)),1000,4.4,{h:'f',eq:{ride:itemBy('duck')},face:1,t})}
  else{speedLines(t,1,16,.5);kid(lerp(2150,-250,prog(t,92.85,93.98)),760+Math.sin(t*5)*30,4.4,{h:'m',eq:{ride:itemBy('carpet')},face:-1,t})}});
sc(94.0,95.9,(t)=>{rays('#ff7a1a','#ffb703',t*.6);waves(1293,1180-54*6.5,t,94.04,'rgba(255,90,0,A)',4,1000,1300,24);waves(627,1180-54*6.5,t,94.2,'rgba(255,255,255,A)',4,1000,1300,24);
  kid(1280,1180,6.5,{h:'m',face:-1,t,shout:true});kid(640,1180,6.5,{h:'f',face:1,t,shout:true})});
sc(95.9,97.4,(t)=>{grad('#ff85c0','#ffd6ef');for(let i=0;i<40;i++){const st=95.95+R(i+300)*1.2,d=t-st;if(d<0)continue;const x=120+(i%8)*240+Math.sin(d*4+i)*40;ctx.fillStyle=i%3?'#ff3d7f':'#fff';heartPath(x,880-d*(500+R(i)*300),26+R(i+7)*30);ctx.fill()}
  for(let i=0;i<8;i++)downer(120+i*240,950-Math.abs(Math.sin(t*6+i))*50,2.6,{fan:true,t:t+i})});
sc(97.4,101.7,(t)=>{ctx.save();cam(1.06,0,0,30);grad('#120d2e','#2d1b4e');const bk=prog(t,99.6,100);
  if(bk>0)for(let j=0;j<6;j++){const a=-Math.PI/2+Math.sin(t*1.6+j)*.9;ctx.fillStyle=RAINBOW[j];ctx.globalAlpha=.22*bk;ctx.beginPath();ctx.moveTo(960+(j-2.5)*200,1100);ctx.lineTo(960+(j-2.5)*200+Math.cos(a-.08)*2000,1100+Math.sin(a-.08)*2000);ctx.lineTo(960+(j-2.5)*200+Math.cos(a+.08)*2000,1100+Math.sin(a+.08)*2000);ctx.fill();ctx.globalAlpha=1}
  sparkles(t,30,15);ctx.fillStyle='#c98a00';rr(650,830,620,280,20);ctx.fill();ctx.fillStyle=YEL;rr(660,840,600,260,18);ctx.fill();ctx.fillStyle=NAVY;ctx.font='200px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('1',960,975);
  kid(1100,830-bob(t,0,14,4),4,{h:'m',face:-1,t,eq:{hat:CROWN},shout:t>98.5});kid(820,830-bob(t,1,14,4),4,{h:'f',face:1,t,eq:{hat:CROWN},shout:t>98.5});ctx.restore()});
sc(101.7,110.5,(t)=>{const seg=t<103.4?0:t<105.28?1:t<107.0?2:t<108.94?3:4;
  if(seg===1||seg===3){rays('#1b1f5a','#241f6b',t*.3);const T=seg===1?[103.4,103.62,103.98,104.38]:[107.04,107.38,107.68,107.88];let last=-9;
    T.forEach((ti,i)=>{if(t<ti)return;last=ti;const k=eBack(prog(t,ti,ti+.25)),x=1500-i*340,c=RAINBOW[(i+seg)%6];ctx.save();ctx.translate(x,400);ctx.scale(k,k);ctx.rotate(Math.sin(t*6+i)*.12);
      ctx.font='260px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText('♪',0,0);ctx.font='120px AlmU';ctx.direction='rtl';ctx.lineWidth=16;ctx.lineJoin='round';ctx.strokeStyle=NAVY;ctx.strokeText('טו',0,230);ctx.fillStyle='#fff';ctx.fillText('טו',0,230);ctx.restore()});
    const bj=last>0?Math.exp(-(t-last)*6)*Math.abs(Math.sin((t-last)*12))*90:0;kid(1300,1020-bj,3.4,{h:'m',face:-1,t,shout:bj>20});kid(620,1020-bj,3.4,{h:'f',face:1,t,shout:bj>20})}
  else{ctx.save();if(seg===4)cam(lerp(1,1.08,eOut(prog(t,108.94,110.4))));chorusBG(t,seg===0?1:seg===2?2:0);jumpers(t);ctx.restore();
    confetti(t,101.72,120,81);confetti(t,105.28,120,83);confetti(t,108.94,170,85,CX,500,1.2);coinBurst(t,109.8,40,87,CX,950)}});
sc(110.5,116.1,(t)=>{fill('#0b0a24');const g=ctx.createRadialGradient(CX,620,0,CX,620,900);g.addColorStop(0,'rgba(120,90,220,.55)');g.addColorStop(1,'rgba(120,90,220,0)');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);sparkles(t,30,21);
  const fk=prog(t,110.7,111.1),[a,b]=fk<1?[.9,1.12]:wob(t,111.1,.25,6,16),open=eOut(prog(t,112.2,112.6));
  if(t>112.5)for(let i=0;i<34;i++){const st=112.5+i*.055,d=t-st;if(d<0)continue;const an=-Math.PI/2+(R(i+400)-.5)*2.2,sp=900+R(i+9)*700;bill(CX+Math.cos(an)*sp*d,760+Math.sin(an)*sp*d+700*d*d,1.3,d*(3+R(i)*4))}
  if(t>110.7)safeBox(CX,lerp(-300,1000,eIn(fk)),1.9,open,t,a,b);
  if(t>112.4){const v=t<114.25?Math.floor(100000*Math.pow(prog(t,112.4,114.25),2.2)/10)*10:100000,[pa,pb]=t<114.25?[.82,.82]:wob(t,114.25,.3,6,16).map(q=>q*1.0);
    ctx.save();ctx.translate(CX,340);ctx.scale(pa,pb);ctx.direction='ltr';ctx.font='230px AlmU';ctx.textAlign='center';ctx.textBaseline='middle';const s=v.toLocaleString('en-US')+' ₪';
    ctx.lineWidth=36;ctx.lineJoin='round';ctx.strokeStyle='#5a3a00';ctx.strokeText(s,0,0);ctx.fillStyle=YEL;ctx.fillText(s,0,0);ctx.restore()}
  if(t>114.25){rain(t,114.25,116.1,40,91,'coin',900);confetti(t,114.25,170,93,CX,340);[[1500,'m',-1],[420,'f',1]].forEach(([x,h,f],i)=>{const[jx,jy]=jump(t,114.4+i*.08,.45,x+(f<0?600:-600),1050,x,1050,300);kid(jx,jy-(t>115?Math.abs(Math.sin(t*6+i))*60:0),3.6,{h,face:f,t,shout:true})})}});
sc(116.1,120.1,(t)=>{rays('#ffb703','#ffd60a',t*.3);rain(t,116.1,120,24,95,'coin',500);
  [[1130,'m',-1],[790,'f',1]].forEach(([x,h,f],i)=>{const s=4.2,y=1010-bob(t,i,12,4);kid(x,y,s,{h,face:f,t});const hx=x+f*20*s,hy=y-24*s;bag(hx,hy,3.2,i?'#ff4fa3':'#3a86ff','100K');bag(x-f*20*s,hy,3,i?'#7b2cbf':'#06d6a0','₪')});
  if(t>117.3){const k=prog(t,117.3,117.8),[a,b]=k<1?[1,1]:wob(t,117.8,.18,6,14);bossD(lerp(-350,330,eOut(k)),1010-64*2.4,2.4,{t,def:true,sx:a,sy:b})}});

function frame(t){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.direction='ltr';ctx.fillStyle='#000';ctx.fillRect(0,0,VW,VH);
  const[sx,sy]=shakeAt(t);ctx.save();ctx.translate(sx,sy);const s=S.find(q=>t>=q[0]&&t<q[1])||S[S.length-1];
  ctx.save();s[2](t,t-s[0]);ctx.restore();ctx.direction='rtl';C.forEach(c=>cap(t,c));ctx.restore();
  let fl=0;for(const[ti,a]of FLASHES){const d=t-ti;if(d>=0&&d<.5)fl+=a*Math.exp(-d*9)}if(fl>0){ctx.fillStyle=`rgba(255,255,255,${Math.min(.9,fl)})`;ctx.fillRect(0,0,VW,VH)}
  const v=ctx.createRadialGradient(CX,CY,600,CX,CY,1150);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.28)');ctx.fillStyle=v;ctx.fillRect(0,0,VW,VH)}

// ---------- vertical 9:16 (1080x1920): captions on top, picture band in the middle, title at the bottom ----------
let OC=null;
function frameV(t,M){
  if(!OC){OC=document.createElement('canvas');OC.width=VW;OC.height=VH}
  ctx=OC.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.direction='ltr';ctx.fillStyle='#000';ctx.fillRect(0,0,VW,VH);
  const[sx,sy]=shakeAt(t);ctx.save();ctx.translate(sx,sy);const s=S.find(q=>t>=q[0]&&t<q[1])||S[S.length-1];ctx.save();s[2](t,t-s[0]);ctx.restore();ctx.restore();
  ctx=M;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
  ctx.filter='blur(30px) brightness(.72)';ctx.drawImage(OC,(1080-3414)/2,0,3414,1920);ctx.filter='none';
  const bw=1460,bh=821,by=760;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,by+10,1080,bh);ctx.drawImage(OC,(1080-bw)/2,by,bw,bh);
  ctx.save();ctx.translate(sx*.6,sy*.6);ctx.direction='rtl';const kc=.9;ctx.translate(540,0);ctx.scale(kc,kc);ctx.translate(-960,0);
  C.forEach(c=>{if(!c.box)cap(t,Object.assign({},c,{y:(110+(c.y??540)*.58)/kc,maxW:1150}))});ctx.restore();
  C.forEach(c=>{if(c.box){ctx.save();ctx.translate((1080-bw)/2+sx*.76,by+sy*.76);ctx.scale(bw/VW,bw/VW);ctx.direction='rtl';cap(t,Object.assign({},c,{size:c.size*1.25}));ctx.restore()}});
  ctx.save();ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  ctx.font='86px AlmU';ctx.lineWidth=14;ctx.strokeStyle=NAVY;ctx.strokeText('מי שיגיע רחוק',540,1700);ctx.fillStyle=YEL;ctx.fillText('מי שיגיע רחוק',540,1700);
  ctx.font='52px AlmL';ctx.lineWidth=8;ctx.strokeText('המשחק של יונתן והדס 🎮',540,1800);ctx.fillStyle='#fff';ctx.fillText('המשחק של יונתן והדס 🎮',540,1800);ctx.restore();
  let fl=0;for(const[ti,a]of FLASHES){const d=t-ti;if(d>=0&&d<.5)fl+=a*Math.exp(-d*9)}if(fl>0){ctx.fillStyle=`rgba(255,255,255,${Math.min(.9,fl)})`;ctx.fillRect(0,0,1080,1920)}
}
