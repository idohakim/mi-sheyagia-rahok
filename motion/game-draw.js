// AUTO-GENERATED from index.html by build-draw.py – do not edit
let ctx=null;const W=800,H=500;const G={t:0,state:'play',level:0,clouds:[]};
// ---------- worlds & levels ----------
const WORLDS=[
  {name:'השכונה',          sky:['#8fe3ff','#c9f3ff'], ground:'#7fd65b', bg:0, msg:()=>HN()+g(' אסף',' אספה')+' את דמי הכיס הראשונים!'},
  {name:'בית הספר',        sky:['#ffb36b','#ffe0a8'], ground:'#e8c27a', bg:1, sign:'בית ספר "העתיד"', msg:()=>HN()+g(' פתח',' פתחה')+' דוכן לימונדה מצליח!'},
  {name:'הקניון',          sky:['#ff9ad5','#ffd6ef'], ground:'#d9c7ff', bg:1, sign:'קניון "הכל במבצע"', msg:()=>HN()+g(' מכר',' מכרה')+' 1000 צמידים מגומי!'},
  {name:'העיר הגדולה',     sky:['#7b6bff','#d0b3ff'], ground:'#9aa0b8', bg:2, msg:()=>HN()+g(' פתח',' פתחה')+' משרד עם כיסא מסתובב!'},
  {name:'פסגת ההצלחה',     sky:['#1b1f5a','#5a4fb0'], ground:'#5b6fa8', bg:2, msg:()=>HN()+g(' הגיע',' הגיעה')+' לפסגה... אבל מישהו מחכה שם!'},
  {name:'הכנסת',           sky:['#2b2d42','#8d99ae'], ground:'#c9b37a', bg:3, msg:()=>HN()+g(' שכנע',' שכנעה')+' את כל הפוליטיקאים!'}
];
let hero='m';const HEROES={m:{name:'יונתן',emoji:'👦'},f:{name:'הדס',emoji:'👧'}};
const g=(m,f)=>hero==='f'?f:m,HN=()=>HEROES[hero].name;
const TOTAL=50,FINAL=60,BONUS_N=[5,7,9,11,13,15,18,21,24,28],BASE_SPEED=200,MAX_SPEED=480,MAX_SHOUTS=3,MAX_LIVES=5,SHOUT_R=150;
function levelCfg(i){
  if(i>=TOTAL){ // bonus world "the Knesset": 10 very hard levels, money goal doubles from 10 ₪
    const k=Math.min(9,i-TOTAL),goal=10*Math.pow(2,k);
    return {name:WORLDS[5].name,world:WORLDS[5],bonus:true,final:k===9,goal,coinV:Math.ceil(goal/BONUS_N[k]),
      downers:k===9?6:5+Math.floor(k*0.8),speed:150+k*9,hearts:true,boss:false};
  }
  const w=WORLDS[Math.min(WORLDS.length-1,Math.floor(i/10))];
  const k=Math.min(68,i*1.42); // difficulty curve squeezed into 50 levels
  return {name:w.name,world:w,goal:6+Math.floor(k*0.3),downers:Math.min(10,2+Math.floor(k/7)),
    speed:Math.min(175,60+k*1.7),hearts:i>=9,boss:i===TOTAL-1};
}
const DOWN_TALK=()=>[g('לא תצליח!','לא תצליחי!'),g('תהיה ריאלי...','תהיי ריאלית...'),'חלומות זה לא כסף!',g('מי אתה בכלל?','מי את בכלל?'),'זה לא בשבילך!',g('עזוב, אין סיכוי','עזבי, אין סיכוי'),g('יאללה, תוותר','יאללה, תוותרי'),'איזה בגדים מצחיקים'];
const FAN_TALK=()=>[g('וואו, אתה תותח!','וואו, את תותחית!'),'סליחה, טעיתי!','אני המעריץ שלך!',g('איזה אלוף!','איזו אלופה!'),g('קח אותי איתך!','קחי אותי איתך!'),'איזה סטייל!'];
const SHOUT_TALK=()=>[g('אני אצליח!','אני אצליח!'),'תראו אותי!',g('אני הבוס!','אני הבוסית!'),'רק קדימה!',g('אני אהיה הכי גדול!','אני אהיה הכי גדולה!')];
const POL_TALK=()=>['תצביעו לי!','זה לא בתקציב!','נעביר את זה לוועדה','לא עכשיו!','יש דברים חשובים יותר','בקדנציה הבאה','נבדוק את זה...'];
const PM_TALK=()=>['אין תקציב!','נקים ועדה!','אחרי הבחירות!','מס חדש!','תחכו בתור!','אולי בשנה הבאה'];
const BOSS_TALK=()=>['אין סיכוי!',g('חחח, תוותר!','חחח, תוותרי!'),'זה לא יקרה!','מי צריך חלומות?',g('תהיה רציני!','תהיי רצינית!')];

