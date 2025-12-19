/********* DỮ LIỆU *********/
const ORIGINAL_CODES = [
  "3210044","3250016","3220009","3170067","3190037","3240001","3110033","3220066","3250013","3170052",
  "3220049","3210045","3250007","3230002","3150032","3250015","3140061","3190009","3170068","3210065",
  "3190046","3180008","3180030","3190050","3110014","3220059","3230014","3250003","3170055","3110002",
  "3220001","3180081","3190076","3140054","3210048","3230006","3250017","3220049","3180051","3210023",
  "3250011","3240002","3190046","3130001","3230001","3210070","3250009","3140025","3220053","3190083",
  "3210041","3200010","3110086","3110034","3220014","3250008","3170026","3250014","3190015","3110013",
  "3180030","3180051","3250010","3170082","3200027","3110003","3110006","3240004","3220078","3210017",
  "3170067",
];
const CODES = [...ORIGINAL_CODES];
const EMPLOYEES = {
  "3130001":"Phạm Thu Minh",
  "3110002":"Nguyễn Thị Thanh Hương",
  "3110003":"Nguyễn Thị Đào",
  "3110006":"Phạm Thị Tuyết Mai",
  "3110004":"Nguyễn Thị Cẩm",
  "3180008":"Trần Thị Hằng",
  "3190009":"Nguyễn Nguyệt Anh Thư",
  "3200010":"Lê Thị Thùy Linh",
  "3110005":"Hồ Thái Nguyên",
  "3230001":"Lê Thị Thanh Lắm",
  "3110086":"Phạm Thị Đức Phương",
  "3110013":"Trần Anh Tuấn",
  "3110014":"Võ Thị Minh Nguyệt",
  "3110033":"Nguyễn Hữu Trí",
  "3110034":"Nguyễn Văn Thừa",
  "3150032":"Trần Đức Duy",
  "3190015":"Đoàn Thị Ái Ly",
  "3210017":"Hà Thị Kiều Vy",
  "3210023":"Trần Ngọc Bảo Hân",
  "3220009":"Trần Thị Mỹ Dung",
  "3140025":"Trần Quốc Trung",
  "3170026":"Trần Chí Tâm",
  "3180030":"Lê Đình Hải Vân",
  "3200027":"Trần Thị Kim Giàu",
  "3250007":"Nguyễn Thị Huyền",
  "3250009":"Trần Thanh Thảo Nguyên",
  "3250011":"Nguyễn Nhật Vi",
  "3250013":"Nguyễn Lê Hà Giang",
  "3170052":"Đoàn Thị Hoài Diễm",
  "3140061":"Đặng Trường Giang",
  "3140054":"Đặng Thị Vân",
  "3170055":"Trần Thị Thanh Hằng",
  "3210056":"Đoàn Nhật Quang",
  "3210060":"Phạm Minh Nhật",
  "3220014":"Nguyễn Thị Anh Thư",
  "3220059":"Trương Thị Mỹ Linh",
  "3220053":"Phan Thị Trinh",
  "3210065":"Nguyễn Trọng Lân",
  "3220001":"Phạm Ngọc Sơn",
  "3230014":"Trần Thanh Nhất",
  "3240004":"Phạm Nguyễn Sơn Tú",
  "3190037":"Nguyễn Thị Thiên Thanh",
  "3190050":"Nguyễn Ngọc Phụng",
  "3180051":"Ngô Minh Trí",
  "3210044":"Nguyễn Thị Thu Thảo",
  "3210045":"Phan Thị Thảo Ly",
  "3220049":"Nguyễn Hồng Mộng Vân",
  "3220007":"Ngô Hữu Minh Thu",
  "3230002":"Phan Thị Trà My",
  "3210041":"Nguyễn Thị Mi Mơ",
  "3190046":"Phan Như Hoa",
  "3210048":"Lê Thị Thanh Trúc",
  "3240001":"Nguyễn Lê Thanh Ngân",
  "3240002":"Phạm Thị Loan",
  "3250003":"Nguyễn Anh Thi",
  "3250008":"Đỗ Thị Ba",
  "3250014":"Hồ Cẩm Tú",
  "3250015":"Hồ Đức Thế Minh",
  "3250016":"Phan Thu Thảo",
  "3250017":"Lê Hoàng Vũ",
  "3180081":"Nguyễn Thị Chi",
  "3170068":"Phan Thị Thúy Hân",
  "3190076":"Lương Xuân Thành",
  "3170067":"Lê Hồng Hiếu",
  "3220066":"Nguyễn Hứa Thanh Vy",
  "3220078":"Trần Thị Thùy Trang",
  "3230006":"Lê Thị Linh",
  "3210070":"Nguyễn Kim Liên",
  "3170082":"Nguyễn Đặng Thụy Du",
  "3190083":"Võ Thị Hoàng Yến Tuyết",
  "3250010":"Nguyễn Thị Mỹ Lệ",

};
const EMP = new Proxy(EMPLOYEES, { get:(t,k)=> t[k] ?? `(Chưa có tên cho mã ${k})` });
const BLOCKED_CODES = ["3250003","3250007","3250008","3250009","3250010","3250011","3250013","3250014","3250015","3250016","3250017"];

