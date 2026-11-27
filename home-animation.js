(function(){
var H=document.getElementById('home');if(!H||!H.animate)return;
var hero=H.querySelector('.hero'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(hero&&!hero.querySelector('.hm-sheen')){var sh=document.createElement('i');sh.className='hm-sheen';hero.appendChild(sh)}
var E='cubic-bezier(.22,.8,.3,1)';
function up(el,d,dy,sc){if(!el)return;el.animate([{opacity:0,transform:'translateY('+dy+'px) scale('+(sc||1)+')'},{opacity:1,transform:'none'}],{duration:620,delay:d,easing:E,fill:'backwards'})}
function intro(){
  if(RM)return;
  hero.animate([{opacity:0,transform:'translateY(24px) scale(.96)'},{opacity:1,transform:'none'}],{duration:650,easing:E,fill:'backwards'});
  up(hero.querySelector('.tag'),150,14);
  var h1=hero.querySelector('h1');
  if(h1){up(h1,230,22)}
  up(hero.querySelector('p'),340,14);
  up(hero.querySelector('.btn'),430,16,.9);
  up(hero.querySelector('.on'),520,-10,.6);
  var big=hero.querySelector('.big');
  if(big)big.animate([{opacity:0,transform:'translateX(70px) rotate(8deg) scale(.85)'},{opacity:1,transform:'none'}],{duration:900,delay:250,easing:'cubic-bezier(.2,.9,.25,1.12)',fill:'backwards'});
  hero.querySelectorAll('.dots i').forEach(function(d,i){up(d,650+i*70,6)});
  H.querySelectorAll('.quick button').forEach(function(b,i){up(b,520+i*90,22,.85)});
}
var items='.sec,.game,.banner,.upd',io=null;
function arm(){
  if(RM||!('IntersectionObserver' in window))return;
  if(io)io.disconnect();
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('hm-v');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  var n=0;H.querySelectorAll(items).forEach(function(el){
    el.classList.remove('hm-v');el.classList.add('hm-r');
    el.style.setProperty('--d',((el.classList.contains('game')?(n++%2)*.08:0))+'s');
    io.observe(el)});
}
function dots(){
  var d=hero.querySelectorAll('.dots i');if(!d.length||RM)return;var k=0;
  function set(){d.forEach(function(x,i){x.style.width=i===k?'22px':'';x.style.opacity=i===k?'1':'.55'});k=(k+1)%d.length}
  set();if(window.__hmDots)clearInterval(window.__hmDots);window.__hmDots=setInterval(set,2400);
}
function run(){intro();arm();dots()}
run();
var _go=window.go;
if(typeof _go==='function')window.go=function(t){var r=_go.apply(this,arguments);if(t==='home')setTimeout(run,30);return r};
})();
