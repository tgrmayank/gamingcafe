(function(){
var m=document.getElementById('dm'),last=null;
window.hgDelAcc=function(){last=document.activeElement;m.classList.add('on')};
window.hgDelClose=function(){m.classList.remove('on');try{if(last&&last.focus)last.focus()}catch(e){}};
m.addEventListener('click',function(e){if(e.target===m)hgDelClose()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){e.preventDefault();hgDelClose()}},true);
window.hgEraseNow=function(){
 ['hg_name','hg_phone','hg_bookings','hg_nbase','hg_nread','hg_consent','hg_sound','hg_tickets'].forEach(function(k){try{store(k,null)}catch(e){}});
 try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('hg_')===0)localStorage.removeItem(k)})}catch(e){}
 try{sessionStorage.clear()}catch(e){}try{window.name=''}catch(e){}
 location.reload();
};
var rp=window.renderProfile;
function sync(){var a=document.getElementById('pacc'),l=document.getElementById('paccl'),b=document.getElementById('plogout');if(a&&b){a.style.display=b.style.display;if(l)l.style.display=b.style.display}}
if(typeof rp==='function'){window.renderProfile=function(){var r=rp.apply(this,arguments);sync();return r}}
function tk(){var e=document.getElementById('mtk');if(!e)return;try{var n=JSON.parse(store('hg_tickets')||'[]');var o=n.filter(function(t){return t.st==='open'}).length;e.textContent=n.length?(n.length+(n.length===1?' ticket':' tickets')+(o?' \u2022 '+o+' open':'')):'Raise and track your requests'}catch(x){}}
var _s=sync;sync=function(){_s();tk()};
sync();
})();
