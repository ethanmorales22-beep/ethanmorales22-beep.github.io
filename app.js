// J.A.R.V.I.S. Command Center — renderer + core animation
const $ = s => document.querySelector(s);
let held = false;

/* ---------- clock ---------- */
function tickClock(){
  const now = new Date();
  $('#clock').textContent = now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  $('#dateline').textContent = now.toLocaleDateString('en-US',{weekday:'long', month:'long', day:'numeric', year:'numeric'});
}
setInterval(tickClock, 1000); tickClock();
$('#updatedLine').innerHTML = 'Data updated: <b>' + DATA.updated + '</b>';

/* ---------- left column ---------- */
const donePct = Math.round(DATA.system.tasksDone / DATA.system.tasksTotal * 100);
$('#gaugeVal').textContent = donePct + '%';
requestAnimationFrame(()=>{ $('#gaugeArc').style.transition = 'stroke-dashoffset 1.2s ease'; $('#gaugeArc').style.strokeDashoffset = (276.5 * (1 - donePct/100)).toFixed(1); });
$('#ovStats').innerHTML =
  '<div>Ventures <b>' + DATA.system.venturesActive + ' active</b></div>' +
  '<div>Team tasks <b>' + DATA.system.tasksDone + ' / ' + DATA.system.tasksTotal + '</b></div>' +
  '<div>Revenue <b>' + DATA.system.revenue + '</b></div>';
$('#healthNote').textContent = DATA.system.healthNote;

$('#services').innerHTML = DATA.services.map(s =>
  '<div class="svc"><span class="dot ' + s.state + '"></span>' + s.name +
  '<span class="st">' + (s.state === 'online' ? 'Online' : s.state === 'blocked' ? 'Blocked' : 'Standby') +
  (s.note ? '<br>' + s.note : '') + '</span></div>').join('');

$('#schedule').innerHTML = DATA.schedule.map(s =>
  '<div class="sched"><div class="w">' + s.when + '</div><div>' + s.what + '</div></div>').join('');

$('#alerts').innerHTML = DATA.alerts.map(a =>
  '<div class="alert ' + a.level + '">' + a.text + '</div>').join('');

/* ---------- center ---------- */
$('#diag').innerHTML = [
  ['AI Core', 'J.A.R.V.I.S.'],
  ['Ventures', DATA.system.venturesActive + ' online'],
  ['Daily Short', 'Ships 7:13 PM ET'],
  ['Top Performer', 'TapeNeverLies'],
  ['Open Decisions', DATA.needsYou.length + ' awaiting'],
  ['Repository', 'github.com/ethanmorales22-beep']
].map(([k,v]) => '<div><span>' + k + '</span><b>' + v + '</b></div>').join('');

$('#kpiStrip').innerHTML = DATA.kpis.map(k =>
  '<div class="kpi"><div class="v">' + k.value + '</div><div class="l">' + k.label + '</div></div>').join('');

$('#feed').innerHTML = DATA.activity.map(a =>
  '<div class="feed-item"><div class="t">' + a.time + '</div><div>' + a.text + '</div></div>').join('');

/* ---------- right column ---------- */
$('#operations').innerHTML = DATA.operations.map(o =>
  '<div class="task"><div class="tr"><span>' + o.name + '</span><b>' + o.pct + '%</b></div>' +
  '<div class="bar"><i style="width:' + o.pct + '%"></i></div></div>').join('');

function renderNeeds(){
  $('#needCount').textContent = DATA.needsYou.length;
  $('#needs').innerHTML = DATA.needsYou.map((n,i) => {
    const mark = localStorage.getItem('cc-need-' + i);
    return '<div class="need"><div class="v">' + n.venture + '</div><div class="i">' + n.item + '</div>' +
      '<div class="d">' + n.detail + '</div>' +
      (mark
        ? '<div class="d" style="margin-top:8px; color:' + (mark === 'approve' ? 'var(--green)' : 'var(--red)') + '; font-weight:700;">Marked: ' + mark.toUpperCase() + ' — confirm in chat to make it final.</div>'
        : '<div class="btns"><button class="btn approve" data-i="' + i + '" data-m="approve">Approve</button><button class="btn decline" data-i="' + i + '" data-m="decline">Decline</button></div>') +
      '</div>';
  }).join('');
  document.querySelectorAll('#needs .btn').forEach(b => b.addEventListener('click', () => {
    localStorage.setItem('cc-need-' + b.dataset.i, b.dataset.m); renderNeeds();
  }));
}
renderNeeds();

