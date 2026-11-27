/* Realistic rubber stamp: 3D tool, contact shadow, paper dent, synthesized foley sound */
(function(){
var NB=null,IR=null;
function noise(ctx){if(NB)return NB;var n=ctx.sampleRate*1.2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return NB=b}
function room(ctx){if(IR)return IR;var n=Math.floor(ctx.sampleRate*.32),b=ctx.createBuffer(2,n,ctx.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*.5}return IR=b}
function stampSound(imp,lift){
  if(typeof AC==='undefined'||!AC||!SND_ON)return;
  try{
    var ctx=AC,t=ctx.currentTime+.03,ti=t+imp,tl=t+lift,nb=noise(ctx);
    var out=ctx.createGain();out.gain.value=.95;
    var comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.attack.value=.002;comp.release.value=.12;
    out.connect(comp);comp.connect(ctx.destination);
    var cv=ctx.createConvolver();cv.buffer=room(ctx);var wet=ctx.createGain();wet.gain.value=.16;out.connect(cv);cv.connect(wet);wet.connect(ctx.destination);
    function nz(start,dur,type,f0,f1,peak,att,q){
      var s=ctx.createBufferSource();s.buffer=nb;var fl=ctx.createBiquadFilter();fl.type=type;fl.Q.value=q||.8;
      fl.frequency.setValueAtTime(f0,start);fl.frequency.exponentialRampToValueAtTime(Math.max(f1,20),start+dur);
      var g=ctx.createGain();g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(peak,start+(att||.003));g.gain.exponentialRampToValueAtTime(.0001,start+dur);
      s.connect(fl);fl.connect(g);g.connect(out);s.start(start,Math.random()*.5);s.stop(start+dur+.03)}
    function tone(start,type,f0,f1,dur,peak,att){
      var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;
      o.frequency.setValueAtTime(f0,start);o.frequency.exponentialRampToValueAtTime(f1,start+dur);
      g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(peak,start+(att||.002));g.gain.exponentialRampToValueAtTime(.0001,start+dur);
      o.connect(g);g.connect(out);o.start(start);o.stop(start+dur+.03)}
    /* hand moving: soft air + cloth */
    nz(t+.02,imp*.62,'bandpass',380,900,.035,.25,.6);
    /* quick drop whoosh */
    nz(ti-.11,.1,'bandpass',500,2300,.1,.07,.9);
    /* IMPACT: wood tick, body, thump, paper slap, rubber press */
    nz(ti,.012,'highpass',1800,3000,.5,.001,.7);
    tone(ti,'sine',165,78,.1,.85,.002);
    tone(ti,'triangle',96,54,.16,.55,.002);
    tone(ti,'sine',72,46,.22,.5,.004);
    nz(ti,.06,'bandpass',1500,800,.4,.002,1);
    nz(ti+.004,.12,'lowpass',650,230,.45,.004,.7);
    /* settle */
    nz(ti+.055,.025,'bandpass',950,700,.13,.002,1);
    tone(ti+.055,'sine',118,80,.06,.14,.002);
    /* lift: sticky peel + handle scuff */
    nz(tl,.1,'highpass',2400,5200,.1,.01,.7);
    for(var i=0;i<4;i++)nz(tl+.01+Math.random()*.08,.004,'highpass',2800,3800,.09,.001,.7);
    nz(tl,.16,'lowpass',900,300,.05,.03,.6);
  }catch(e){}
}
var TOOL='<svg viewBox="0 0 120 150" aria-hidden="true"><defs>'
 +'<radialGradient id="stKn" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#d9a672"/><stop offset=".42" stop-color="#9b6332"/><stop offset="1" stop-color="#4a2915"/></radialGradient>'
 +'<linearGradient id="stNk" x1="0" x2="1"><stop offset="0" stop-color="#34200f"/><stop offset=".3" stop-color="#a06a3a"/><stop offset=".5" stop-color="#c99058"/><stop offset=".78" stop-color="#7a4a24"/><stop offset="1" stop-color="#2f1c0c"/></linearGradient>'
 +'<linearGradient id="stMt" x1="0" x2="1"><stop offset="0" stop-color="#4a4b52"/><stop offset=".28" stop-color="#f1f2f5"/><stop offset=".5" stop-color="#a2a3ab"/><stop offset=".78" stop-color="#d7d8de"/><stop offset="1" stop-color="#383940"/></linearGradient>'
 +'<linearGradient id="stBk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6130"/><stop offset="1" stop-color="#58341a"/></linearGradient>'
 +'<linearGradient id="stSd" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>'
 +'<linearGradient id="stRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a32"/><stop offset="1" stop-color="#0d0d11"/></linearGradient>'
 +'<filter id="stGr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.38" numOctaves="3" seed="5" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0.16 0 0 0 0 0.08 0 0 0 0 0.03 0 0 0 1.5 -0.38" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>'
 +'<filter id="stBl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>'
 +'</defs>'
 /* knob */
 +'<path id="stKp" d="M33 40C32 9 88 9 87 40C87 48 83 52 77 54H43C37 52 33 48 33 40Z" fill="url(#stKn)"/>'
 +'<use href="#stKp" filter="url(#stGr)" opacity=".55"/>'
 +'<ellipse cx="51" cy="21" rx="12" ry="6" fill="#fff" opacity=".42" filter="url(#stBl)" transform="rotate(-18 51 21)"/>'
 +'<path d="M33 40C33 46 37 51 43 54H77C83 51 87 46 87 40" fill="none" stroke="#2a1608" stroke-opacity=".35" stroke-width="1.2"/>'
 /* neck */
 +'<rect id="stNp" x="46" y="52" width="28" height="27" fill="url(#stNk)"/><use href="#stNp" filter="url(#stGr)" opacity=".5"/>'
 +'<path d="M46 60h28M46 67h28" stroke="#2a1608" stroke-opacity=".55" stroke-width="1.4"/><path d="M46 61.5h28M46 68.5h28" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>'
 /* metal collar */
 +'<path d="M34 77C34 74 38 73 42 73H78C82 73 86 74 86 77V86C86 89 82 90 78 90H42C38 90 34 89 34 86Z" fill="url(#stMt)"/>'
 +'<path d="M36 76.5H84" stroke="#fff" stroke-opacity=".75" stroke-width="1.2"/><path d="M35.5 88.5H84.5" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>'
 /* wooden base block */
 +'<path d="M14 100C14 94 20 91 27 91H93C100 91 106 94 106 100Z" fill="#c0894f"/><path d="M14 100H106" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>'
 +'<rect id="stBs" x="14" y="100" width="92" height="34" rx="3" fill="url(#stBk)"/><use href="#stBs" filter="url(#stGr)" opacity=".6"/>'
 +'<rect x="14" y="100" width="92" height="34" rx="3" fill="url(#stSd)"/>'
 +'<text x="60" y="121" text-anchor="middle" font-family="Georgia,serif" font-size="7.4" font-weight="700" letter-spacing="2.2" fill="#2a1608" fill-opacity=".5">HERITAGE</text>'
 /* rubber die + ink */
 +'<path d="M19 134H101V141C101 144 99 145 96 145H24C21 145 19 144 19 141Z" fill="url(#stRb)"/>'
 +'<path d="M19 141H101V143C101 145 99 146 96 146H24C21 146 19 145 19 143Z" fill="currentColor" opacity=".92"/>'
 +'<path d="M22 136.5H98" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/></svg>';
window.stampAfter=function(prt,quiet){
  try{
    var mark=prt.querySelector('.tk-sm');if(!mark||prt._stp)return;prt._stp=1;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){prt.classList.add('stamped');return}
    setTimeout(function(){doStamp(prt,mark)},quiet?350:1000);
  }catch(e){}
};
function doStamp(prt,mark){
  if(!prt.isConnected)return;
  var pr=prt.getBoundingClientRect(),mr=mark.getBoundingClientRect();
  var cx=mr.left-pr.left+mr.width/2,cy=mr.top-pr.top+mr.height/2;
  var cls=(mark.getAttribute('class').match(/s-\w+/)||['s-ok'])[0];
  var sh=document.createElement('div');sh.className='stp-sh';sh.style.left=cx+'px';sh.style.top=(cy+4)+'px';
  var dent=document.createElement('div');dent.className='stp-dent';dent.style.left=cx+'px';dent.style.top=cy+'px';
  var tool=document.createElement('div');tool.className='stp '+cls;tool.innerHTML=TOOL;
  tool.style.left=(cx-60)+'px';tool.style.top=(cy-141)+'px';
  prt.appendChild(dent);prt.appendChild(sh);prt.appendChild(tool);
  var D=2500,IMP=.52,LIFT=.76;
  var T=function(x,y,z,rx,ry,rz,sy){return 'perspective(750px) translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg) scale(1,'+sy+')'};
  var kf=[
   {transform:T(90,-210,170,48,-22,24,1),opacity:0,offset:0,easing:'cubic-bezier(.25,.6,.3,1)'},
   {transform:T(30,-120,95,30,-8,8,1),opacity:1,offset:.2,easing:'cubic-bezier(.4,0,.35,1)'},
   {transform:T(6,-62,48,16,-2,-6,1),opacity:1,offset:.36,easing:'ease-in-out'},
   {transform:T(2,-58,44,15,-1,-8,1),opacity:1,offset:.44,easing:'cubic-bezier(.7,0,.95,.55)'},
   {transform:T(0,0,0,0,0,-10,1),opacity:1,offset:IMP,easing:'cubic-bezier(.2,.9,.3,1)'},
   {transform:T(0,4,-4,-1.5,.5,-10,.93),opacity:1,offset:.575,easing:'ease-out'},
   {transform:T(0,3,-3,-.6,0,-9.2,.95),opacity:1,offset:.68,easing:'ease-in-out'},
   {transform:T(0,2,-2,0,0,-10.4,.97),opacity:1,offset:LIFT,easing:'cubic-bezier(.3,0,.5,1)'},
   {transform:T(-8,-34,26,10,3,-14,1),opacity:1,offset:.87,easing:'cubic-bezier(.4,0,.8,.6)'},
   {transform:T(-46,-190,150,34,16,-26,1),opacity:0,offset:1}
  ];
  try{primeAudio()}catch(e){}
  stampSound(D*IMP/1000,D*LIFT/1000);
  var an=tool.animate(kf,{duration:D,fill:'forwards'});
  sh.animate([{opacity:.08,transform:'rotate(-10deg) scale(2.3,2)',offset:0},{opacity:.16,transform:'rotate(-10deg) scale(1.9,1.7)',offset:.2},{opacity:.3,transform:'rotate(-10deg) scale(1.35,1.25)',offset:.44},{opacity:.62,transform:'rotate(-10deg) scale(.96,.96)',offset:IMP},{opacity:.55,transform:'rotate(-10deg) scale(.94,.94)',offset:LIFT},{opacity:.2,transform:'rotate(-10deg) scale(1.5,1.4)',offset:.88},{opacity:0,transform:'rotate(-10deg) scale(2.3,2)',offset:1}],{duration:D,fill:'forwards'});
  setTimeout(function(){
    if(!prt.isConnected)return;
    prt.classList.add('stamped');
    try{mark.animate([{opacity:0,transform:'rotate(-10deg) scale(1.05)',filter:'blur(2.4px)'},{opacity:.95,transform:'rotate(-10deg) scale(1.02)',filter:'blur(.8px)',offset:.35},{opacity:.9,transform:'rotate(-10deg) scale(1)',filter:'blur(0)'}],{duration:420,easing:'cubic-bezier(.2,.8,.3,1)'})}catch(e){}
    try{dent.animate([{opacity:0,transform:'rotate(-10deg) scale(.7)'},{opacity:.9,transform:'rotate(-10deg) scale(1)',offset:.3},{opacity:0,transform:'rotate(-10deg) scale(1.12)'}],{duration:700,easing:'ease-out',fill:'forwards'})}catch(e){}
    var tk=prt.querySelector('.tk');
    try{if(tk)tk.animate([{transform:'translateY(0)'},{transform:'translateY(3.5px)'},{transform:'translateY(-1px)'},{transform:'translateY(.6px)'},{transform:'translateY(0)'}],{duration:300,composite:'add'})}catch(e){}
    try{if(navigator.vibrate)navigator.vibrate([26])}catch(e){}
  },D*IMP);
  setTimeout(function(){
    try{mark.animate([{filter:'brightness(1.18) contrast(1.06)'},{filter:'none'}],{duration:1100,easing:'ease-out'})}catch(e){}
  },D*LIFT);
  an.onfinish=function(){tool.remove();sh.remove();dent.remove()};an.oncancel=function(){tool.remove();sh.remove();dent.remove()};
}
})();