function getN(){ return CODES.length; }
function getSlice(){ return (Math.PI * 2) / Math.max(1, getN()); }
function normalize(a){ const TAU = Math.PI*2; a = a % TAU; return (a + TAU) % TAU; }

/********* CANVAS *********/
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const size = canvas.width, radius = size/2, center = { x: radius, y: radius };

function colorFor(i){ const hue = (i*(360/Math.max(1,getN())))%360; const light = i%2?42:52; return `hsl(${hue} 80% ${light}%)`; }

let logoReady=false; const logoImg=new Image(); logoImg.src='logo15nam.png'; logoImg.onload=()=>{logoReady=true; drawWheel(currentAngle);};

function drawWheel(angle=0){
  const N=getN(), slice=getSlice();
  ctx.clearRect(0,0,size,size);
  ctx.save(); ctx.translate(center.x,center.y); ctx.rotate(angle);

  if(N===0){
    ctx.fillStyle='#94a3b8'; ctx.font='600 28px ui-sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('ĐÃ HẾT MÃ',0,0); ctx.restore(); return;
  }

  for (let i = 0; i < N; i++) {
    // lát
    ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,radius-20,i*slice,(i+1)*slice); ctx.closePath();
    ctx.fillStyle = colorFor(i); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.12)'; ctx.lineWidth=2; ctx.stroke();

    // ====== MÃ TO + DỄ ĐỌC ======
    ctx.save();
    const fontPx = Math.max(24, Math.min(46, radius * 0.055));
    ctx.font = `${fontPx}px ui-sans-serif`;
    ctx.rotate(i*slice + slice/2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    ctx.lineWidth = Math.max(3, fontPx * 0.085);
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.strokeText(CODES[i], radius - 32, 0);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(CODES[i], radius - 32, 0);
    ctx.restore();
  }

  // tâm
  ctx.beginPath(); ctx.arc(0,0,0,0,Math.PI*2); ctx.fillStyle='#edeef0ff'; ctx.fill();
  ctx.lineWidth=6; ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.stroke();

  if(logoReady){ const s=700; ctx.save(); ctx.beginPath(); ctx.arc(0,0,s/2,0,Math.PI*2); ctx.closePath(); ctx.clip(); ctx.drawImage(logoImg,-s/2,-s/2,s,s); ctx.restore(); }
  ctx.restore();

  drawHUD(angle);
}

/********* HUD *********/
const hud=document.getElementById('hud'), hctx=hud.getContext('2d'), hudHint=document.getElementById('hudHint');
function drawHUD(angle){
  const N=getN(), W=hud.width, H=hud.height; hctx.clearRect(0,0,W,H);
  if(N===0){ hctx.fillStyle='#94a3b8'; hctx.font='600 16px ui-sans-serif'; hctx.textAlign='center'; hctx.textBaseline='middle'; hctx.fillText('ĐÃ HẾT MÃ',W/2,H/2); hudHint.textContent='Hết mã'; return; }
  const slice=getSlice(), at=normalize(-angle), idx=Math.floor(at/slice), span=3, bandH=H/span, start=idx-1;
  for(let k=0;k<span;k++){
    const i=(start+k+N*1000)%N, y=k*bandH;
    hctx.fillStyle=colorFor(i); hctx.fillRect(0,y,W-70,bandH-1);
    hctx.fillStyle='#0b1020'; hctx.font='900 42px ui-sans-serif'; hctx.textBaseline='middle'; hctx.textAlign='right';
    hctx.fillText(CODES[i], W-90, y+bandH/2+1); hctx.lineWidth=2; hctx.strokeStyle='#ffffff22'; hctx.strokeText(CODES[i], W-90, y+bandH/2+1);
  }
  
  hctx.strokeStyle='rgba(255,255,255,.2)'; hctx.lineWidth=1; hctx.strokeRect(0.5,0.5,W-1,H-1);
  hudHint.textContent = CODES[idx] ? `Đang chỉ: ${CODES[idx]}` : 'Đang quay...';
}