/* ---------- tabs + sectors ---------- */
const tabsEl = $('#tabs');
const shortNames = { tapeneverlies:'TapeNeverLies', wagwhittle:'Wag & Whittle', formforge:'FormForge', merrybright:'Merry Bright', hailmary:'HailMaryCo', baddays:'Bad Days' };
function buildTabs(){
  tabsEl.innerHTML = '<button class="tab active" data-v="core">Command Center</button>' +
    DATA.ventures.map(v => '<button class="tab" data-v="' + v.id + '">' + shortNames[v.id] + '</button>').join('');
  tabsEl.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => selectVenture(t.dataset.v)));
}
function selectVenture(id){
  tabsEl.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.v === id));
  const core = id === 'core';
  $('#corePanel').classList.toggle('hidden', !core);
  $('#sectorPanel').classList.toggle('hidden', core);
  if(!core){
    const v = DATA.ventures.find(x => x.id === id);
    $('#secName').textContent = v.name;
    $('#secStatus').textContent = v.status;
    $('#secKind').textContent = v.kind;
    $('#secHeadline').textContent = v.headline;
    $('#secKpis').innerHTML = v.kpis.map(([l,val]) => '<div class="kpi"><div class="v">' + val + '</div><div class="l">' + l + '</div></div>').join('');
    $('#secPoints').innerHTML = v.points.map(p => '<li>' + p + '</li>').join('');
    $('#secDecision').textContent = v.decision;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
buildTabs();

$('#quickActions').innerHTML =
  DATA.ventures.map(v => '<button class="btn ghost" data-v="' + v.id + '">' + shortNames[v.id] + '</button>').join('');
document.querySelectorAll('#quickActions .btn').forEach(b => b.addEventListener('click', () => selectVenture(b.dataset.v)));

/* ---------- emergency stop (display only) ---------- */
$('#stopBtn').addEventListener('click', () => {
  held = !held;
  document.querySelector('.status-pill').innerHTML = held
    ? '<i style="background:var(--red); box-shadow:0 0 10px var(--red);"></i> DISPLAY HELD BY COMMANDER'
    : '<i></i> ALL SYSTEMS OPERATIONAL';
  document.querySelector('.status-pill').style.borderColor = held ? 'rgba(255,84,112,.6)' : 'rgba(61,220,132,.55)';
  document.querySelector('.status-pill').style.color = held ? 'var(--red)' : 'var(--green)';
  $('#stopBtn').textContent = held ? '▶ Resume Display' : '■ Emergency Stop';
});

/* ---------- the core orb ---------- */
const oc = document.getElementById('orb'), ox = oc.getContext('2d');
const OW = oc.width, OH = oc.height, CX = OW/2, CY = OH/2, R = 96;
const pts = [];
for(let i=0;i<130;i++){
  const th = Math.random()*Math.PI*2, ph = Math.acos(2*Math.random()-1);
  pts.push({ th, ph, s: Math.random()*1.6+.5 });
}
function drawOrb(t){
  ox.clearRect(0,0,OW,OH);
  if(held){ requestAnimationFrame(drawOrb); return; }
  const rot = t/2600;
  // platform rings
  ox.strokeStyle = 'rgba(62,198,245,.28)'; ox.lineWidth = 1.2;
  [118, 138, 158].forEach((r,i) => {
    ox.beginPath(); ox.ellipse(CX, CY+104, r, r*0.24, 0, 0, Math.PI*2); ox.stroke();
  });
  // globe wireframe
  ox.strokeStyle = 'rgba(62,198,245,.35)';
  for(let k=0;k<6;k++){
    ox.beginPath(); ox.ellipse(CX, CY, R*Math.abs(Math.cos(rot + k*Math.PI/6)) + 2, R, 0, 0, Math.PI*2); ox.stroke();
  }
  for(let k=1;k<5;k++){
    const y = CY - R + (2*R/5)*k, w = Math.sqrt(Math.max(R*R - (y-CY)*(y-CY), 0));
    ox.beginPath(); ox.ellipse(CX, y, w, w*0.18, 0, 0, Math.PI*2); ox.stroke();
  }
  ox.beginPath(); ox.arc(CX, CY, R, 0, Math.PI*2); ox.strokeStyle = 'rgba(120,215,255,.6)'; ox.stroke();
  // surface points
  pts.forEach(p => {
    const th = p.th + rot;
    const px = CX + R*Math.sin(p.ph)*Math.cos(th), py = CY + R*Math.cos(p.ph);
    const front = Math.sin(p.ph)*Math.sin(th) > -0.2;
    ox.fillStyle = front ? 'rgba(140,225,255,.95)' : 'rgba(70,130,190,.35)';
    ox.beginPath(); ox.arc(px, py, p.s, 0, Math.PI*2); ox.fill();
  });
  // orbiting rings
  [[1.28, .5, '#e8b34b'], [1.45, -.32, '#3ec6f5']].forEach(([m, tilt, col], ri) => {
    ox.strokeStyle = col; ox.globalAlpha = .75; ox.lineWidth = 1.6;
    ox.beginPath(); ox.ellipse(CX, CY, R*m, R*m*0.34, tilt, 0, Math.PI*2); ox.stroke();
    const a = t/900 + ri*2.4;
    ox.fillStyle = col; ox.beginPath();
    ox.arc(CX + Math.cos(a)*R*m, CY + Math.sin(a)*R*m*0.34, 3.2, 0, Math.PI*2); ox.fill();
    ox.globalAlpha = 1;
  });
  // core glow
  const g = ox.createRadialGradient(CX,CY,2, CX,CY,44);
  g.addColorStop(0,'rgba(190,240,255,.95)'); g.addColorStop(.4,'rgba(62,198,245,.5)'); g.addColorStop(1,'rgba(62,198,245,0)');
  ox.fillStyle = g; ox.beginPath(); ox.arc(CX, CY, 44 + Math.sin(t/600)*3, 0, Math.PI*2); ox.fill();
  requestAnimationFrame(drawOrb);
}
requestAnimationFrame(drawOrb);

/* ---------- voice waveform ---------- */
const wc = document.getElementById('wave'), wx = wc.getContext('2d');
function drawWave(t){
  wx.clearRect(0,0,wc.width,wc.height);
  wx.strokeStyle = 'rgba(62,198,245,.9)'; wx.lineWidth = 2; wx.beginPath();
  for(let px=0; px<wc.width; px+=3){
    const env = Math.sin(px/wc.width*Math.PI);
    const y = wc.height/2 + Math.sin(px/16 + t/280) * 13 * env * (held ? .15 : 1);
    px === 0 ? wx.moveTo(px,y) : wx.lineTo(px,y);
  }
  wx.stroke();
  requestAnimationFrame(drawWave);
}
requestAnimationFrame(drawWave);