// ---------- shop catalog: 7 categories x 10 = 70 items ----------
const TIERS=[4,6,8,10,13,16,20,25,30,40],RIDE_TIERS=[15,20,25,30,40,50,60,70,85,100];
const CATS=[
 {id:'hat',name:'🧢 כובעים',items:[['כובע מצחייה כחול','cap','#3a86ff'],['כובע גרב','beanie','#e63946'],['כובע יום הולדת','party','#ff4fa3'],['כובע בוקרים','cowboy','#8b5a2b'],['כובע שף','chef','#ffffff'],['כובע פיראט','pirate','#222222'],['כובע פרופלור','propeller','#ffbe0b'],['מגבעת קוסם','top','#7b2cbf'],['קסדת ויקינג','viking','#adb5bd'],['כתר זהב','crown','#ffd21f']]},
 {id:'glasses',name:'🕶️ משקפיים',items:[['משקפי חנון','round','#333333'],['משקפי שמש','sun','#111111'],['משקפי לבבות','heart','#ff2e63'],['משקפי כוכבים','star','#ffd21f'],['משקפי תלת־מימד','3d','#ffffff'],['מונוקל אצילי','monocle','#c9a227'],['משקפי סקי','ski','#ff8c00'],['משקפי פיקסלים','pixel','#000000'],['תחפושת סודית','disguise','#333333'],['משקפי לייזר','laser','#ff0040']]},
 {id:'shirt',name:'👕 חולצות',items:[['חולצת כוכב','tee','#4cc9f0','★'],['חולצת לב','tee','#ff70a6','♥'],['חולצת ברק','tee','#ffd60a','⚡'],['חולצת פסים','stripes','#2a9d8f','~'],['חולצת פיצה','tee','#f4a261','🍕'],['חולצת דינוזאור','tee','#80ed99','🦖'],['חולצת אש','tee','#e63946','🔥'],['חולצת קשת','rainbow','#ffffff','🌈'],['חולצת מלך','tee','#7b2cbf','👑'],['חולצת יהלום','tee','#48cae4','💎']]},
 {id:'shoes',name:'👟 נעליים',items:[['סניקרס אדומות','sneaker','#e63946'],['כפכפים','flip','#ffb703'],['מגפי גשם','boots','#ffd60a'],['נעלי ליצן','clown','#ff006e'],['סנפירים','flippers','#38b000'],['נעלי ענן','cloud','#ffffff'],['נעלי קפיץ','spring','#8d99ae'],['נעליים זוהרות','glow','#00f5d4'],['נעלי זהב','gold','#ffd21f'],['נעלי טילים','rocket','#adb5bd']]},
 {id:'back',name:'🎒 על הגב',items:[['תיק גב','backpack','#3a86ff'],['בלון','balloon','#ff006e'],['דגל','flag','#06d6a0'],['שריון צב','shell','#2d6a4f'],['גיטרה','guitar','#bc6c25'],['שק כסף','moneybag','#a47148'],['גלימת גיבור','cape','#d00000'],['גלימת קשת','rainbowcape','#ffffff'],['כנפי מלאך','wings','#ffffff'],["ג'טפק",'jetpack','#adb5bd']]},
 {id:'hand',name:'✋ ביד',items:[['בננה','banana','#ffd60a'],['גלידה','icecream','#ff8fab'],['משולש פיצה','pizza','#f4a261'],['עוף גומי','chicken','#ffd000'],['טלפון','phone','#222222'],['מטרייה','umbrella','#7209b7'],['מיקרופון','mic','#555555'],['שרביט קסמים','wand','#ffd21f'],['מגפון','megaphone','#ff7a1a'],['גביע ניצחון','trophy','#ffd21f']]},
 {id:'ride',name:'🛹 כלי רכיבה',items:[['סקייטבורד','skate','#ff006e'],['רולרבליידס','rollers','#3a86ff'],['קורקינט','scooter','#06d6a0'],['סקייטבורד להבות','flameskate','#222222'],['הוברבורד','hover','#7b2cbf'],['שטיח מעופף','carpet','#d00000'],['ענן מעופף','cloudride','#ffffff'],['ברווז גומי טורבו','duck','#ffd000'],['טיל קטן','rocketride','#e5e5e5'],['סקייט יהלום','diamond','#48cae4']]}
];
const ITEMS={};
CATS.forEach(c=>c.items.forEach((it,i)=>{
  const bonus=(c.id==='ride'?RIDE_TIERS:TIERS)[i];
  const price=Math.round((Math.pow(bonus,1.7)*0.9+10)/5)*5;
  const id=c.id+'_'+i;
  ITEMS[id]={id,slot:c.id,name:it[0],s:it[1],c:it[2],e:it[3],bonus,price};
}));

// ---------- drawing helpers ----------
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h)}
function circ(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function bubble(x,y,txt,bg,fg){
  ctx.font='bold 16px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(txt).width+20;
  ctx.fillStyle=bg;rr(x-w/2,y-16,w,30,14);ctx.fill();
  ctx.beginPath();ctx.moveTo(x-6,y+13);ctx.lineTo(x+6,y+13);ctx.lineTo(x,y+24);ctx.fill();
  ctx.fillStyle=fg;ctx.fillText(txt,x,y);
}
function starPath(r1,r2,n=5){ctx.beginPath();for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=i*Math.PI/n-Math.PI/2;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath()}
function heartPath(x,y,s){ctx.beginPath();ctx.moveTo(x,y+s*.35);ctx.bezierCurveTo(x-s,y-s*.4,x-s*.4,y-s,x,y-s*.35);ctx.bezierCurveTo(x+s*.4,y-s,x+s,y-s*.4,x,y+s*.35)}
const RAINBOW=['#ff595e','#ff924c','#ffca3a','#8ac926','#1982c4','#6a4c93'];

// ---------- background ----------
function drawBG(){
  const L=levelCfg(['play','banner','between','over','win'].includes(G.state)?G.level:0).world;
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,L.sky[0]);g.addColorStop(.35,L.sky[1]);
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ffe14d';circ(80,60,34);
  ctx.fillStyle='#5a3a00';circ(70,55,3);circ(90,55,3);
  ctx.strokeStyle='#5a3a00';ctx.lineWidth=2;ctx.beginPath();ctx.arc(80,63,9,.2,Math.PI-.2);ctx.stroke();
  G.clouds.forEach(c=>{ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();
    ctx.arc(c.x,c.y,22*c.s,0,7);ctx.arc(c.x+24*c.s,c.y-8*c.s,26*c.s,0,7);ctx.arc(c.x+50*c.s,c.y,20*c.s,0,7);ctx.fill()});
  if(L.bg===0){for(let i=0;i<6;i++){const x=40+i*135;ctx.fillStyle=['#ff8a8a','#ffd36b','#8ad1ff'][i%3];ctx.fillRect(x,70,70,60);
    ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(x-8,72);ctx.lineTo(x+35,40);ctx.lineTo(x+78,72);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(x+12,88,16,16);ctx.fillRect(x+42,88,16,16)}}
  else if(L.bg===1){ctx.fillStyle='#ff6b4a';ctx.fillRect(220,50,360,80);ctx.fillStyle='#fff';ctx.font='bold 20px Arial';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(typeof L.sign==='function'?L.sign():L.sign,400,72);
    for(let i=0;i<6;i++){ctx.fillStyle='#bfe9ff';ctx.fillRect(240+i*58,88,36,28)}}
  else if(L.bg===3){ // the Knesset: stone building, columns, flag
    ctx.fillStyle='#d9ccaa';ctx.fillRect(180,62,440,68);ctx.fillStyle='#cbbd98';ctx.fillRect(170,52,460,14);
    ctx.fillStyle='#f2ead2';for(let i=0;i<10;i++)ctx.fillRect(196+i*42,72,14,58);
    ctx.fillStyle='#8a7a55';ctx.font='bold 15px Arial';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('הכנסת',400,48);
    ctx.fillStyle='#777';ctx.fillRect(398,8,3,44);ctx.fillStyle='#fff';ctx.fillRect(401,8,40,26);ctx.fillStyle='#1f5fbf';ctx.fillRect(401,11,40,3);ctx.fillRect(401,28,40,3);
    ctx.strokeStyle='#1f5fbf';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(421,16);ctx.lineTo(426,25);ctx.lineTo(416,25);ctx.closePath();ctx.moveTo(421,27);ctx.lineTo(426,18);ctx.lineTo(416,18);ctx.closePath();ctx.stroke();
    for(let i=0;i<5;i++){ctx.fillStyle='#5b6b3a';circ(40+i*30,118,14);circ(640+i*30,118,14)}}
  else{for(let i=0;i<10;i++){const h=60+((i*37)%70);ctx.fillStyle=['#4a3f8f','#5d4fb0','#3a2f78'][i%3];ctx.fillRect(i*82,130-h,70,h);
    ctx.fillStyle='#ffe98a';for(let r=0;r<h/18-1;r++)for(let k=0;k<3;k++)if((i+r+k)%2)ctx.fillRect(i*82+8+k*20,130-h+8+r*18,10,10)}}
  ctx.fillStyle=L.ground;ctx.fillRect(0,130,W,H-130);
  ctx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<14;i++)for(let j=0;j<6;j++)if((i+j)%2)ctx.fillRect(i*60,140+j*62,60,62);
}

