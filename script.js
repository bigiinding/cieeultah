/* =====================================================
   EDIT DI SINI SAJA — semua konten ada di CONFIG ini.
   - src foto: isi path ("img/foto1.jpg") atau URL.
     Kosongkan ("") untuk memakai placeholder abu-abu.
   - music: path file audio, mis. "music/lagu.mp3"
   ===================================================== */
const CONFIG = {
  name: "Ratna Sari Dewi",
  birthday: "30 November",            // teks tanggal ulang tahun
  mainPhoto: { src: "1.jpeg", caption: "that one good photo" },

  music: { src: "Sore.mp3", title: "play" },  // "" = player tampil tapi belum ada lagu

  photos: [
    { src: "2.jpeg", caption: "we were beautiful, just not forever." },
    { src: "3.jpeg", caption: "the person I once called home" },
    { src: "4.jpeg", caption: "some memories still feel like yesterday." },
    { src: "5.jpeg", caption: "i still remember the little things." },
    { src: "6.jpeg", caption: "some goodbyes never really end." },
    { src: "7.jpeg", caption: "i hope life is kinder to you than goodbye was." },
    { src: "8.jpeg", caption: "you were my favorite almost." },
    { src: "9.jpeg", caption: "i wish we had met at a better time.." }
  ],

  facts: [
    { tag: "fact", text: "Still remembers the smallest details about us." },
    { tag: "habit", text: "Sometimes rereads old conversations at midnight." },
    { tag: "inside joke", text: "A thousand memories hidden in a single word.KATANYA BOCAH MONYETT YAHAYY" },
    { tag: "soundtrack", text: "Every song somehow brings someone back." },
    { tag: "unpopular opinion", text: "Not everyone you lose is meant to be forgotten." },
    { tag: "certified", text: "An expert at pretending everything feels okay." }
  ],

  letter: [   // satu item = satu paragraf
    "Hi.",
"Waktu membawa kita sejauh ini, menjadi dua orang dengan kehidupan dan cerita masing-masing. Tapi ada beberapa kenangan yang ternyata nggak ikut menua bersama waktu.",
"Aku nggak ingin mengubah masa lalu, apalagi meminta sesuatu yang sudah selesai. Aku cuma ingin berterima kasih karena pernah menjadi bagian dari hidupmu, dan karena kamu pernah menjadi bagian dari hidupku.",
"Jika semesta tak lagi mempertemukan kita, semoga hidup tetap memperlakukanmu dengan baik."
  ],
  signature: "— your ex",

  secrets: [  // pesan muncul bergantian tiap tombol ditekan
    "one last thing.",

"if there's one thing I hope you never forget, it's that you mattered. More than words could ever explain.",

"that's all I wanted you to know.",
    "…you can stop pressing now."
  ],
  easter: "you found the archive's back door. nothing here. (a little something.)",

  intro: { title: "well, look who's getting older.", sub: "another year added to the archive.", button: "[ open the archive ]" },
  final: { l1: "Another year, another chapter.",
           l2: "I hope this year brings you the kind of happiness you don't have to pretend about. May you find reasons to smile in the smallest moments and peace in places you never expected.",
           l3: "happy birthday. somewhere, someone is wishing you the best." }
};

/* ================= kode di bawah tidak perlu diubah ================= */
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),3200); }

async function typeText(el, text, speed=45){
  if(reduce){ el.textContent=text; return; }
  el.textContent='';
  for(const ch of text){ el.textContent+=ch; await sleep(speed+Math.random()*30); }
}

/* placeholder foto: tone abu-abu hangat, bergaris seperti negatif */
function placeholder(i){
  const tones=['#8d8982','#a39e95','#77736d','#9a958c','#6f6b66'];
  const c=tones[i%tones.length];
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><rect width='600' height='600' fill='${c}'/><circle cx='300' cy='250' r='80' fill='rgba(0,0,0,.15)'/><rect x='170' y='350' width='260' height='260' rx='130' fill='rgba(0,0,0,.15)'/><text x='300' y='580' font-family='serif' font-size='26' fill='rgba(255,255,255,.7)' text-anchor='middle'>replace me ${String(i+1).padStart(2,'0')}</text></svg>`;
  return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
}
const srcOf=(p,i)=>p.src||placeholder(i);

/* ---------- build content ---------- */
function build(){
  $('yr').textContent=new Date().getFullYear();
  $('name').textContent=CONFIG.name;
  $('date').textContent=CONFIG.birthday;
  $('mainPhoto').src=srcOf(CONFIG.mainPhoto,9);
  $('mainCap').textContent=CONFIG.mainPhoto.caption;
  document.title='A Little Archive of '+CONFIG.name;

  const pol=$('polaroids'), sheet=$('sheet');
  CONFIG.photos.forEach((p,i)=>{
    const b=document.createElement('button');
    b.className='pol reveal'; b.style.setProperty('--r',((i%5)-2)*1.6+'deg');
    b.innerHTML=`<img loading="lazy" alt="${p.caption}"><span></span>`;
    b.querySelector('img').src=srcOf(p,i); b.querySelector('span').textContent=p.caption;
    b.onclick=()=>openLb(i); pol.appendChild(b);

    const f=document.createElement('button');
    f.className='frame'; f.setAttribute('aria-label','Open photo '+(i+1));
    f.innerHTML=`<img loading="lazy" alt=""><i>${i+1}A &#9656; KODAK 400</i>`;
    f.querySelector('img').src=srcOf(p,i); f.onclick=()=>openLb(i); sheet.appendChild(f);
  });

  const clips=$('clips');
  CONFIG.facts.forEach((f,i)=>{
    const d=document.createElement('div'); d.className='clip reveal';
    d.style.setProperty('--r',((i%4)-1.5)*1.4+'deg');
    d.innerHTML='<h5></h5><p></p>';
    d.querySelector('h5').textContent=f.tag; d.querySelector('p').textContent=f.text;
    clips.appendChild(d);
  });

  const pin=$('paperIn');
  CONFIG.letter.forEach(t=>{ const p=document.createElement('p'); p.textContent=t; pin.appendChild(p); });
  const s=document.createElement('p'); s.className='sig'; s.textContent=CONFIG.signature; pin.appendChild(s);
}

