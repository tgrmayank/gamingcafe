(function(){
var au=document.getElementById('au'),N=document.getElementById('auN'),P=document.getElementById('auP'),B=document.getElementById('auB');
var skipped=false;try{skipped=sessionStorage.getItem('hg_skip')==='1'}catch(e){}
function ok(){var n=(store('hg_name')||'').trim(),p=store('hg_phone')||'';return n.length>=2&&/^[6-9]\d{9}$/.test(p)}
function lock(on){
  document.body.classList.toggle('au-lock',on);
  ['.app','.nav','.cta'].forEach(function(q){document.querySelectorAll(q).forEach(function(e){if(on){e.setAttribute('inert','');e.setAttribute('aria-hidden','true')}else{e.removeAttribute('inert');e.removeAttribute('aria-hidden')}})});
}
function clr(){['auNw','auPw'].forEach(function(i){document.getElementById(i).classList.remove('bad')});document.getElementById('auNe').textContent='';document.getElementById('auPe').textContent='';document.getElementById('auCe').textContent=''}
function show(){
  skipped=false;try{sessionStorage.removeItem('hg_skip')}catch(e){}
  var lg=document.querySelector('.brand .logo');if(lg)document.getElementById('auLg').src=lg.src;
  N.value=store('hg_name')||'';P.value=store('hg_phone')||'';clr();
  au.classList.add('on');lock(true);au.scrollTop=0;
  setTimeout(function(){(N.value?P:N).focus()},120);
}
function hide(){au.classList.remove('on');au.style.display='';lock(false)}
function skip(){document.dispatchEvent(new Event('hg:skip'));skipped=true;try{sessionStorage.setItem('hg_skip','1')}catch(e){}hide()}
window.hgLogin=show;
function submit(){
  var n=N.value.trim().replace(/\s+/g,' '),p=P.value.trim(),bad=null;clr();
  if(n.length<2){document.getElementById('auNe').textContent='Please enter your full name';document.getElementById('auNw').classList.add('bad');bad=N}
  if(!/^[6-9]\d{9}$/.test(p)){document.getElementById('auPe').textContent='Enter a valid 10-digit mobile number';document.getElementById('auPw').classList.add('bad');if(!bad)bad=P}
  var cC=document.getElementById('auC');if(!cC.checked){document.getElementById('auCe').textContent='Please tick the box to give your consent';if(!bad)bad=cC}
  if(bad){bad.focus();return}
  store('hg_name',n);store('hg_phone',p);store('hg_consent',JSON.stringify({at:new Date().toISOString(),policy:'v2.0 27-Nov-2026'}));
  if(typeof renderProfile==='function')renderProfile();
  hide();
  try{go(cur||'home')}catch(e){}
  toast('Welcome, '+n.split(' ')[0]);
  document.dispatchEvent(new Event('hg:login'));
}
B.addEventListener('click',submit);
document.getElementById('auSk').addEventListener('click',skip);
N.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();P.focus()}});
P.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();submit()}});
P.addEventListener('input',function(){P.value=P.value.replace(/\D/g,'').slice(0,10);clr()});
N.addEventListener('input',clr);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&au.classList.contains('on'))e.preventDefault()},true);
document.addEventListener('focusin',function(e){var lg=document.getElementById('lg');if(au.classList.contains('on')&&!au.contains(e.target)&&!(lg&&lg.contains(e.target)))N.focus()});
new MutationObserver(function(){if(!ok()&&!skipped&&(!au.classList.contains('on')||au.style.display))au.style.display='',show()}).observe(au,{attributes:true,attributeFilter:['class','style']});
var _lo=window.logoutProfile;
window.logoutProfile=function(){var had=ok();_lo.apply(this,arguments);if(had&&!ok())show()};
if(!ok()&&!skipped)show();
})();