// ---------- pickups ----------
function drawCoin(c){
  const sx=Math.abs(Math.cos(c.ph))*.8+.2,y=c.y+Math.sin(c.ph*1.3)*4,R=c.big?21:16;
  ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(c.x,c.y+18,14,5,0,0,7);ctx.fill();
  ctx.save();ctx.translate(c.x,y);ctx.scale(sx,1);
  ctx.fillStyle=c.big?'#ff9f1c':'#e0a100';circ(0,0,R);
  ctx.fillStyle=c.big?'#ffe066':'#ffd21f';circ(0,0,R-3.5);
  ctx.fillStyle='#a56b00';ctx.font='bold '+(c.big?13:15)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.big?'10₪':'₪',0,1);
  ctx.restore();
}
function drawStar(s){
  const y=s.y+Math.sin(G.t*4)*5;if(s.life<2&&Math.floor(G.t*8)%2)return;
  ctx.save();ctx.translate(s.x,y);ctx.rotate(Math.sin(G.t*2)*.2);
  ctx.fillStyle='#ffef5c';ctx.strokeStyle='#ff9d00';ctx.lineWidth=3;starPath(22,10);ctx.fill();ctx.stroke();
  ctx.fillStyle='#5a3a00';circ(-5,-2,2.2);circ(5,-2,2.2);
  ctx.strokeStyle='#5a3a00';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,3,4,.2,Math.PI-.2);ctx.stroke();
  ctx.restore();
  ctx.fillStyle='#0b6fa8';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('+1 📣',s.x,y+36);
}
function drawHeart(h){
  if(h.life<2&&Math.floor(G.t*8)%2)return;
  const s=16+Math.sin(G.t*6)*2;
  ctx.fillStyle='#ff2e63';ctx.strokeStyle='#fff';ctx.lineWidth=3;heartPath(h.x,h.y,s);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';circ(h.x-6,h.y-6,3);
}

// ---------- Danny + outfits ----------
function rideHeight(eq,t){const r=ITEMS[eq.ride];if(!r)return 0;
  return {skate:9,rollers:6,scooter:9,flameskate:9,hover:16+Math.sin(t*4)*3,carpet:18+Math.sin(t*3)*3,cloudride:20+Math.sin(t*3)*3,duck:26,rocketride:22+Math.sin(t*6)*2,diamond:9}[r.s]||0}