/* ---------- scroll reveal ---------- */
function setupReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15});
  document.querySelectorAll('.reveal,.title').forEach(el=>{ el.classList.add('reveal'); io.observe(el); });
}

/* ---------- lightbox ---------- */
let cur=0;
function showLb(){
  const p=CONFIG.photos[cur];
  $('lbImg').src=srcOf(p,cur); $('lbImg').alt=p.caption; $('lbCap').textContent=p.caption;
}
function openLb(i){ cur=i; showLb(); $('lb').hidden=false; $('lbX').focus(); }
function closeLb(){ $('lb').hidden=true; }
function stepLb(d){ cur=(cur+d+CONFIG.photos.length)%CONFIG.photos.length; showLb(); }
$('lbX').onclick=closeLb; $('lbP').onclick=()=>stepLb(-1); $('lbN').onclick=()=>stepLb(1);
$('lb').addEventListener('click',e=>{ if(e.target===$('lb')) closeLb(); });

/* ---------- music ---------- */
const audio=$('audio'); let playing=false;
function setupMusic(){
  if(CONFIG.music.src) audio.src=CONFIG.music.src;
  $('musicBtn').onclick=async()=>{
    if(!CONFIG.music.src){ toast('belum ada lagu. isi CONFIG.music.src di script.js'); return; }
    try{ playing?audio.pause():await audio.play(); }catch{ toast('browser memblokir audio, coba tekan lagi.'); }
  };
  audio.onplay=()=>setMusic(true); audio.onpause=()=>setMusic(false);
}
function setMusic(on){
  playing=on; $('musicBtn').classList.toggle('playing',on);
  $('musicIcon').innerHTML=on?'&#10073;&#10073;':'&#9654;';
  $('musicT').textContent=on?'pause':CONFIG.music.title;
  $('musicBtn').setAttribute('aria-label',on?'Pause music':'Play music');
}

/* ---------- letter, secret, easter eggs ---------- */
function setupInteractions(){
  $('letterBtn').onclick=()=>{
    const o=$('paper').classList.toggle('open');
    $('letterBtn').textContent=o?'[ close the letter ]':'[ open the letter ]';
    $('letterBtn').setAttribute('aria-expanded',o);
    if(o) setTimeout(()=>$('paper').scrollIntoView({behavior:'smooth',block:'center'}),250);
  };

  let n=0;
  $('secretBtn').onclick=async e=>{
    const b=e.currentTarget, m=$('secretMsg');
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    const msg=CONFIG.secrets[Math.min(n,CONFIG.secrets.length-1)];
    n++; b.textContent=n>=CONFIG.secrets.length?'okay, okay':'still not pressing';
    await typeText(m,msg,35);
  };

  let taps=0,tm;                         // egg 1: ketuk nama 5x
  $('name').onclick=()=>{ taps++; clearTimeout(tm); tm=setTimeout(()=>taps=0,1500); if(taps>=5){ taps=0; toast(CONFIG.easter); } };

  let buf='';                            // egg 2: ketik "archive"
  addEventListener('keydown',e=>{
    if(!$('lb').hidden){ if(e.key==='Escape')closeLb(); if(e.key==='ArrowLeft')stepLb(-1); if(e.key==='ArrowRight')stepLb(1); return; }
    buf=(buf+e.key.toLowerCase()).slice(-7);
    if(buf==='archive'){ document.body.style.filter='grayscale(1) contrast(1.1)'; toast('developed in black & white.'); setTimeout(()=>document.body.style.filter='',4000); }
  });

  let clicks=0;                          // egg 3: klik grain/footer "back to top" 3x pelan
  document.querySelector('.back').addEventListener('dblclick',()=>toast('you really scrolled all the way down. respect.'));
}

/* ---------- final page typing (sekali, saat terlihat) ---------- */
function setupFinal(){
  const io=new IntersectionObserver(async es=>{
    if(!es[0].isIntersecting) return; io.disconnect();
    await typeText($('f1'),CONFIG.final.l1,55); await sleep(400);
    await typeText($('f2'),CONFIG.final.l2,22); await sleep(700);
    await typeText($('f3'),CONFIG.final.l3,60);
  },{threshold:.5});
  io.observe($('final'));
}

/* ---------- intro & page transition ---------- */
async function intro(){
  const t=$('introTitle');
  await sleep(500);
  await typeText(t,CONFIG.intro.title,65); t.classList.add('done');
  await sleep(300); await typeText($('introSub'),CONFIG.intro.sub,35);
  $('openBtn').textContent=CONFIG.intro.button; $('openBtn').hidden=false;
}
$('openBtn').onclick=async()=>{
  const c=$('curtain'); c.classList.add('on'); await sleep(750);
  $('intro').hidden=true; $('site').hidden=false; $('musicBtn').hidden=false;
  document.body.classList.remove('locked'); scrollTo(0,0);
  setupReveal(); setupFinal(); setMusic(false);
  await sleep(120); c.classList.remove('on');
  if(CONFIG.music.src) toast('there\'s a song. bottom right, if you want it.');
};

build(); setupMusic(); setupInteractions(); intro();
