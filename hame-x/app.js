const $ = id => document.getElementById(id);
const themes = [
  ['forest','森','Forest'],['studio','スタジオ','Studio'],['night','ナイト','Night'],
  ['space','宇宙','Space'],['aurora','オーロラ','Aurora'],['sunrise','朝焼け','Sunrise'],['paper','和紙','Washi']
];
let lang = 1, theme = 0;
const words = Array.from(document.querySelectorAll('[data-en]'),el=>[el,el.innerHTML]);
function selectTheme(n) {
  theme = n;
  $('back').src = 'assets/'+themes[n][0]+'.jpg';
  $('current').textContent = themes[n][lang];
  Array.from($('swatches').children).forEach((button,i) => {
    button.setAttribute('aria-pressed',String(i===n));
    button.title=themes[i][lang];
    button.setAttribute('aria-label',button.title);
  });
}
themes.forEach(([name],i)=>{
  const b = document.createElement('button');
  b.style.backgroundImage = 'url("assets/'+name+'.jpg")';
  b.onclick = ()=>selectTheme(i);
  $('swatches').append(b);
});
function setLanguage(en) {
  lang = en ? 2 : 1;
  document.documentElement.lang = en ? 'en' : 'ja';
  document.title = en ? '画面収録pro — Turn screen recordings into 3D demos' : '画面収録pro — 画面録画を、立体的なアプリ紹介動画に。';
  for(const [el,ja] of words) el.innerHTML = en ? el.dataset.en : ja;
  $('lang').textContent = en ? 'JA' : 'EN';
  $('lang').setAttribute('aria-label',en?'日本語に切り替え':'Switch to English');
  selectTheme(theme);
}
$('lang').onclick=()=>{
  setLanguage(lang===1);
  try { localStorage.setItem('hp-lang',document.documentElement.lang); } catch {}
};
let pref = new URLSearchParams(location.search).get('lang');
try { pref ||= localStorage.getItem('hp-lang'); } catch {}
setLanguage(pref ? pref==='en' : !navigator.language.startsWith('ja'));
document.querySelectorAll('.display').forEach(el=>{
  el.setAttribute('aria-hidden','true');
  el.innerHTML='<div class="screen"><div><small>● &nbsp; FIELD NOTES</small><b>Daybreak</b><span>05:42 &nbsp; / &nbsp; JAPAN</span><i></i></div></div>';
});
for(const id of ['phone','duo']) $(id).onclick=()=>{
  $('device').classList.toggle('phone',id==='phone');
  for(const key of ['phone','duo']) $(key).setAttribute('aria-pressed',String(key===id));
};
let pitch=-7,drag;
function pose(yaw,p) {
  $('tilt').value=String(yaw);
  pitch=Math.max(-26,Math.min(26,p));
  $('device').style.setProperty('--yaw',$('tilt').value+'deg');
  $('device').style.setProperty('--pitch',pitch+'deg');
}
$('tilt').oninput=()=>pose($('tilt').value,pitch);
$('reset').onclick=()=>pose(0,0);
$('stage').onpointerdown=e=>{
  if(e.target.closest('button')||!e.isPrimary)return;
  drag=[e.clientX,e.clientY,Number($('tilt').value),pitch];
  $('stage').setPointerCapture(e.pointerId);
};
$('stage').onpointermove=e=>{
  if(!drag||!e.isPrimary)return;
  pose(drag[2]+(e.clientX-drag[0])*0.4,drag[3]-(e.clientY-drag[1])*0.28);
};
$('stage').onlostpointercapture=()=>{drag=null};