function drawRide(it,t,F){
  const c=it.c;
  switch(it.s){
    case 'skate':case 'flameskate':case 'diamond':
      if(it.s==='flameskate'){ctx.fillStyle='#ff9f1c';ctx.beginPath();ctx.moveTo(-F*26,-6);ctx.lineTo(-F*(46+Math.random()*10),-3);ctx.lineTo(-F*26,0);ctx.fill();
        ctx.fillStyle='#ffd60a';ctx.beginPath();ctx.moveTo(-F*26,-5);ctx.lineTo(-F*(36+Math.random()*6),-3);ctx.lineTo(-F*26,-1);ctx.fill()}
      ctx.fillStyle=c;rr(-26,-9,52,7,4);ctx.fill();
      if(it.s==='diamond'){ctx.fillStyle='#fff';ctx.save();ctx.translate(F*12*Math.sin(t*3),-6);starPath(5,2,4);ctx.fill();ctx.restore()}
      if(it.s==='skate'){ctx.fillStyle='#ffd60a';ctx.font='bold 9px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',0,-5.5)}
      ctx.fillStyle='#333';circ(-16,0,4);circ(16,0,4);break;
    case 'rollers':break; // drawn on the feet
    case 'scooter':
      ctx.fillStyle=c;rr(-24,-8,48,6,3);ctx.fill();
      ctx.strokeStyle='#555';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(F*20,-8);ctx.lineTo(F*24,-60);ctx.stroke();
      ctx.beginPath();ctx.moveTo(F*16,-60);ctx.lineTo(F*32,-60);ctx.stroke();
      ctx.fillStyle='#333';circ(-18,0,5);circ(20,0,5);break;
    case 'hover':
      ctx.save();ctx.shadowColor='#c77dff';ctx.shadowBlur=14;ctx.fillStyle=c;rr(-28,-10,56,10,5);ctx.fill();ctx.restore();
      ctx.fillStyle='#e0aaff';rr(-20,-3,40,3,2);ctx.fill();break;
    case 'carpet':
      ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-32,-6);
      for(let x=-32;x<=32;x+=8)ctx.lineTo(x,-8+Math.sin(t*8+x*.2)*2);
      for(let x=32;x>=-32;x-=8)ctx.lineTo(x,0+Math.sin(t*8+x*.2)*2);ctx.fill();
      ctx.strokeStyle='#ffd60a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-28,-4);ctx.lineTo(28,-4);ctx.stroke();break;
    case 'cloudride':
      ctx.fillStyle='#fff';circ(-18,-4,11);circ(0,-8,14);circ(18,-4,11);circ(0,2,10);
      ctx.fillStyle='#5a3a00';circ(-5,-6,1.8);circ(5,-6,1.8);break;
    case 'duck':
      ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-8,30,15,0,0,7);ctx.fill();
      circ(F*26,-26,11);
      ctx.fillStyle='#ff8c00';ctx.beginPath();ctx.ellipse(F*38,-24,8,4,0,0,7);ctx.fill();
      ctx.fillStyle='#222';circ(F*29,-29,2.2);
      ctx.fillStyle='#ff6d00';ctx.beginPath();ctx.moveTo(-F*28,-6);ctx.lineTo(-F*(40+Math.random()*8),-4);ctx.lineTo(-F*28,-2);ctx.fill();break;
    case 'rocketride':
      ctx.fillStyle=c;rr(-28,-14,52,13,6);ctx.fill();
      ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(F*24,-14);ctx.lineTo(F*38,-7.5);ctx.lineTo(F*24,-1);ctx.fill();
      ctx.beginPath();ctx.moveTo(-F*26,-14);ctx.lineTo(-F*34,-20);ctx.lineTo(-F*26,-6);ctx.fill();
      ctx.fillStyle='#4cc9f0';circ(F*8,-7.5,3.5);
      ctx.fillStyle='#ff9f1c';ctx.beginPath();ctx.moveTo(-F*28,-12);ctx.lineTo(-F*(46+Math.random()*10),-7.5);ctx.lineTo(-F*28,-3);ctx.fill();break;
  }
}
function drawBack(it,t,F){
  const c=it.c,bx=-F*12;
  switch(it.s){
    case 'cape':case 'rainbowcape':{const w=Math.sin(t*8)*4;
      if(it.s==='rainbowcape'){RAINBOW.forEach((col,i)=>{ctx.fillStyle=col;ctx.beginPath();const y0=-44+i*6;ctx.moveTo(-13,y0);ctx.lineTo(13,y0);ctx.lineTo(13+i*1.4-F*w,y0+6);ctx.lineTo(-13-i*1.4-F*w,y0+6);ctx.fill()});
        ctx.fillStyle=RAINBOW[5];ctx.beginPath();ctx.moveTo(-21,-8);ctx.lineTo(21,-8);ctx.lineTo(22-F*w,-4);ctx.lineTo(-22-F*w,-4);ctx.fill()}
      else{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-13,-44);ctx.lineTo(13,-44);ctx.lineTo(22-F*w,-6);ctx.lineTo(-22-F*w,-6);ctx.fill()}
      break}
    case 'backpack':ctx.fillStyle=c;rr(bx-10,-46,20,26,6);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';rr(bx-7,-34,14,8,3);ctx.fill();break;
    case 'wings':{const f=Math.sin(t*10)*.3;ctx.fillStyle=c;ctx.strokeStyle='#cde';ctx.lineWidth=2;
      [-1,1].forEach(sd=>{ctx.save();ctx.translate(sd*6,-38);ctx.rotate(sd*(0.5+f));ctx.beginPath();ctx.ellipse(sd*16,-6,18,9,0,0,7);ctx.fill();ctx.stroke();ctx.restore()});break}
    case 'balloon':ctx.strokeStyle='#666';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-F*18,-26);ctx.quadraticCurveTo(-F*30,-70,-F*26+Math.sin(t*2)*3,-104);ctx.stroke();
      ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-F*26+Math.sin(t*2)*3,-118,13,16,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';circ(-F*26-4+Math.sin(t*2)*3,-124,3.5);break;
    case 'flag':ctx.strokeStyle='#8d6e63';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx,-20);ctx.lineTo(bx,-108);ctx.stroke();
      ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(bx,-108);for(let i=0;i<=4;i++)ctx.lineTo(bx-F*i*8,-108+Math.sin(t*8+i)*3);ctx.lineTo(bx-F*32,-90+Math.sin(t*8+4)*3);ctx.lineTo(bx,-88);ctx.fill();
      ctx.fillStyle='#fff';ctx.font='bold 10px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(HN(),bx-F*15,-98);break;
    case 'shell':ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(bx,-32,16,20,0,0,7);ctx.fill();ctx.strokeStyle='#95d5b2';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(bx,-32,8,0,7);ctx.moveTo(bx,-52);ctx.lineTo(bx,-40);ctx.moveTo(bx,-24);ctx.lineTo(bx,-12);ctx.stroke();break;
    case 'guitar':ctx.save();ctx.translate(bx,-30);ctx.rotate(F*0.6);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,10,11,13,0,0,7);ctx.fill();
      ctx.fillStyle='#5a3a00';circ(0,8,4);ctx.fillStyle='#6d4c41';ctx.fillRect(-2.5,-34,5,36);ctx.restore();break;
    case 'moneybag':ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(bx,-30,15,17,0,0,7);ctx.fill();ctx.fillStyle='#7f5539';rr(bx-6,-50,12,6,3);ctx.fill();
      ctx.fillStyle='#ffd21f';ctx.font='bold 15px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('₪',bx,-29);break;
    case 'jetpack':ctx.fillStyle=c;rr(bx-12,-48,10,26,4);ctx.fill();rr(bx+2,-48,10,26,4);ctx.fill();
      ctx.fillStyle='#ff9f1c';[bx-7,bx+7].forEach(x=>{ctx.beginPath();ctx.moveTo(x-4,-22);ctx.lineTo(x,-8-Math.random()*10);ctx.lineTo(x+4,-22);ctx.fill()});break;
  }
}
function drawShoes(it,lx,rx,y){
  const c=it.c;
  const pair=f=>{f(lx);f(rx)};
  switch(it.s){
    case 'sneaker':pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,8,4.5,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-8,y+2,16,2)});break;
    case 'flip':pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y+2,8,2.5,0,0,7);ctx.fill();ctx.fillStyle='#ffcc99';ctx.beginPath();ctx.ellipse(x,y-1,6,3,0,0,7);ctx.fill()});break;
    case 'boots':pair(x=>{ctx.fillStyle=c;rr(x-6,y-10,12,12,3);ctx.fill();ctx.beginPath();ctx.ellipse(x+1,y+1,8,4,0,0,7);ctx.fill()});break;
    case 'clown':pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,13,6,0,0,7);ctx.fill();ctx.fillStyle='#ffd60a';circ(x,y-3,2.5)});break;
    case 'flippers':pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-5,y-3);ctx.lineTo(x+16,y-6);ctx.lineTo(x+16,y+4);ctx.lineTo(x-5,y+3);ctx.fill()});break;
    case 'cloud':pair(x=>{ctx.fillStyle=c;circ(x-5,y,5);circ(x+3,y-1,6);circ(x+8,y+1,4)});break;
    case 'spring':pair(x=>{ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<5;i++){ctx.lineTo(x-4+(i%2)*8,y+1+i*2)}ctx.stroke();ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(x,y-1,8,4,0,0,7);ctx.fill()});break;
    case 'glow':ctx.save();ctx.shadowColor=c;ctx.shadowBlur=12;pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,8,4.5,0,0,7);ctx.fill()});ctx.restore();break;
    case 'gold':pair(x=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,8,4.5,0,0,7);ctx.fill();ctx.fillStyle='#fff8';circ(x-3,y-1.5,1.5)});break;
    case 'rocket':pair(x=>{ctx.fillStyle='#ff9f1c';ctx.beginPath();ctx.moveTo(x-4,y+3);ctx.lineTo(x,y+10+Math.random()*5);ctx.lineTo(x+4,y+3);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,8,4.5,0,0,7);ctx.fill();ctx.fillStyle='#e63946';ctx.fillRect(x-8,y-1,16,2)});break;
  }
}
function drawShirt(it){
  if(it.s==='stripes'){ctx.fillStyle=it.c;rr(-15,-46,30,30,9);ctx.fill();ctx.fillStyle='#fff';for(let y=-42;y<-18;y+=8)ctx.fillRect(-15,y,30,3.5)}
  else if(it.s==='rainbow'){ctx.save();rr(-15,-46,30,30,9);ctx.clip();RAINBOW.forEach((col,i)=>{ctx.fillStyle=col;ctx.fillRect(-15,-46+i*5,30,5)});ctx.restore()}
  else{ctx.fillStyle=it.c;rr(-15,-46,30,30,9);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(it.e,0,-31)}
}
function drawHand(it,hx,hy,t){
  const c=it.c;ctx.save();ctx.translate(hx,hy);
  switch(it.s){
    case 'banana':ctx.strokeStyle=c;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.arc(4,-6,10,Math.PI*.6,Math.PI*1.4,true);ctx.stroke();break;
    case 'icecream':ctx.fillStyle='#d4a373';ctx.beginPath();ctx.moveTo(-5,-2);ctx.lineTo(5,-2);ctx.lineTo(0,12);ctx.fill();ctx.fillStyle=c;circ(0,-6,7);ctx.fillStyle='#e63946';circ(2,-13,2.5);break;
    case 'pizza':ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.moveTo(-8,-12);ctx.lineTo(8,-12);ctx.lineTo(0,8);ctx.fill();ctx.fillStyle='#c1121f';circ(-2,-7,2);circ(3,-4,2);ctx.fillStyle='#bc6c25';ctx.fillRect(-8,-14,16,3);break;
    case 'chicken':ctx.rotate(-.5);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-8,5,13,0,0,7);ctx.fill();circ(0,-22,5);ctx.fillStyle='#ff6d00';ctx.beginPath();ctx.moveTo(4,-23);ctx.lineTo(10,-21);ctx.lineTo(4,-19);ctx.fill();ctx.fillStyle='#e63946';circ(0,-27,2.5);break;
    case 'phone':ctx.fillStyle=c;rr(-5,-14,10,18,2);ctx.fill();ctx.fillStyle='#4cc9f0';rr(-3.5,-12,7,13,1);ctx.fill();break;
    case 'umbrella':ctx.strokeStyle='#444';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-58);ctx.stroke();
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-58,24,Math.PI,0);ctx.fill();ctx.fillStyle='#fff3';ctx.beginPath();ctx.arc(0,-58,24,Math.PI*1.33,Math.PI*1.66);ctx.lineTo(0,-58);ctx.fill();break;
    case 'mic':ctx.fillStyle='#222';rr(-2.5,-8,5,14,2);ctx.fill();ctx.fillStyle=c;circ(0,-11,5.5);ctx.fillStyle='#999';circ(0,-11,3.5);break;
    case 'wand':ctx.strokeStyle='#5a3a00';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-20);ctx.stroke();
      ctx.translate(0,-24);ctx.rotate(t*3);ctx.fillStyle=c;starPath(8,3.5);ctx.fill();break;
    case 'megaphone':ctx.rotate(-.3);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(14,-12);ctx.lineTo(14,6);ctx.lineTo(-3,2);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(12,-12,3,18);break;
    case 'trophy':ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-8,-18);ctx.lineTo(8,-18);ctx.lineTo(5,-6);ctx.lineTo(-5,-6);ctx.fill();ctx.fillRect(-2,-6,4,6);rr(-6,0,12,4,1);ctx.fill();
      ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(-8,-14,3.5,Math.PI*.5,Math.PI*1.5);ctx.moveTo(8,-17.5);ctx.arc(8,-14,3.5,-Math.PI*.5,Math.PI*.5);ctx.stroke();break;
  }
  ctx.restore();
}
function drawGlasses(it,ex){
  const c=it.c,y=-64,L=-6+ex,R=6+ex;ctx.lineWidth=2;
  switch(it.s){
    case 'round':ctx.strokeStyle=c;ctx.beginPath();ctx.arc(L,y,5,0,7);ctx.moveTo(R+5,y);ctx.arc(R,y,5,0,7);ctx.moveTo(L+5,y);ctx.lineTo(R-5,y);ctx.stroke();break;
    case 'sun':ctx.fillStyle=c;rr(L-6,y-4,11,8,3);ctx.fill();rr(R-5,y-4,11,8,3);ctx.fill();ctx.fillRect(L,y-3,12,2);ctx.fillStyle='#fff6';ctx.fillRect(L-4,y-2,3,2);break;
    case 'heart':ctx.fillStyle=c;heartPath(L,y+1,7);ctx.fill();heartPath(R,y+1,7);ctx.fill();break;
    case 'star':ctx.fillStyle=c;ctx.strokeStyle='#e85d04';ctx.lineWidth=1;[L,R].forEach(x=>{ctx.save();ctx.translate(x,y);starPath(7,3.2);ctx.fill();ctx.stroke();ctx.restore()});break;
    case '3d':ctx.fillStyle='#fff';rr(L-7,y-5,26,10,2);ctx.fill();ctx.fillStyle='#e63946';ctx.fillRect(L-5,y-3,9,6);ctx.fillStyle='#4361ee';ctx.fillRect(R-4,y-3,9,6);break;
    case 'monocle':ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(R,y,6,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(R+5,y+3);ctx.quadraticCurveTo(R+10,y+20,R+2,y+30);ctx.stroke();break;
    case 'ski':ctx.fillStyle='#222';ctx.fillRect(-18,y-2,36,4);ctx.fillStyle=c;rr(L-7,y-6,26,12,6);ctx.fill();ctx.fillStyle='#fff8';ctx.fillRect(L-3,y-4,6,2);break;
    case 'pixel':ctx.fillStyle=c;ctx.fillRect(L-6,y-3,24,3);ctx.fillRect(L-6,y,8,3);ctx.fillRect(R-2,y,8,3);ctx.fillStyle='#fff';ctx.fillRect(L-4,y,2,2);ctx.fillRect(R,y,2,2);break;
    case 'disguise':ctx.strokeStyle=c;ctx.beginPath();ctx.arc(L,y,5,0,7);ctx.moveTo(R+5,y);ctx.arc(R,y,5,0,7);ctx.stroke();
      ctx.fillStyle='#ffb4a2';ctx.beginPath();ctx.ellipse(ex,y+6,4,5,0,0,7);ctx.fill();
      ctx.fillStyle='#3a2a1a';ctx.beginPath();ctx.ellipse(ex-5,y+11,6,2.5,.2,0,7);ctx.ellipse(ex+5,y+11,6,2.5,-.2,0,7);ctx.fill();break;
    case 'laser':ctx.save();ctx.shadowColor=c;ctx.shadowBlur=10;ctx.fillStyle=c;rr(L-7,y-4,26,8,4);ctx.fill();ctx.restore();ctx.fillStyle='#fff';ctx.fillRect(L-3,y-1,18,2);break;
  }
}
function drawHat(it,F,t){
  const c=it.c;
  switch(it.s){
    case 'cap':ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-68,18,Math.PI,0);ctx.fill();ctx.fillRect(F>0?2:-26,-70,24,5);ctx.fillStyle='#fff';circ(0,-84,3);break;
    case 'beanie':ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-67,19,Math.PI,0);ctx.fill();ctx.fillStyle='#fff';rr(-19,-70,38,7,3);ctx.fill();circ(0,-88,5.5);break;
    case 'party':ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-13,-76);ctx.lineTo(13,-76);ctx.lineTo(2,-112);ctx.fill();ctx.fillStyle='#ffd60a';circ(-3,-86,2.5);circ(4,-95,2.5);circ(2,-112,4);break;
    case 'cowboy':ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-75,30,6,0,0,7);ctx.fill();rr(-13,-96,26,22,8);ctx.fill();ctx.fillStyle='#e63946';ctx.fillRect(-13,-80,26,4);break;
    case 'chef':ctx.fillStyle=c;rr(-14,-84,28,12,3);ctx.fill();circ(-10,-92,9);circ(0,-97,10);circ(10,-92,9);ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.strokeRect(-14,-84,28,12);break;
    case 'pirate':ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-26,-72);ctx.quadraticCurveTo(0,-108,26,-72);ctx.quadraticCurveTo(0,-80,-26,-72);ctx.fill();
      ctx.fillStyle='#fff';circ(0,-86,4);ctx.fillRect(-4,-82,8,2);break;
    case 'propeller':ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-68,18,Math.PI,0);ctx.fill();
      ctx.fillStyle='#4361ee';ctx.beginPath();ctx.arc(0,-68,18,Math.PI*1.33,Math.PI*1.66);ctx.lineTo(0,-68);ctx.fill();
      ctx.fillStyle='#555';ctx.fillRect(-1.5,-92,3,8);{const w=Math.cos(t*20)*16;ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(0,-93,Math.abs(w)+1,3,0,0,7);ctx.fill()}break;
    case 'top':ctx.fillStyle='#111';ctx.beginPath();ctx.ellipse(0,-76,24,5,0,0,7);ctx.fill();rr(-14,-112,28,38,3);ctx.fill();ctx.fillStyle=c;ctx.fillRect(-14,-84,28,6);
      ctx.fillStyle='#ffd60a';ctx.save();ctx.translate(0,-98);starPath(5,2);ctx.fill();ctx.restore();break;
    case 'viking':ctx.fillStyle='#fff';[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*14,-74);ctx.quadraticCurveTo(s*32,-84,s*28,-104);ctx.quadraticCurveTo(s*24,-86,s*10,-82);ctx.fill()});
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-68,19,Math.PI,0);ctx.fill();ctx.fillStyle='#6c757d';ctx.fillRect(-19,-72,38,5);break;
    case 'crown':ctx.fillStyle=c;ctx.strokeStyle='#c98a00';ctx.lineWidth=1.5;ctx.beginPath();
      ctx.moveTo(-15,-76);ctx.lineTo(-15,-96);ctx.lineTo(-7,-86);ctx.lineTo(0,-100);ctx.lineTo(7,-86);ctx.lineTo(15,-96);ctx.lineTo(15,-76);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#e63946';circ(0,-82,2.5);ctx.fillStyle='#4cc9f0';circ(-8,-81,2);circ(8,-81,2);break;
  }
}
// draws Danny at the current transform, feet at (0,0)
function drawDanny(o){
  const girl=(o.hero||hero)==='f';
  const eq=o.eq||{},F=o.face||1,t=o.t||0,walk=o.walk||0,shouting=o.shouting;
  const ride=ITEMS[eq.ride],rh=rideHeight(eq,t),riding=ride&&ride.s!=='rollers';
  const b=riding?0:Math.abs(Math.sin(walk))*4,leg=riding?0:Math.sin(walk)*7;
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(0,0,22,6,0,0,7);ctx.fill();
  ctx.save();ctx.translate(0,-rh);
  if(ride)drawRide(ride,t,F);
  ctx.translate(0,-b);
  if(eq.back)drawBack(ITEMS[eq.back],t,F);
  // legs
  ctx.strokeStyle='#2b4aa8';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-6,-18);ctx.lineTo(-6+leg,-4);ctx.moveTo(6,-18);ctx.lineTo(6-leg,-4);ctx.stroke();
  const lx=-6+leg,rx=6-leg;
  if(ride&&ride.s==='rollers'){[lx,rx].forEach(x=>{ctx.fillStyle=ride.c;rr(x-8,-7,16,6,3);ctx.fill();ctx.fillStyle='#222';circ(x-5,1,2.5);circ(x,1,2.5);circ(x+5,1,2.5)})}
  if(eq.shoes)drawShoes(ITEMS[eq.shoes],lx,rx,-2);
  else{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(lx,-2,7,4,0,0,7);ctx.ellipse(rx,-2,7,4,0,0,7);ctx.fill()}
  // body
  if(eq.shirt)drawShirt(ITEMS[eq.shirt]);
  else{ctx.fillStyle=girl?'#9b5de5':'#ff4d6d';rr(-15,-46,30,30,9);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('$',0,-31)}
  // arms
  ctx.strokeStyle='#ffcc99';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();
  let hx,hy;
  if(shouting){ctx.moveTo(-14,-40);ctx.lineTo(-24,-60);ctx.moveTo(14,-40);ctx.lineTo(24,-60);hx=F*24;hy=-62}
  else{ctx.moveTo(-14,-40);ctx.lineTo(-20,-24-leg/2);ctx.moveTo(14,-40);ctx.lineTo(20,-24+leg/2);hx=F*20;hy=F>0?-24+leg/2:-24-leg/2}
  ctx.stroke();
  if(girl){ // ponytail behind the head
    const sw=Math.sin(t*6+walk)*3;
    ctx.fillStyle='#6b3e1f';ctx.beginPath();ctx.ellipse(-F*20+sw*.3,-58,9,15,-F*0.5,0,7);ctx.fill();
    ctx.fillStyle='#ff4fa3';circ(-F*15,-68,4.5);
  }
  // head
  ctx.fillStyle='#ffcc99';circ(0,-62,18);
  ctx.fillStyle='#ff9e9e';circ(-10,-56,4);circ(10,-56,4);
  const ex=F*2;
  ctx.fillStyle='#222';circ(-6+ex,-64,2.6);circ(6+ex,-64,2.6);
  if(girl){ctx.strokeStyle='#222';ctx.lineWidth=1.5;ctx.beginPath();[-6,6].forEach(x=>{ctx.moveTo(x+ex-3,-67);ctx.lineTo(x+ex-5,-69);ctx.moveTo(x+ex+3,-67);ctx.lineTo(x+ex+5,-69)});ctx.stroke()}
  ctx.fillStyle='#7a1f1f';ctx.beginPath();
  if(shouting)ctx.ellipse(ex,-54,6,7,0,0,7);else ctx.arc(ex,-57,6,0,Math.PI);ctx.fill();
  if(eq.glasses)drawGlasses(ITEMS[eq.glasses],ex);
  if(girl){ // hair on top + bangs
    ctx.fillStyle='#6b3e1f';ctx.beginPath();ctx.arc(0,-64,19,Math.PI*1.05,Math.PI*1.95);ctx.fill();
    ctx.beginPath();ctx.ellipse(F*4,-77,13,5,F*0.25,0,7);ctx.fill();
  }
  if(eq.hat)drawHat(ITEMS[eq.hat],F,t);
  else if(girl){ctx.fillStyle='#ff4fa3';ctx.beginPath();ctx.moveTo(F*6,-80);ctx.lineTo(F*16,-86);ctx.lineTo(F*16,-74);ctx.closePath();ctx.moveTo(F*6,-80);ctx.lineTo(-F*4,-86);ctx.lineTo(-F*4,-74);ctx.closePath();ctx.fill();ctx.fillStyle='#ff85c0';circ(F*6,-80,3.5)}
  else{ctx.fillStyle='#ffb703';ctx.beginPath();ctx.arc(0,-68,18,Math.PI,0);ctx.fill();ctx.fillRect(F>0?2:-26,-70,24,5);ctx.fillStyle='#fb8500';circ(0,-84,3)}
  if(eq.hand)drawHand(ITEMS[eq.hand],hx,hy,t);
  ctx.restore();
  return rh;
}
function drawPreview(canvas,eq,s){
  const c2=canvas.getContext('2d'),old=ctx;ctx=c2;
  c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,canvas.width,canvas.height);
  c2.translate(canvas.width/2,canvas.height-10);c2.scale(s*0.62,s*0.62);
  try{drawDanny({eq,face:1,t:1.2,walk:0})}finally{ctx=old}
}

