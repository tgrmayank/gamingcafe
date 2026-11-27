(function(){
var P={upi:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',nb:'<path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',cafe:'<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',users:'<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.6-3.4 3.2-5 6.2-5s5.6 1.6 6.2 5"/><path d="M15.5 5.5a3.2 3.2 0 0 1 0 6M18 14.8c1.7.6 2.9 2 3.2 4.7"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',phone:'<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/>',chev:'<path d="m9 6 6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chk:'<path d="m5 12 5 5 10-10"/>',at:'<circle cx="12" cy="12" r="3.6"/><path d="M15.6 8.5v5a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.4 6.7"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',cd:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>'};
function pi(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}
var $=function(i){return document.getElementById(i)};
function rs(n){return '\u20B9'+n.toLocaleString('en-IN',{minimumFractionDigits:(Math.round(n*100)%100?2:0),maximumFractionDigits:2})}
var CP=[
{c:'WEEK30',t:'30% off, Mon to Thu, 11 AM to 4 PM',f:function(c){if(c.dow<1||c.dow>4)return 'Only Monday to Thursday';if(c.s<11||c.e>16)return 'Session must be within 11 AM to 4 PM';return Math.round(c.t*.3)}},
{c:'SQUAD20',t:'20% off for 4 or more players',f:function(c){if(B.pl<4)return 'Needs 4 or more players';return Math.round(c.t*.2)}},
{c:'STUDENT15',t:'15% off, Mon to Fri, with student ID',f:function(c){if(c.dow<1||c.dow>5)return 'Only Monday to Friday';return Math.round(c.t*.15)}},
{c:'NIGHT25',t:'25% off, Fri and Sat, 10 PM onwards',f:function(c){if(c.dow!==5&&c.dow!==6)return 'Only Friday and Saturday';if(c.s<22)return 'Session must start at 10 PM or later';return Math.round(c.t*.25)}},
{c:'BDAY',t:'1 free hour for the birthday player, 10% off the rest',f:function(c){if(B.pl<3)return 'Needs 3 or more players';return Math.round(c.r+(c.t-c.r)*.1)}},
{c:'FRIEND100',t:'\u20B9100 off for you and a first time friend',f:function(c){if(c.t<400)return 'Needs a bill of \u20B9400 or more';return 100}}];
function chk(code){var x=GAMES[B.gi],r=rate(x),t=r*B.hrs;var c={r:r,t:t,s:B.time,e:B.time+B.hrs,dow:new Date(B.date+'T00:00:00').getDay()};
 for(var i=0;i<CP.length;i++)if(CP[i].c===code){var v=CP[i].f(c);return typeof v==='number'?{ok:1,d:Math.min(t,v)}:{ok:0,why:v}}return {ok:0,why:'Invalid code'}}
function disc(){if(!B.coupon)return 0;var v=chk(B.coupon);if(!v.ok){B.coupon=null;return 0}return v.d}
window.pyEx=function(){return B.method==='cafe'?0:(B.extra||0)};
window.payTotal=function(){var x=GAMES[B.gi];return Math.round((rate(x)*B.hrs-disc()+pyEx())*100)/100};
P.bill='<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.5 8h5M9.5 12h5"/>';
P.back='<path d="M19 12H5M11 6l-6 6 6 6"/>';
P.copy='<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>';
P.refresh='<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>';
P.hash='<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>';
P.ticket='<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12"/>';
function sum(){var x=GAMES[B.gi],r=rate(x),t=r*B.hrs,d=disc();
 var R=function(ic,l,v,k){return '<div class="py-r '+(k||'')+'"><span>'+(ic?pi(ic):'')+l+'</span><b>'+v+'</b></div>'};
 return '<div class="py-bt">'+pi('bill')+'Bill details</div>'+R('clock','Rate',rs(r)+' \u00D7 '+B.hrs+(B.hrs===1?' hour':' hours'))+R('bill','Subtotal',rs(t))+(d?R('tag','Coupon '+B.coupon,'\u2212 '+rs(d),'dsc'):'')+(pyEx()?R('','Payment adjustment','+ '+rs(pyEx())):'')+R('','Total to pay',rs(payTotal()),'tot')}
function cpRow(){
 if(B.coupon){var v=chk(B.coupon);return '<div class="py-card py-app py-sl"><div class="py-cb"><span class="py-ci">'+pi('ok')+'</span><span class="py-ct"><b>'+B.coupon+'</b><small>Applied. You save '+rs(v.d)+'</small></span><button class="py-x" onclick="payRemove()" aria-label="Remove coupon">'+pi('x')+'</button></div></div>'}
 return '<div class="py-card py-sl"><button class="py-cb" onclick="payOpenCp()"><span class="py-ci">'+pi('tag')+'</span><span class="py-ct"><b>Apply coupon</b></span>'+pi('chev')+'</button></div>'}
var MS=[['upi','UPI','Scan QR & pay'],['cafe','Cash on counter','Pay at the cafe']];
function methods(){return '<div class="py-hd"><span>Pay with</span></div><div class="py-gr">'+MS.map(function(m){var on=B.method===m[0];return '<button class="py-t'+(on?' on':'')+'" onclick="paySel(\''+m[0]+'\')" aria-pressed="'+on+'">'+pi(m[0])+'<span class="py-tl"><b>'+m[1]+'</b><small>'+m[2]+'</small></span><i>'+pi('chk')+'</i></button>'}).join('')+'</div><div class="py-fl"><div class="py-nt">'+pi('info')+'<span>'+(B.method==='cafe'?'Slot is reserved. Pay at the counter. Payment stays pending until then.':'A QR for '+rs(payTotal())+' opens next. It is valid for 2 minutes. A UPI payment is <b>not refunded</b> if you cancel. <a href="#" onclick="hgLegal(\'refund\');return false" style="color:var(--p);font-weight:600">Refund Policy</a>')+'</span></div></div>'}
window.payHtml=function(){B.method=B.method==='cafe'?'cafe':'upi';
 return '<div class="py-card" id="pySum">'+sum()+'</div><div id="pyCp">'+cpRow()+'</div><div class="py-card" id="pyMs">'+methods()+'</div>'};
function bar(){var t=$('ftot'),n=$('fnext');if(t)t.innerHTML=rs(payTotal());if(n&&B.step===4)n.innerHTML=(B.method==='cafe'?'Confirm booking':'Pay '+rs(payTotal()))+bki('arrow')}
function refresh(){$('pySum').innerHTML=sum();$('pyCp').innerHTML=cpRow();$('pyMs').innerHTML=methods();bar()}
window.payMethods=function(){$('pyMs').innerHTML=methods()};
window.paySel=function(k){B.method=k;refresh();$('ferr').textContent=''};
function sheet(){var o=$('pyOv');if(!o){document.body.insertAdjacentHTML('beforeend','<div class="py-ov" id="pyOv" onclick="payCloseCp()"></div><div class="py-sh" id="pySh" role="dialog" aria-label="Apply coupon"></div>')}}
function shHtml(){return '<div class="py-gb"></div><h3>Apply coupon<button onclick="payCloseCp()" aria-label="Close">'+pi('x')+'</button></h3><div class="py-cp"><div class="py-fi">'+pi('tag')+'<input id="pyCode" placeholder="Enter coupon code" autocomplete="off" autocapitalize="characters" onkeydown="if(event.key===\'Enter\')payApply()"></div><button class="py-ap" onclick="payApply()">Apply</button></div><div class="py-er" id="pyCe"></div>'
 +CP.map(function(o){var v=chk(o.c);return '<div class="py-of'+(v.ok?'':' no')+'"><span class="py-cd">'+o.c+'</span><div class="py-ot"><b>'+o.t+'</b>'+(v.ok?'<span>You save '+rs(v.d)+'</span>':'<span>'+v.why+'</span>')+'</div>'+(v.ok?'<button onclick="payApply(\''+o.c+'\')">Apply</button>':'<button>Not eligible</button>')+'</div>'}).join('')}
window.payOpenCp=function(){sheet();$('pySh').innerHTML=shHtml();$('pyOv').classList.add('on');requestAnimationFrame(function(){$('pySh').classList.add('on')})};
window.payCloseCp=function(){var s=$('pySh'),o=$('pyOv');if(s)s.classList.remove('on');if(o)o.classList.remove('on')};
window.payApply=function(code){var c=(code||($('pyCode')||{}).value||'').trim().toUpperCase();
 if(!c){$('pyCe').textContent='Enter a coupon code';return}
 var v=chk(c);if(!v.ok){$('pyCe').textContent=v.why==='Invalid code'?'This coupon code is not valid':'Not applicable: '+v.why;return}
 B.coupon=c;payCloseCp();refresh();toast('Coupon '+c+' applied')};
window.payRemove=function(){B.coupon=null;refresh()};
window.bkToPay=function(){if(!B.extra)B.extra=(1+Math.floor(Math.random()*99))/100;B.step=4;B.method=B.method||'upi';renderFlow();window.scrollTo(0,0)};
/* ===== Gateway: UPI QR, timer, transaction ID ===== */
var UPI_ID='heritagegaming@upi',UPI_NAME='Heritage Gaming Cafe',QR_SECS=120,gw={iv:0,ref:'',exp:0,ex:null,sum:0};
function qrSvg(txt){
 var d=unescape(encodeURIComponent(txt)).split('').map(function(c){return c.charCodeAt(0)}),
 cap=[17,32,53,78,106],dcw=[19,34,55,80,108],ecw=[7,10,15,20,26],v=0,i,j;
 while(v<4&&d.length>cap[v])v++;d=d.slice(0,cap[v]);
 var s=21+4*v,bits=[];
 function put(val,n){for(var a=n-1;a>=0;a--)bits.push((val>>a)&1)}
 put(4,4);put(d.length,8);d.forEach(function(b){put(b,8)});
 put(0,Math.min(4,dcw[v]*8-bits.length));while(bits.length%8)bits.push(0);
 var cw=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=b*2+bits[i+j];cw.push(b)}
 for(var p=0xEC;cw.length<dcw[v];p^=0xFD)cw.push(p);
 var E=[],L=[],x=1;for(i=0;i<255;i++){E[i]=x;L[x]=i;x<<=1;if(x>255)x^=285}
 function mul(a,b){return a&&b?E[(L[a]+L[b])%255]:0}
 var n=ecw[v],g=[1];for(i=0;i<n;i++){var h=g.concat([0]);for(j=0;j<g.length;j++)h[j+1]^=mul(g[j],E[i]);g=h}
 var r=[];for(i=0;i<n;i++)r.push(0);
 cw.forEach(function(b){var f=b^r.shift();r.push(0);for(var k=0;k<n;k++)r[k]^=mul(g[k+1],f)});
 cw=cw.concat(r);
 var m=[],f=[];for(i=0;i<s;i++){m.push([]);f.push([])}
 function set(a,c,val){if(a>=0&&c>=0&&a<s&&c<s){m[c][a]=val;f[c][a]=1}}
 for(i=0;i<s;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
 if(v>0)for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(s-7+dx,s-7+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1);
 [[3,3],[s-4,3],[3,s-4]].forEach(function(c){for(var y=-4;y<=4;y++)for(var a=-4;a<=4;a++){var q=Math.max(Math.abs(a),Math.abs(y));set(c[0]+a,c[1]+y,q!=2&&q!=4)}});
 var rm=8;for(i=0;i<10;i++)rm=(rm<<1)^((rm>>>9)*0x537);
 var fb=(8<<10|rm)^0x5412;function bt(k){return(fb>>>k&1)==1}
 for(i=0;i<=5;i++)set(8,i,bt(i));set(8,7,bt(6));set(8,8,bt(7));set(7,8,bt(8));
 for(i=9;i<15;i++)set(14-i,8,bt(i));
 for(i=0;i<8;i++)set(s-1-i,8,bt(i));
 for(i=8;i<15;i++)set(8,s-15+i,bt(i));
 set(8,s-8,true);
 var k=0;for(var rt=s-1;rt>=1;rt-=2){if(rt==6)rt=5;for(var vt=0;vt<s;vt++)for(j=0;j<2;j++){var xx=rt-j,yy=((rt+1)&2)==0?s-1-vt:vt;
  if(!f[yy][xx]){var bit=k<cw.length*8&&((cw[k>>3]>>(7-(k&7)))&1)==1;k++;m[yy][xx]=bit!=((xx+yy)%2==0)}}}
 var o='',q=3;for(var y2=0;y2<s;y2++)for(var x2=0;x2<s;x2++)if(m[y2][x2])o+='M'+(x2+q)+' '+(y2+q)+'h1v1h-1z';
 return '<svg viewBox="0 0 '+(s+2*q)+' '+(s+2*q)+'" shape-rendering="crispEdges" role="img" aria-label="UPI QR code"><path d="'+o+'" fill="#000"/></svg>'}
window.qrSvg=qrSvg;
function gwEl(){var e=$('gw');if(!e){document.body.insertAdjacentHTML('beforeend','<div class="gw" id="gw"></div>');e=$('gw')}return e}
var GWL=['payment-logo-1.jpg','payment-logo-2.jpg','payment-logo-3.jpg','payment-logo-4.jpg'];
var GWAPPS=[['Paytm','paytmmp://pay?','net.one97.paytm',0],['Google Pay','tez://upi/pay?','com.google.android.apps.nbu.paisa.user',1],['PhonePe','phonepe://pay?','com.phonepe.app',2],['FamPay','upi://pay?','com.fampay.in',3]];
P.img='<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 9"/>';P.up='<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"/>';P.dl='<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>';
function gwQs(){return 'pa='+UPI_ID+'&pn='+encodeURIComponent(UPI_NAME)+'&am='+payTotal().toFixed(2)+'&cu=INR&tn='+gw.ref}
function gwR(a,b,k){return '<div class="gw-rw'+(k?' '+k:'')+'"><span>'+a+'</span><b>'+b+'</b></div>'}
function gwRows(){var x=GAMES[B.gi],t=rate(x)*B.hrs,d=disc();
  return gwR('Game',esc(x.n))+gwR('Date',dlabel(B.date))+gwR('Time',trange(B.time,B.hrs))+gwR('Players',B.pl)+gwR('Subtotal',rs(t))+(d?gwR('Coupon '+B.coupon,'\u2212 '+rs(d),'dsc'):'')+(pyEx()?gwR('Payment adjustment','+ '+rs(pyEx())):'')+gwR('Total',rs(payTotal()),'tot')}
function gwHead(back,sess){var lg=document.querySelector('.brand .logo');
  return '<div class="gw-hd"><div class="gw-r1"><button class="gw-b" onclick="'+back+'" aria-label="Back">'+pi('back')+'</button><span class="gw-lg">'+(lg?'<img alt="" src="'+lg.src+'">':'HG')+'</span><span class="gw-mn"><b>Heritage Gaming Cafe</b><small>Order #'+gw.ref+'</small></span><span class="gw-sec">'+pi('lock')+'Secure</span></div>'
  +'<div class="gw-am"><div><small>Amount payable</small><b>'+rs(payTotal())+'</b></div><button class="gw-os" onclick="gwSum()" aria-expanded="'+(gw.sum?'true':'false')+'">Order summary'+pi('chev')+'</button></div>'
  +'<div class="gw-sm'+(gw.sum?' on':'')+'" id="gwSm">'+gwRows()+'</div>'
  +(sess?'<div class="gw-ss" id="gwSs">'+pi('clock')+'<span>Complete the payment within <b id="gwSess"></b></span><div class="gw-pg"><i id="gwPg"></i></div></div>':'')+'</div>'}
window.gwSum=function(){gw.sum=!gw.sum;var s=$('gwSm'),b=document.querySelector('.gw-os');if(s)s.classList.toggle('on',gw.sum);if(b)b.setAttribute('aria-expanded',gw.sum?'true':'false')};
window.gwPay=function(fresh){
  if(fresh||!gw.ref){gw.ref='HG'+Math.random().toString(36).slice(2,8).toUpperCase();gw.exp=Date.now()+QR_SECS*1000;gw.sum=0;gw.shot='';gw.shotN=''}
  var logos=GWAPPS.map(function(a){return '<span class="gw-ai"><img alt="" draggable="false" src="'+GWL[a[3]]+'"></span>'}).join('');
  gwEl().innerHTML=gwHead('gwClose()',1)
  +'<div class="gw-m"><div class="gw-lb">Payment options</div>'
  +'<div class="gw-pm"><div class="gw-ph"><span class="gw-pi">'+pi('upi')+'</span><span class="gw-pt"><b>UPI</b><small>Scan the QR code and pay from your UPI app</small></span><span class="gw-rd"></span></div>'
  +'<div class="gw-pb"><div class="gw-sh">Scan this QR code with any UPI app</div>'
  +'<div class="gw-qr" id="gwQr">'+qrSvg('upi://pay?'+gwQs())+'</div>'
  +'<button class="gw-sv" onclick="gwSave()">'+pi('dl')+'Save QR code</button>'
  +'<div class="gw-id"><span><small>UPI ID</small><b>'+UPI_ID+'</b></span><button class="gw-cp" onclick="gwCopy()">'+pi('copy')+'<em>Copy</em></button></div></div></div>'
  +'<div class="gw-pm gw-off"><div class="gw-ph"><span class="gw-pi">'+pi('card')+'</span><span class="gw-pt"><b>Cards, netbanking and wallets</b><small>Not available for this merchant</small></span></div></div>'
  +'<div class="gw-sc">'+pi('lock')+'<span>You pay the cafe directly from your own UPI app. No card or bank details are entered here.</span></div></div>'
  +'<div class="gw-f"><div class="gw-ac" aria-hidden="true"><span>Works with</span><div class="gw-al">'+logos+'</div></div><button class="gw-btn" onclick="gwTxn()">I have completed the payment</button><div class="gw-nt">The order fails if the payment is not completed in time</div>'+legalNote('paying')+'</div>';
  gwTick();clearInterval(gw.iv);gw.iv=setInterval(gwTick,1000);gwEl().classList.add('on')};
function gwTick(){var e=$('gwSess');if(!e){clearInterval(gw.iv);return}
  var s=Math.max(0,Math.ceil((gw.exp-Date.now())/1000));
  e.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);
  $('gwPg').style.width=(s/QR_SECS*100)+'%';
  $('gwSs').classList.toggle('lo',s<=30);
  if(s===0)gwFail()}
window.gwFail=function(){clearInterval(gw.iv);B.pay=null;
  gwEl().innerHTML='<div class="gw-rs"><span class="gw-ck bad">'+pi('x')+'</span><b>Payment failed</b><small style="margin-top:8px">The payment time ran out, so your order was not placed.</small><div class="gw-rcp">'+gwR('Amount',rs(payTotal()))+gwR('Order ID','#'+gw.ref)+gwR('Reason','Payment time expired')+gwR('Status','Order failed')+'</div><button class="gw-btn" style="margin-top:20px" onclick="gwRetry()">Try again</button><button class="gw-gh" onclick="gwClose()">Back to booking</button></div>'};
window.gwRetry=function(){if(B.method!=='cafe')B.extra=(1+Math.floor(Math.random()*99))/100;gwPay(1)};
window.gwSave=function(){var sv=qrSvg('upi://pay?'+gwQs()).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" '),im=new Image();
  im.onload=function(){var c=document.createElement('canvas');c.width=c.height=720;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,720,720);x.imageSmoothingEnabled=false;x.drawImage(im,40,40,640,640);
   c.toBlob(function(b){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='Heritage-UPI-QR-'+gw.ref+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);toast('QR code saved')},'image/png')};
  im.onerror=function(){toast('Could not save the QR code')};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)};