/********* SPIN *********/
let currentAngle=0, spinning=false;
const spinBtn=document.getElementById('spinBtn'), powerFill=document.getElementById('powerFill');
let holding=false, holdStart=0, rafId=0; const POWER_MAX_HOLD=2000;

function startHold(){ if(spinning||getN()===0) return; holding=true; holdStart=performance.now();
  const step=now=>{ if(!holding) return; const p=Math.min(POWER_MAX_HOLD,now-holdStart)/POWER_MAX_HOLD; powerFill.style.width=(p*100).toFixed(1)+'%'; rafId=requestAnimationFrame(step); };
  rafId=requestAnimationFrame(step);
}
function endHoldAndSpin(){ if(!holding||spinning) return; holding=false; cancelAnimationFrame(rafId);
  const p=Math.max(0.05,(performance.now()-holdStart)/POWER_MAX_HOLD); spin(p); setTimeout(()=>powerFill.style.width='0%',200);
}
spinBtn.addEventListener('mousedown',startHold);
spinBtn.addEventListener('touchstart',e=>{e.preventDefault();startHold();},{passive:false});
['mouseup','mouseleave'].forEach(ev=>spinBtn.addEventListener(ev,endHoldAndSpin));
spinBtn.addEventListener('touchend',endHoldAndSpin);
spinBtn.addEventListener('click',()=>{ if(!spinning && !holding && (!powerFill.style.width || powerFill.style.width==='0%')) spin(0.08); });

function spin(power=0.5){
  if(spinning||getN()===0) return; spinning=true; spinBtn.disabled=true;

  const valid=CODES.filter(c=>!BLOCKED_CODES.includes(c));
  if(valid.length===0){ alert('Tất cả mã còn lại đều bị chặn!'); spinning=false; spinBtn.disabled=false; return; }

  const targetCode=valid[Math.floor(Math.random()*valid.length)];
  const targetIndex=CODES.indexOf(targetCode);

  const TAU=Math.PI*2, slice=getSlice(), POINTER=0, targetAngle=targetIndex*slice+slice/2;
  let delta=POINTER-(currentAngle%TAU)-targetAngle; delta=(delta+TAU)%TAU; if(delta>0) delta-=TAU;

  const extraTurns=Math.round(6+power*20);
  const duration=Math.round(4000+power*8000);
  const finalAngle=currentAngle+delta+extraTurns*TAU;

  const start=performance.now(), startAngle=currentAngle;
  function frame(now){
    const t=Math.min(1,(now-start)/duration);
    const eased=1-Math.pow(1-t,5);
    const angle=startAngle+(finalAngle-startAngle)*eased;
    drawWheel(angle); currentAngle=angle;
    if(t<1) requestAnimationFrame(frame);
    else { spinning=false; spinBtn.disabled=false; showResult(targetCode, finalAngle); }
  }
  requestAnimationFrame(frame);
}

/********* AUTOSIZE 1 DÒNG *********/
function autosizeSingleLine(el, maxWidthPx, minPx=32){
  let size=parseFloat(getComputedStyle(el).fontSize);
  el.style.whiteSpace='nowrap'; el.style.maxWidth=maxWidthPx+'px';
  let guard=120;
  while(el.scrollWidth>maxWidthPx && size>minPx && guard-- > 0){
    size*=0.96; el.style.fontSize=size+'px';
  }
}

/********* CONFETTI TOÀN MÀN HÌNH (LIÊN TỤC) *********/
let confettiTimer = null;

