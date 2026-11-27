(function(){
var ORD=['up','dn','cx'],_t=window.bxTab;
function cur(){var b=document.querySelector('#p-book .bx-seg button.on');var all=document.querySelectorAll('#p-book .bx-seg button');return b?Array.prototype.indexOf.call(all,b):0}
function slide(from,to){
  var el=document.getElementById('p-book');if(!el||!el.animate)return;
  var dir=to>from?1:-1;
  Array.prototype.forEach.call(el.children,function(c){
    if(c.classList.contains('bx-seg'))return;
    c.animate([{transform:'translateX('+(dir*44)+'px)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.22,.8,.3,1)'});
  });
  var on=el.querySelector('.bx-seg button.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
}
window.bxTab=function(t){var f=cur();_t.apply(this,arguments);slide(f,ORD.indexOf(t))};
var el=document.getElementById('p-book'),x0=0,y0=0,t0=0,on=false;
el.addEventListener('touchstart',function(e){if(e.touches.length!==1){on=false;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();on=!!el.querySelector('.bx-seg')},{passive:true});
el.addEventListener('touchend',function(e){
  if(!on)return;on=false;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;
  if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.6||Date.now()-t0>700)return;
  var i=cur(),n=i+(dx<0?1:-1);
  if(n<0||n>2){el.animate([{transform:'translateX('+(dx<0?-10:10)+'px)'},{transform:'none'}],{duration:200,easing:'ease-out'});return}
  bxTab(ORD[n]);
},{passive:true});
})();
