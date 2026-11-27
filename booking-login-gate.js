/* Booking: login is required before the "Confirm booking" step */
(function(){
var pend=0,_rf=window.renderFlow;
if(typeof _rf!=='function')return;
window.renderFlow=function(){
  if(typeof B!=='undefined'&&B&&B.step>=3&&!B.done&&typeof hgLoggedIn==='function'&&!hgLoggedIn()){
    pend=B.step;B.step=2;
    var r=_rf.apply(this,arguments);
    window.scrollTo(0,0);hgLogin();return r;
  }
  return _rf.apply(this,arguments);
};
document.addEventListener('hg:skip',function(){pend=0});
document.addEventListener('hg:login',function(){
  if(!pend||typeof B==='undefined'||!B)return;
  B.name=store('hg_name')||B.name;B.phone=store('hg_phone')||B.phone;
  B.step=pend;pend=0;
  window.renderFlow();window.scrollTo(0,0);
});
})();
