/* "At the cafe" photo slider on the game details page.
   Add your own photos like:  window.HG_CAFE_PICS = { 'GTA V': [ {src:'photos/gta1.jpg', cap:'PS5 station'}, 'photos/gta2.jpg' ] };
   Games with no photos yet show placeholder slides. */
(function(){
var timer=null;
function esc2(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function slidesFor(x){
  var P=(window.HG_CAFE_PICS||{})[x.n];
  if(P&&P.length)return P.map(function(p,i){p=typeof p==='string'?{src:p}:p;return {photo:p.src,cap:p.cap||'',tag:'At Heritage'}});
  var catCap={'Console':'Console station with big-screen play','Table':'Full-size table, ready when you are','Board & Cards':'Board & card games at your table'}[x.c]||'Play at Heritage';
  var catImg=(x.img&&gimgs[x.img])||(x.c==='Console'?gimgs['PS5']:null);
  var logo=document.querySelector('.brand .logo');
  var sl=[{bg:x.col||'#0a4fd6,#29b6f6',ab:x.ab||x.n.charAt(0),cap:x.n,tag:x.p||x.c}];
  if(catImg)sl.push({bg:'#061a4a,#0a4fd6',img:catImg,cap:catCap,tag:x.c});
  sl.push({bg:'#061a4a,#0b2a6b',img:logo&&logo.src,cap:'Real photos of this setup coming soon',tag:'Heritage Gaming Cafe'});
  return sl;
}
function slideHtml(o,i,n){
  var inner;
  if(o.photo)inner='<img class="cv-ph" alt="" loading="lazy" draggable="false" src="'+esc2(o.photo)+'">';
  else inner=(o.img?'<img class="cv-in" alt="" draggable="false" src="'+esc2(o.img)+'">':'<span class="cv-ab">'+esc2(o.ab||'')+'</span>');
  var st=o.photo?'background:#0b1f4d':'background:linear-gradient(135deg,'+o.bg+')';
  return '<div class="cv-sl" style="'+st+'" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' of '+n+'">'+inner+'<div class="cv-cap"><small>'+esc2(o.tag||'')+'</small>'+esc2(o.cap||'')+'</div></div>';
}
function build(x){
  var S=slidesFor(x),n=S.length;
  var html='<section class="dt-sec cv-sec" id="cvSec"><h3>At the cafe</h3><div class="cv" role="region" aria-roledescription="carousel" aria-label="Photos of '+esc2(x.n)+' at Heritage"><div class="cv-vp"><div class="cv-tr nt">'
   +slideHtml(S[n-1],n-1,n)+S.map(function(o,i){return slideHtml(o,i,n)}).join('')+slideHtml(S[0],0,n)
   +'</div></div><span class="cv-n"></span><div class="cv-dots">'+S.map(function(_,i){return '<button type="button" aria-label="Go to slide '+(i+1)+'"></button>'}).join('')+'</div></div></section>';
  return {html:html,n:n};
}
function init(root,n){
  var vp=root.querySelector('.cv-vp'),tr=root.querySelector('.cv-tr'),dots=[].slice.call(root.querySelectorAll('.cv-dots button')),num=root.querySelector('.cv-n');
  var idx=1,w=vp.clientWidth||1,down=false,sx=0,dx=0,hold=false;
  function real(){return (idx-1+n)%n}
  function paint(){dots.forEach(function(d,i){d.classList.toggle('on',i===real())});num.textContent=(real()+1)+' / '+n;num.style.display=n>1?'':'none';root.querySelector('.cv-dots').style.display=n>1?'':'none'}
  function set(anim,off){tr.classList.toggle('nt',!anim);tr.style.transform='translateX('+(-idx*w+(off||0))+'px)'}
  function go(i,anim){idx=i;set(anim!==false,0);paint()}
  tr.addEventListener('transitionend',function(){if(idx===0){idx=n;set(false,0)}else if(idx===n+1){idx=1;set(false,0)}});
  function next(){if(!down)go(idx+1)}
  dots.forEach(function(d,i){d.addEventListener('click',function(e){e.stopPropagation();go(i+1);restart()})});
  vp.addEventListener('pointerdown',function(e){if(n<2)return;down=true;sx=e.clientX;dx=0;w=vp.clientWidth||1;vp.classList.add('drag');
    if(idx===0){idx=n}else if(idx===n+1){idx=1}set(false,0);try{vp.setPointerCapture(e.pointerId)}catch(_){}});
  vp.addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-sx;set(false,dx)});
  function end(){if(!down)return;down=false;vp.classList.remove('drag');
    if(Math.abs(dx)>w*0.18)go(idx+(dx<0?1:-1));else go(idx);dx=0;restart()}
  vp.addEventListener('pointerup',end);vp.addEventListener('pointercancel',end);
  root.addEventListener('mouseenter',function(){hold=true});root.addEventListener('mouseleave',function(){hold=false});
  function restart(){stop();if(n<2||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    timer=setInterval(function(){
      if(!root.isConnected){stop();return}
      if(hold||down||document.hidden||!root.offsetParent)return;
      var r=root.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
      next()},3500)}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  window.addEventListener('resize',function(){if(root.isConnected){w=vp.clientWidth||1;set(false,0)}});
  paint();w=vp.clientWidth||1;set(false,0);
  requestAnimationFrame(function(){w=vp.clientWidth||1;set(false,0)});
  restart();
}
var _og=window.openGame;
if(typeof _og!=='function')return;
window.openGame=function(i){
  var r=_og.apply(this,arguments);
  try{
    var x=GAMES[i],box=document.getElementById('p-detail');if(!box||!x)return r;
    var old=document.getElementById('cvSec');if(old)old.remove();
    var secs=[].slice.call(box.querySelectorAll('.dt-sec')),anchor=null;
    secs.forEach(function(e){var h=e.querySelector('h3');if(h&&/About this game/i.test(h.textContent))anchor=e});
    var b=build(x),t=document.createElement('div');t.innerHTML=b.html;var sec=t.firstChild;
    if(anchor)anchor.parentNode.insertBefore(sec,anchor);else box.appendChild(sec);
    init(sec.querySelector('.cv'),b.n);
  }catch(e){}
  return r;
};
})();
