(function(){
var au=document.getElementById('au'),H=document.getElementById('auH'),S=au.querySelector('.au-s'),bd=au.querySelector('.au-bd'),N=document.getElementById('auN');
var chip=document.createElement('div');chip.className='au-gc';
chip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M8 12.3l2.7 2.7L16 9.6"/></svg><div><b>Google account connected</b><small id="auGm">Add your details to finish</small></div><button type="button" id="auGb">Change</button>';
bd.insertBefore(chip,bd.querySelector('.au-f'));
function step(n){
  au.setAttribute('data-step',n);
  if(n===1){H.textContent='Continue with Google';S.textContent='Log in with your Google account to book slots and view your tickets.'}
  else{H.textContent='One last step';S.textContent='Add your name and mobile number. We use these for your bookings and tickets.';
    au.scrollTop=0;setTimeout(function(){try{(N.value?document.getElementById('auP'):N).focus()}catch(e){}},120)}
}
window.hgGoogleDone=function(u){u=u||{};
  var g=document.getElementById('auGm');g.textContent=u.email||'Add your details to finish';
  if(u.name&&!N.value)N.value=u.name;
  try{store('hg_google',JSON.stringify({email:u.email||'',name:u.name||'',pic:u.picture||''}))}catch(e){}
  step(2)};
document.getElementById('auGb').addEventListener('click',function(){step(1)});
step(1);
new MutationObserver(function(){if(au.classList.contains('on')&&!au._on){au._on=1;step(1)}else if(!au.classList.contains('on'))au._on=0}).observe(au,{attributes:true,attributeFilter:['class']});
})();