function drawPlayer(){
  const p=G.player;if(G.invuln>0&&Math.floor(G.t*12)%2)return;
  ctx.save();ctx.translate(p.x,p.y);
  const rh=drawDanny({eq:me?me.eq:{},face:p.face,t:G.t,walk:p.walk,shouting:p.shoutT>0});
  ctx.restore();
  if(p.talkT>0)bubble(p.x,p.y-108-rh,p.talk,'#fff','#e2590b');
}
function drawDowner(d){
  const bob=Math.sin(d.ph*2)*3;
  ctx.save();ctx.translate(d.x,d.y+bob);
  if(d.fan)ctx.rotate(Math.sin(G.t*10)*.3);
  ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(0,26,18,5,0,0,7);ctx.fill();
  const pol=d.pol&&!d.fan,col=d.fan?'#ff8fc8':pol?'#2f3350':`hsl(${d.hue},25%,62%)`;
  ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,22,26,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(-9,24,7,4,0,0,7);ctx.ellipse(9,24,7,4,0,0,7);ctx.fill();
  if(pol){ctx.fillStyle='#ffcc99';ctx.beginPath();ctx.ellipse(0,-9,17,13,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-8,5);ctx.lineTo(8,5);ctx.lineTo(0,20);ctx.fill();
    ctx.fillStyle='#d62828';ctx.beginPath();ctx.moveTo(-3,6);ctx.lineTo(3,6);ctx.lineTo(4,16);ctx.lineTo(0,21);ctx.lineTo(-4,16);ctx.fill();ctx.fillStyle='#9aa0b8';ctx.beginPath();ctx.arc(0,-14,17,Math.PI*1.08,Math.PI*1.92);ctx.fill()}
  ctx.fillStyle='#fff';circ(-8,-6,6);circ(8,-6,6);
  ctx.fillStyle='#222';circ(-8,-5,3);circ(8,-5,3);
  ctx.strokeStyle='#333';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
  if(d.fan){ctx.arc(0,6,8,.2,Math.PI-.2);ctx.stroke();ctx.fillStyle='#ff3d7f';heartPath(0,-30,9);ctx.fill()}
  else{ctx.moveTo(-14,-16);ctx.lineTo(-3,-12);ctx.moveTo(14,-16);ctx.lineTo(3,-12);ctx.stroke();
    ctx.beginPath();ctx.arc(0,14,7,Math.PI+.3,-.3);ctx.stroke();
    ctx.strokeStyle=d.pol?'#1b1d33':`hsl(${d.hue},25%,45%)`;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-16,12);ctx.lineTo(12,6);ctx.moveTo(16,12);ctx.lineTo(-12,6);ctx.stroke()}
  ctx.restore();
  if(d.talkT>0)bubble(d.x,d.y-48,d.talk,d.fan?'#ffe3f2':'#e8ecf5',d.fan?'#d6006b':'#4a4f66');
}
function drawPM(B){
  const bob=Math.sin(B.ph*2)*4,stun=B.stunT>0;
  ctx.save();ctx.translate(B.x,B.y+bob);if(B.defeated||stun)ctx.rotate(Math.sin(G.t*8)*.15);
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(0,64,50,10,0,0,7);ctx.fill();
  ctx.fillStyle=B.defeated?'#ff8fc8':'#22264a';ctx.beginPath();ctx.ellipse(0,22,50,44,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(-20,62,15,8,0,0,7);ctx.ellipse(20,62,15,8,0,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-16,-12);ctx.lineTo(16,-12);ctx.lineTo(0,30);ctx.fill();
  ctx.fillStyle='#1f5fbf';ctx.beginPath();ctx.moveTo(-6,-10);ctx.lineTo(6,-10);ctx.lineTo(8,20);ctx.lineTo(0,30);ctx.lineTo(-8,20);ctx.fill();
  ctx.fillStyle='#fff';ctx.fillRect(22,0,12,8);ctx.fillStyle='#1f5fbf';ctx.fillRect(22,1,12,1.5);ctx.fillRect(22,5.5,12,1.5);
  ctx.fillStyle='#ffcc99';circ(0,-36,34);ctx.fillStyle='#b8bcc8';ctx.beginPath();ctx.arc(0,-40,35,Math.PI*1.05,Math.PI*1.95);ctx.fill();circ(-32,-36,8);circ(32,-36,8);
  ctx.fillStyle='#ff9e9e';circ(-18,-24,6);circ(18,-24,6);
  ctx.fillStyle='#222';if(stun){ctx.font='bold 16px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('@',-12,-38);ctx.fillText('@',12,-38)}else{circ(-12,-38,4.5);circ(12,-38,4.5)}
  ctx.strokeStyle='#222';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.beginPath();
  if(B.defeated){ctx.arc(0,-24,11,.2,Math.PI-.2);ctx.stroke()}
  else{ctx.moveTo(-22,-52);ctx.lineTo(-5,-47);ctx.moveTo(22,-52);ctx.lineTo(5,-47);ctx.stroke();ctx.fillStyle='#7a1f1f';ctx.beginPath();ctx.ellipse(0,-18,9,5+Math.abs(Math.sin(G.t*9))*4,0,0,7);ctx.fill()}
  ctx.restore();
  ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText('ראש הממשלה').width+14;
  ctx.fillStyle='rgba(31,95,191,.9)';rr(B.x-w/2,B.y+bob+70,w,22,10);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('ראש הממשלה',B.x,B.y+bob+81);
  if(B.talkT>0)bubble(B.x,B.y-90,B.talk,B.defeated?'#ffe3f2':'#1f2a5a',B.defeated?'#d6006b':'#fff');
}
function drawBoss(B){if(B.pm)return drawPM(B);
  const bob=Math.sin(B.ph*2)*4,flash=B.hitT>0&&Math.floor(G.t*20)%2;
  ctx.save();ctx.translate(B.x,B.y+bob);
  if(B.defeated)ctx.rotate(Math.sin(G.t*8)*.15);
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(0,64,50,10,0,0,7);ctx.fill();
  ctx.fillStyle=B.defeated?'#ff8fc8':flash?'#fff':'#6b5a9e';
  ctx.beginPath();ctx.ellipse(0,0,52,62,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(-22,60,16,8,0,0,7);ctx.ellipse(22,60,16,8,0,0,7);ctx.fill();
  ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(-8,18);ctx.lineTo(8,18);ctx.lineTo(12,50);ctx.lineTo(0,58);ctx.lineTo(-12,50);ctx.fill();
  ctx.strokeStyle='#222';ctx.lineWidth=4;ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc(-18,-14,14,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(18,-14,14,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-4,-14);ctx.lineTo(4,-14);ctx.stroke();
  ctx.fillStyle='#222';circ(-16,-12,5);circ(16,-12,5);
  ctx.lineCap='round';ctx.beginPath();
  if(B.defeated){ctx.arc(0,10,14,.2,Math.PI-.2);ctx.stroke()}
  else{ctx.moveTo(-34,-38);ctx.lineTo(-8,-30);ctx.moveTo(34,-38);ctx.lineTo(8,-30);ctx.stroke();
    ctx.fillStyle='#3a2a1a';ctx.beginPath();ctx.ellipse(-11,6,13,6,.3,0,7);ctx.ellipse(11,6,13,6,-.3,0,7);ctx.fill()}
  ctx.fillStyle='#ffd21f';ctx.strokeStyle='#c98a00';ctx.lineWidth=2;ctx.beginPath();
  ctx.moveTo(-26,-56);ctx.lineTo(-26,-80);ctx.lineTo(-13,-66);ctx.lineTo(0,-86);ctx.lineTo(13,-66);ctx.lineTo(26,-80);ctx.lineTo(26,-56);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.restore();
  if(B.talkT>0)bubble(B.x,B.y-108,B.talk,B.defeated?'#ffe3f2':'#2d1b4e',B.defeated?'#d6006b':'#ffd21f');
}