function spawnConfetti(root, count){
  for (let i=0; i<count; i++){
    const el=document.createElement('i');
    el.style.setProperty('--x', (Math.random()*100).toFixed(2) + '%');
    el.style.setProperty('--w', (6 + Math.random()*8) + 'px');
    el.style.setProperty('--h', (10 + Math.random()*16) + 'px');
    el.style.setProperty('--dur', (1200 + Math.random()*1600) + 'ms');
    el.style.setProperty('--delay', (Math.random()*400) + 'ms');
    el.style.setProperty('--hue', Math.floor(Math.random()*360));
    el.addEventListener('animationend', () => el.remove());
    root.appendChild(el);
  }
}

function startConfettiFullScreen(options = {}){
  const { rate = 110, burst = 12 } = options;
  const root=document.getElementById('confettiFS');
  if(!root) return;
  root.innerHTML='';
  spawnConfetti(root, burst*2);
  if(confettiTimer) clearInterval(confettiTimer);
  confettiTimer=setInterval(()=>spawnConfetti(root, burst), rate);
}
function stopConfettiFullScreen(){
  const root=document.getElementById('confettiFS');
  if(confettiTimer){ clearInterval(confettiTimer); confettiTimer=null; }
  if(root) root.innerHTML='';
}

/********* RESULT / MODAL + LOG *********/
const logCard=document.getElementById('log'), logInner=document.getElementById('logInner');
const modal=document.getElementById('resultModal'),
      hitCodeEl=document.getElementById('hitCode'),
      hitNameEl=document.getElementById('hitName'),
      closeModal=document.getElementById('closeModal');
let pendingRemovalCode=null;

function showResult(code, stoppedAngle){
  hitCodeEl.textContent=code;
  hitNameEl.textContent=EMP[code];

  modal.classList.add('show');

  const maxCardWidth=Math.floor(window.innerWidth*0.95)-120;
  autosizeSingleLine(hitNameEl,maxCardWidth,28);
  autosizeSingleLine(hitCodeEl,maxCardWidth,28);

  startConfettiFullScreen({ rate: 110, burst: 12 });

  // append log
  if(logInner){
    const item=document.createElement('div'); item.className='row';
    const hue=Math.floor(Math.random()*360);
    item.style.background=`hsl(${hue} 70% 25% / .6)`;
    item.style.border=`1px solid hsl(${hue} 80% 45%)`;
    item.innerHTML=`<span class="code">${code}</span><span class="name">${EMP[code]}</span>`;
    logInner.appendChild(item);
    logCard.style.display='block';
    logInner.scrollTo({ top: logInner.scrollHeight, behavior:'smooth' });
  }

  pendingRemovalCode=code;
  currentAngle=normalize(stoppedAngle);
  drawWheel(currentAngle);
}

function finalizeWinnerRemoval(){
  if(pendingRemovalCode){
    const idx=CODES.indexOf(pendingRemovalCode);
    if(idx>=0) CODES.splice(idx,1);
    pendingRemovalCode=null;
    drawWheel(currentAngle);
  }
}

closeModal.addEventListener('click',()=>{
  stopConfettiFullScreen();
  finalizeWinnerRemoval();
  modal.classList.remove('show');
});
modal.addEventListener('click',e=>{
  if(e.target.id==='resultModal'){
    stopConfettiFullScreen();
    finalizeWinnerRemoval();
    modal.classList.remove('show');
  }
});

/********* SOCKET (nếu có) *********/
try{
  const socket=io();
  socket.on('spin',({power}={})=>{
    const p=(typeof power==='number'&&power>0&&power<=1)?power:0.5;
    if(!spinning) spin(p);
  });
}catch{}

/********* INIT + REDRAW khi resize/fullscreen *********/
drawWheel(0);
window.addEventListener('resize',()=>{
  if(modal.classList.contains('show')){
    const maxCardWidth=Math.floor(window.innerWidth*0.95)-120;
    autosizeSingleLine(hitNameEl,maxCardWidth,28);
    autosizeSingleLine(hitCodeEl,maxCardWidth,28);
  }
  drawWheel(currentAngle);
});
['fullscreenchange','webkitfullscreenchange','mozfullscreenchange','MSFullscreenChange']
  .forEach(ev => document.addEventListener(ev, () => {
    if(modal.classList.contains('show')){
      const maxCardWidth=Math.floor(window.innerWidth*0.95)-120;
      autosizeSingleLine(hitNameEl,maxCardWidth,28);
      autosizeSingleLine(hitCodeEl,maxCardWidth,28);
    }
    drawWheel(currentAngle);
  }));