window.gwCopy=function(){try{navigator.clipboard.writeText(UPI_ID)}catch(e){}var b=document.querySelector('.gw-cp em');if(b){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1600)}};
window.gwFmt=function(el){el.value=el.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase();el.parentNode.classList.remove('bad');$('gwE').textContent=''};
window.gwTxn=function(){clearInterval(gw.iv);
  gwEl().innerHTML=gwHead('gwPay()')
  +'<div class="gw-m"><div class="gw-lb">Confirm your payment</div><div class="gw-cd"><div class="gw-ch">'+pi('info')+'<span>Add <b>any one</b> of the two to confirm. Both are not needed.</span></div>'
  +'<label class="gw-fl" for="gwT">Option 1: UPI reference number</label><div class="py-fi">'+pi('hash')+'<input id="gwT" placeholder="12-digit reference number" autocomplete="off" autocapitalize="characters" maxlength="22" oninput="gwFmt(this)" onkeydown="if(event.key===\'Enter\')gwSubmit()"></div>'
  +'<div class="gw-or"><span>or</span></div>'
  +'<label class="gw-fl">Option 2: Payment screenshot</label>'
  +'<input type="file" id="gwF" accept="image/*" hidden onchange="gwPick(this)">'
  +'<div id="gwUp">'+gwUpHtml()+'</div>'
  +'<div class="py-er" id="gwE"></div>'
  +'<ol class="gw-hs"><li>Open your UPI app and go to payment history</li><li>Open the payment of '+rs(payTotal())+' to Heritage Gaming Cafe</li><li>Copy the UPI reference number, or take a screenshot of the success screen</li></ol></div>'
  +'<div class="gw-sc">'+pi('info')+'<span>The cafe checks your payment against their UPI statement. Your slot stays reserved meanwhile.</span></div></div>'
  +'<div class="gw-f"><button class="gw-btn" onclick="gwSubmit()">'+pi('lock')+'Confirm payment</button></div>';
  setTimeout(function(){var i=$('gwT');if(i&&!gw.shot)i.focus()},60)};
function gwUpHtml(){
  if(gw.shot)return '<div class="gw-sh2"><img alt="Payment screenshot" src="'+gw.shot+'"><div class="gw-si"><b>'+pi('chk')+'Screenshot added</b><small>'+(gw.shotN||'')+'</small><div><button onclick="$(\'gwF\').click()">Change</button><button onclick="gwUnpick()">Remove</button></div></div></div>';
  return '<button class="gw-up" onclick="$(\'gwF\').click()">'+pi('up')+'<span><b>Upload screenshot</b><small>JPG or PNG from your gallery</small></span></button>'}
window.gwUnpick=function(){gw.shot='';gw.shotN='';$('gwUp').innerHTML=gwUpHtml()};
window.gwPick=function(el){var f=el.files&&el.files[0];el.value='';if(!f)return;
  if(!/^image\//.test(f.type)){$('gwE').textContent='Please choose an image file';return}
  var r=new FileReader();r.onerror=function(){$('gwE').textContent='Could not read this image'};
  r.onload=function(){var im=new Image();im.onerror=function(){$('gwE').textContent='Could not read this image'};
   im.onload=function(){var m=1100,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
    gw.shot=c.toDataURL('image/jpeg',.82);gw.shotN=f.name.length>34?f.name.slice(0,30)+'...':f.name;
    $('gwE').textContent='';$('gwUp').innerHTML=gwUpHtml()};
   im.src=r.result};
  r.readAsDataURL(f)};
window.gwSubmit=function(){var t=($('gwT').value||'').trim();
  if(!t&&!gw.shot){$('gwE').textContent='Add the UPI reference number or upload a payment screenshot';return}
  if(t&&!/^[A-Z0-9]{12,22}$/.test(t)){$('gwT').parentNode.classList.add('bad');$('gwE').textContent='Enter a valid reference number (12 to 22 characters)';return}
  var x=GAMES[B.gi],s=rate(x)*B.hrs,d=disc(),tot=payTotal();
  B.pay={total:tot,subtotal:s,discount:d,coupon:d?B.coupon:null,method:'UPI',status:'Pending',txn:t,shot:gw.shot||''};
  gwEl().innerHTML='<div class="gw-rs"><div class="gw-sp"></div><b>Submitting your payment</b><small>Please do not close or go back</small></div>';
  setTimeout(function(){
   var go1=function(){if(go1.d)return;go1.d=1;gwClose();confirmBooking()};window.gwNext=go1;
   gwEl().innerHTML='<div class="gw-rs gw-pd"><span class="gw-ck wait">'+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>'+'</span><b>Payment pending verification</b><p class="gw-pp">Thank you. We have received your payment details. The Heritage team will verify your payment against the UPI statement. Your slot stays reserved while we check.</p><div class="gw-rcp">'+gwR('Amount',rs(tot))+gwR('Paid to','Heritage Gaming Cafe')+(t?gwR('UPI reference',t):'')+(gw.shot?gwR('Screenshot','Uploaded'):'')+gwR('Order ID','#'+gw.ref)+'<div class="gw-r2"><span>Status</span><em class="gw-chip">Pending verification</em></div></div><ol class="gw-tl"><li class="dn"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><div><b>Payment details received</b><small>Your reference has been recorded</small></div></li><li class="cu"><i></i><div><b>Cafe verifies your payment</b><small>Checked against the cafe UPI statement</small></div></li><li><i></i><div><b>Payment confirmed</b><small>Status changes to Paid in Bookings</small></div></li></ol><button class="gw-btn" type="button" style="margin-top:18px" onclick="gwNext()">View my booking pass</button><small>Opening your booking pass automatically</small></div>';
   setTimeout(go1,9000)},1600)};
window.gwClose=function(){clearInterval(gw.iv);var e=$('gw');if(e)e.classList.remove('on')};
window.payNow=function(){
 if(B.method==='upi'){gwPay(1);return}
 var x=GAMES[B.gi],t=rate(x)*B.hrs,d=disc();
 B.pay={total:t-d,subtotal:t,discount:d,coupon:d?B.coupon:null,method:'Cash on counter',status:'Pending'};confirmBooking()};

})();
