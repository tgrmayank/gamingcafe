/* Bookings: modern list + booking details page + "raise a ticket for this booking" page */
(function(){
var P={
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a5.5 5.5 0 0 1 5.5-5.5h2a5.5 5.5 0 0 1 5.5 5.5v1"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14a5.5 5.5 0 0 1 3 5v1"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.2h3"/>',
 rupee:'<path d="M7 5h10M7 9.5h10M7 5c5.5 0 5.5 9 0 9h-.5l7 6"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 cc:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.5 2.5 4.5-5"/>',
 xc:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 ticket:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V10a2 2 0 0 0 0 4v1.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5V14a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2.5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 copy:'<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
 repeat:'<path d="M4 11V9a3 3 0 0 1 3-3h11l-3-3M20 13v2a3 3 0 0 1-3 3H6l3 3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bolt:'<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12z"/>',
 pin:'<path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 note:'<path d="M5 4h14v12H9.5L5 20z"/><path d="M9 9h6M9 12.5h4"/>',
 card:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/>',
 tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
 hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 resched:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M12 13.5v3l2 1"/>',
 wrong:'<path d="M12 3.5l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
 refund:'<path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 4v4.5h4.5"/><path d="M12 8v8M9.8 10.2h3.4a1.5 1.5 0 0 1 0 3h-2.4a1.5 1.5 0 0 0 0 3h3.4"/>',
 wrench:'<path d="M14.5 6.5a4 4 0 0 0 5 5L20 12 12 20a2.1 2.1 0 0 1-3-3l8-8z" transform="translate(-1 -1)"/><path d="M5 19l2-2"/>',
 staff:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M9.5 8h5"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
 share:'<circle cx="18" cy="5.5" r="2.7"/><circle cx="6" cy="12" r="2.7"/><circle cx="18" cy="18.5" r="2.7"/><path d="M8.4 10.7l7.2-3.9M8.4 13.3l7.2 3.9"/>',
 pad:'<path d="M6 11h4M8 9v4"/><circle cx="15.5" cy="10.5" r=".7"/><circle cx="17.5" cy="12.5" r=".7"/><path d="M17.3 5H6.7a4 4 0 0 0-3.9 3.2l-1.3 6.4A3 3 0 0 0 4.4 18c.9 0 1.7-.4 2.2-1.1L8 15h8l1.4 1.9c.5.7 1.3 1.1 2.2 1.1a3 3 0 0 0 2.9-3.4l-1.3-6.4A4 4 0 0 0 17.3 5z"/>',
 hourglass:'<path d="M6.5 3h11M6.5 21h11M7.5 3c0 4 2.5 5 4.5 9-2 4-4.5 5-4.5 9M16.5 3c0 4-2.5 5-4.5 9 2 4 4.5 5 4.5 9"/>',
 wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2.5 2.5 0 0 0 2.5 2.5h12A1.5 1.5 0 0 0 20 18V9.5A1.5 1.5 0 0 0 18.5 8h-12A2.5 2.5 0 0 1 4 7.5z"/><circle cx="16" cy="13.5" r="1"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 shieldx:'<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
 more:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>'
};
function I(n){return '<svg class="bx-i" viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||'')+'</svg>'}
function E(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var tab='up',pg=document.getElementById('bxPage'),curId=null,view='',issue=null;
function startOf(b){var d=dparse(b.date);d.setHours(b.h,0,0,0);return d}
function kind(b){if(b.st==='cancelled')return 'cx';return isPast(b)?'dn':'up'}
function pend(b){return kind(b)==='up'&&b.method==='UPI'&&b.paymentStatus==='Pending'}
function pill(b){var k=kind(b);if(pend(b))return '<span class="bx-pill pd">'+I('clock')+'Pending</span>';return '<span class="bx-pill '+k+'">'+I(k==='up'?'cc':(k==='cx'?'xc':'flag'))+(k==='up'?'Confirmed':(k==='cx'?'Cancelled':'Completed'))+'</span>'}
function cdText(b){
  var now=new Date(),st=startOf(b),en=new Date(st.getTime()+b.hrs*3600000);
  if(now>=st&&now<en)return 'Your session is on now';
  var m=Math.round((st-now)/60000);if(m<=0)return '';
  if(m<60)return 'Starts in '+m+' min';
  if(m<1440){var h=Math.floor(m/60),r=m%60;return 'Starts in '+h+'h'+(r?' '+r+'m':'')}
  var d=Math.round(m/1440);return d===1?'Tomorrow at '+hf(b.h):'In '+d+' days';
}
function groups(){
  loadBK();
  var up=BK.filter(function(b){return kind(b)==='up'}).sort(function(a,b){return startOf(a)-startOf(b)});
  var dn=BK.filter(function(b){return kind(b)==='dn'}).sort(function(a,b){return startOf(b)-startOf(a)});
  var cx=BK.filter(function(b){return kind(b)==='cx'}).sort(function(a,b){return startOf(b)-startOf(a)});
  return {up:up,dn:dn,cx:cx};
}
function dayLabel(k){
  var t=dk(new Date()),n=new Date();n.setDate(n.getDate()+1);
  if(k===t)return 'Today';if(k===dk(n))return 'Tomorrow';
  var y=new Date();y.setDate(y.getDate()-1);if(k===dk(y))return 'Yesterday';
  return dlabel(k);
}
function card(b){
  var x=gbyname(b.gn),k=kind(b),cd=k==='up'?cdText(b):'';
  var extra=k==='cx'&&b.cancelReason?'<div class="bx-rs">'+I('info')+'<span>'+E(b.cancelReason)+'</span></div>':(cd?'<div class="bx-cds">'+I('bolt')+E(cd)+'</div>':'');
  return '<article class="bx-c bx-s '+k+(pend(b)?' pd':'')+'" tabindex="0" role="button" aria-label="'+E(b.gn)+' booking details" onclick="bxOpen(\''+E(b.id)+'\')" onkeydown="if(event.key===\'Enter\')bxOpen(\''+E(b.id)+'\')">'
   +'<div class="bx-top"><div class="bx-tile">'+tile(x)+'</div><div class="bx-mid"><h3>'+E(b.gn)+'</h3><div class="bx-when"><span>'+I('clock')+E(trange(b.h,b.hrs))+'</span><span>'+I('users')+b.pl+(b.pl===1?' player':' players')+'</span></div>'+extra+'</div><div class="bx-rt">'+pill(b)+'<b class="bx-amt">₹'+E(b.total)+'</b></div><span class="bx-chv">'+I('chev')+'</span></div></article>';
}
function hero(b){
  var x=gbyname(b.gn),on=cdText(b);
  return '<div class="bx-hero" tabindex="0" role="button" onclick="bxOpen(\''+E(b.id)+'\')"><div class="bx-hl"><span class="bx-hk">'+I('bolt')+'Next session</span><h2>'+E(b.gn)+'</h2><p>'+E(dayLabel(b.date))+' · '+E(trange(b.h,b.hrs))+'</p></div><div class="bx-hr"><div class="bx-tile">'+tile(x)+'</div></div><div class="bx-hf"><span>'+I('hourglass')+E(on)+'</span><span class="bx-hgo">View details'+I('chev')+'</span></div></div>';
}
var EMP={up:['cal','No upcoming bookings','Your next reserved slot will show up here.'],dn:['flag','No completed sessions yet','Finished sessions will appear here.'],cx:['xc','No cancelled bookings','You have not cancelled anything.']};
window.renderBookList=function(){
  var el=document.getElementById('p-book'),h='';
  if(!hgLoggedIn()){
    el.innerHTML='<div class="pl bx-lr"><span class="pl-i">'+I('ticket')+'</span><b>Log in to see your bookings</b><small>Your bookings, tickets and payment status are saved to your account. Continue with Google to view them.</small>'
     +'<button class="pl-m" type="button" onclick="hgLogin()"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.2h3"/></svg>Continue with Google</button></div>';
    return}
  var G=groups();
  var T=[['up','Upcoming','cal'],['dn','Past','flag'],['cx','Cancelled','xc']];
  h+='<div class="bx-seg" role="tablist">'+T.map(function(t){return '<button type="button" role="tab" aria-selected="'+(tab===t[0])+'" class="'+(tab===t[0]?'on':'')+'" onclick="bxTab(\''+t[0]+'\')">'+I(t[2])+t[1]+'<i>'+G[t[0]].length+'</i></button>'}).join('')+'</div>';
  var L=G[tab];
  if(!L.length)h+='<div class="bx-emp"><span>'+I(EMP[tab][0])+'</span><b>'+EMP[tab][1]+'</b>'+EMP[tab][2]+'</div>';
  else{
    var rest=L,last='';
        rest.forEach(function(b){if(b.date!==last){if(last)h+='</section>';last=b.date;h+='<div class="bx-dh">'+E(dayLabel(b.date))+'</div><section class="bx-grp">'}h+=card(b)});h+='</section>';
  }
  el.innerHTML=h;
};
window.bxTab=function(t){tab=t;armed=null;renderBookList()};
/* ---------- page shell ---------- */
function openPg(html){pg.innerHTML='<div class="bxp-w">'+html+'</div>';pg.classList.add('on');pg.scrollTop=0;document.body.style.overflow='hidden'}
window.bxClose=function(){pg.classList.remove('on');pg.innerHTML='';document.body.style.overflow='';view='';curId=null;armed=null;renderBookList()};
function bar(t,sub,back){return '<div class="bxp-tb"><button type="button" aria-label="Back" onclick="'+(back||'bxClose()')+'">'+I('back')+'</button><div><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div></div>'}
function row(ic,l,v,cls){return v===''||v==null?'':'<div class="bxr '+(cls||'')+'"><span class="ic">'+I(ic)+'</span><div class="bxv"><small>'+l+'</small><b>'+E(v)+'</b></div></div>'}
function tkFor(id){try{return JSON.parse(store('hg_tickets')||'[]').filter(function(t){return t.bk===id})}catch(e){return[]}}
/* ---------- booking details page ---------- */
window.bxOpen=function(id){
  var b=findBooking(id);if(!b){toast('Booking not found');return}
  curId=id;view='detail';var x=gbyname(b.gn),k=kind(b),tk=tkFor(id),open=tk.filter(function(t){return t.lpst!=='closed'}).length;
  var rec=b.createdAt||b.ts,booked=rec?new Date(rec).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}):'';
  var pay=b.method||'Pay at cafe',ps=b.paymentStatus||'Pay at cafe';if(pend(b))ps='Pending verification';
  var h=bar('Booking details','#'+E(b.id));
  h+='<div class="bxh"><div class="bx-tile">'+tile(x)+'</div><div style="min-width:0"><h2>'+E(b.gn)+'</h2>'+pill(b)+'</div></div>';
  h+='<div class="bxid"><div><small>Token number</small><b>'+E(b.token||b.id)+'</b></div><button type="button" onclick="bxCopy(\''+E(b.token||b.id)+'\')">'+I('copy')+'Copy</button></div>';
  if(pend(b))h+='<div class="bxw st pd" style="margin-top:12px">'+I('clock')+'<span><b>Payment pending.</b> The cafe team will verify your UPI payment against their statement. Your slot is reserved until then.</span></div>';
  if(k==='up'&&cdText(b))h+='<div class="bx-cd" style="margin-top:12px">'+I('bolt')+E(cdText(b))+'</div>';
  h+='<div class="bxs"><h4>Schedule</h4>'+row('cal','Date',dlabel(b.date))+row('clock','Time',trange(b.h,b.hrs))+row('clock','Duration',b.hrs+(b.hrs===1?' hour':' hours'))+'</div>';
  h+='<div class="bxs"><h4>Session</h4>'+row('users','Players',b.pl+(b.pl===1?' player':' players'))+row('pin','Venue',b.venue||'Heritage Gaming Cafe')+row('note','Your note',b.note)+(b.st==='cancelled'?row('info','Cancellation reason',b.cancelReason||'Not given')+row('clock','Cancelled on',b.cancelledAt?new Date(b.cancelledAt).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):''):'')+'</div>';
  h+='<div class="bxs"><h4>Payment</h4>'+row('card','Method',pay)+row('cc','Status',ps)+(b.subtotal&&b.discount?row('receipt','Subtotal','₹'+b.subtotal)+row('tag','Discount'+(b.coupon?' ('+b.coupon+')':''),'−₹'+b.discount):'')+row('hash','Transaction ref',b.txn)+row('rupee','Total','₹'+b.total,'tot')+'</div>';
  h+='<div class="bxs"><h4>Your details</h4>'+row('user','Name',b.name)+row('phone','Mobile','+91 '+b.phone)+row('receipt','Booked on',booked)+'</div>';
  h+='<div class="bxs"><h4>Help for this booking</h4><div class="bxr"><span class="ic">'+I('ticket')+'</span><div class="bxv"><small>Tickets raised</small><b>'+(tk.length?tk.length+(tk.length===1?' ticket':' tickets')+(open?' • '+open+' open':' • all resolved'):'None yet')+'</b></div>'+(tk.length?'<button type="button" class="bxb" style="flex:none;height:36px;padding:0 12px;font-size:12px" onclick="bxTickets()">View</button>':'')+'</div></div>';
  h+='<div class="bxl">'+(k==='up'?'<button class="bxb d" type="button" onclick="bxCancel(\''+E(b.id)+'\')">'+I('trash')+'Cancel booking'+'</button>':'<button class="bxb" type="button" onclick="bxAgain(\''+E(b.id)+'\')">'+I('repeat')+'Book again</button>')+'<button class="bxb" type="button" onclick="openTicket(\''+E(b.id)+'\')">'+I('ticket')+'View ID card</button></div>';
  h+='<div class="bxbar"><div><button class="bxb" type="button" onclick="bxShare(\''+E(b.id)+'\')">'+I('share')+'Share</button><button class="bxb p" type="button" onclick="bxIssue(\''+E(b.id)+'\')">'+I('help')+'Help</button></div></div>';
  openPg(h);
};
window.bxShare=function(id){
  var b=findBooking(id);if(!b)return;
  var t='Heritage Gaming Cafe booking\n'+b.gn+'\n'+dlabel(b.date)+', '+trange(b.h,b.hrs)+'\n'+b.hrs+(b.hrs===1?' hour':' hours')+' \u2022 '+b.pl+(b.pl===1?' player':' players')+' \u2022 \u20B9'+b.total+'\nToken: '+(b.token||b.id);
  if(navigator.share){navigator.share({title:'My booking at Heritage',text:t}).catch(function(){});return}
  bxCopy(t);
};
window.bxCopy=function(t){
  function ok(){toast('Copied')}
  try{navigator.clipboard.writeText(t).then(ok,function(){fb()})}catch(e){fb()}
  function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}
};
var CR=[['plan','cal','Change of plans'],['time','resched','Booked the wrong date or time'],['game','pad','Booked the wrong game'],['friends','users','Friends are not available'],['slot','bolt','Found a better slot'],['pay','card','Payment problem'],['oth','help','Other reason']],cr=null;
window.bxCancel=function(id){
  var b=findBooking(id);if(!b)return;
  curId=id;view='cancel';cr=null;var x=gbyname(b.gn);
  var h=bar('Cancel booking','Tell us why','bxOpen(\''+E(id)+'\')');
  h+='<div class="bxmini"><div class="bx-tile">'+tile(x)+'</div><div style="flex:1;min-width:0"><b>'+E(b.gn)+'</b><small>'+E(dlabel(b.date))+' • '+E(trange(b.h,b.hrs))+'</small></div><b style="font-size:14px">₹'+E(b.total)+'</b></div>';
  h+='<div class="bxq">Why are you cancelling?<small>Pick one reason. This helps us improve.</small></div><div class="bxg" role="radiogroup">'+CR.map(function(o,i){return '<button type="button" role="radio" aria-checked="false" class="bxo" data-i="'+i+'" onclick="bxReason('+i+')"><span class="ic">'+I(o[1])+'</span><div><b>'+o[2]+'</b></div><span class="rd">'+I('check')+'</span></button>'}).join('')+'</div>';
  h+='<div id="bxOw" style="display:none"><div class="bxq">Tell us more<small>Required for “Other reason”.</small></div><textarea class="bxt" id="bxN" maxlength="300" placeholder="Write your reason"></textarea></div><div class="bxer" id="bxE"></div>';
  var upi=b.method==='UPI';
  h+='<div class="bxw'+(upi?' st':'')+'">'+I('info')+'<span>'+(upi?'<b>No refund.</b> You paid by UPI, so this payment will not be refunded if you cancel. ':'You have not paid online, so cancelling costs nothing. ')+'The slot is released for others and this cannot be undone. <a href="#" onclick="hgLegal(\'refund\');return false" style="color:var(--ac,var(--p));font-weight:600">Read the Refund Policy</a></span></div>';
  h+='<div class="bxbar"><div><button class="bxb" type="button" onclick="bxOpen(\''+E(id)+'\')">Keep booking</button><button class="bxb dz" type="button" onclick="bxCancelGo()">'+I('trash')+'Cancel booking</button></div></div>';
  openPg(h);
};
window.bxReason=function(i){
  cr=i;[].forEach.call(pg.querySelectorAll('.bxo'),function(e){var on=+e.dataset.i===i;e.classList.toggle('on',on);e.setAttribute('aria-checked',on)});
  document.getElementById('bxOw').style.display=CR[i][0]==='oth'?'block':'none';document.getElementById('bxE').textContent='';
};
window.bxCancelGo=function(){
  var e=document.getElementById('bxE'),id=curId;
  if(cr===null){e.textContent='Please select a reason to continue';return}
  var note=(document.getElementById('bxN')||{}).value||'';note=note.trim();
  if(CR[cr][0]==='oth'&&note.length<3){e.textContent='Please write your reason';return}
  loadBK();for(var i=0;i<BK.length;i++)if(BK[i].id===id){BK[i].st='cancelled';BK[i].cancelReason=CR[cr][0]==='oth'?note:CR[cr][2];BK[i].cancelCode=CR[cr][0];BK[i].cancelledAt=Date.now()}
  saveBK();renderProfile();toast('Booking cancelled');tab='cx';bxOpen(id);
};
window.bxAgain=function(id){
  var b=findBooking(id);if(!b)return;var i=GAMES.indexOf(gbyname(b.gn));bxClose();startBooking(i>=0?i:undefined);
};
window.bxTickets=function(){bxClose();if(typeof hgSupport==='function')hgSupport('my')};
/* ---------- raise a ticket for a booking ---------- */
var ISS={
 up:[['resched','resched','Change date or time','Move my slot to another time','Booking issue'],['wrong','wrong','Wrong game, players or details','Something in my booking is incorrect','Booking issue'],['xc','xc','Help cancelling','I need help cancelling or a refund','Booking issue'],['pay','card','Payment not confirmed','Money deducted but booking shows pending','Payment / Refund'],['tag','tag','Coupon or amount problem','Wrong amount or coupon not applied','Offer or coupon'],['oth','help','Something else','Any other question about this booking','Other']],
 dn:[['miss','wrong','Slot was not honoured','Console or table was not ready on time','Booking issue'],['eq','wrench','Equipment problem','Controller, screen, console or game issue','Booking issue'],['st','staff','Staff or service feedback','Tell us about your experience','Booking issue'],['ref','refund','Refund request','I want a refund for this session','Payment / Refund'],['pay','card','Payment issue','Charged wrongly or paid twice','Payment / Refund'],['oth','help','Something else','Any other question about this booking','Other']],
 cx:[['ref','refund','Refund for cancelled booking','Where is my money?','Payment / Refund'],['pay','card','Payment issue','Charged wrongly or paid twice','Payment / Refund'],['mis','repeat','Cancelled by mistake','Please restore my booking','Booking issue'],['oth','help','Something else','Any other question about this booking','Other']]
};
window.bxIssue=function(id){
  if(!hgLoggedIn()){bxClose();hgLogin();return}
  var b=findBooking(id);if(!b){toast('Booking not found');return}
  curId=id;view='issue';issue=null;var x=gbyname(b.gn),k=kind(b);
  var h=bar('Get help','Raise a ticket','bxBackFromIssue()');
  h+='<div class="bxmini"><div class="bx-tile">'+tile(x)+'</div><div style="flex:1;min-width:0"><b>'+E(b.gn)+'</b><small>'+E(dlabel(b.date))+' • '+E(trange(b.h,b.hrs))+'</small></div>'+pill(b)+'</div>';
  h+='<div class="bxq">What is the issue?<small>Choose the one that fits best.</small></div><div class="bxg" role="radiogroup">'+ISS[k].map(function(o,i){return '<button type="button" role="radio" aria-checked="false" class="bxo" data-i="'+i+'" onclick="bxPick('+i+')"><span class="ic">'+I(o[1])+'</span><div><b>'+o[2]+'</b><small>'+o[3]+'</small></div><span class="rd">'+I('check')+'</span></button>'}).join('')+'</div>';
  h+='<div class="bxq">Tell us more<small>Optional, but it helps us fix it faster.</small></div><textarea class="bxt" id="bxM" maxlength="600" placeholder="Describe what happened" oninput="document.getElementById(\'bxC\').textContent=this.value.length+\' / 600\'"></textarea><div class="bxcc"><span></span><span id="bxC">0 / 600</span></div><div class="bxer" id="bxE"></div>';
  h+='<div class="bxbar"><div><button class="bxb p" type="button" onclick="bxSubmit()">'+I('send')+'Submit ticket</button></div></div>';
  openPg(h);
};
window.bxBackFromIssue=function(){var id=curId;if(id)bxOpen(id);else bxClose()};
window.bxPick=function(i){
  issue=i;[].forEach.call(pg.querySelectorAll('.bxo'),function(e){var on=+e.dataset.i===i;e.classList.toggle('on',on);e.setAttribute('aria-checked',on)});
  document.getElementById('bxE').textContent='';
};
window.bxSubmit=function(){
  var b=findBooking(curId),e=document.getElementById('bxE');if(!b)return;
  if(issue===null){e.textContent='Please choose what the issue is';return}
  var o=ISS[kind(b)][issue],msg=document.getElementById('bxM').value.trim();
  if(o[0]==='oth'&&msg.length<10){e.textContent='Please describe your issue (at least 10 characters)';return}
  var a;try{a=JSON.parse(store('hg_tickets')||'[]')}catch(x){a=[]}
  var t={id:'TKT'+Date.now().toString(36).toUpperCase().slice(-6),cat:o[4],bk:b.id,subj:o[2]+' - '+b.gn,msg:msg||('Issue: '+o[2]+'. '+o[3]),name:b.name||store('hg_name')||'',phone:b.phone||store('hg_phone')||'',lpst:'open',created:Date.now()};
  var n=new Date().toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
  t.ev=[{t:n,h:'Ticket raised',d:'Your request was submitted.'}];
  a.unshift(t);store('hg_tickets',JSON.stringify(a));
  view='done';
  var EM='legal@tgrdigitalagency.online',body='Ticket ID: '+t.id+'\nCategory: '+t.cat+'\nBooking ID: '+b.id+'\nName: '+t.name+'\nMobile: +91 '+t.phone+'\n\n'+t.msg;
  var mail='mailto:'+EM+'?subject='+encodeURIComponent('['+t.id+'] '+t.subj)+'&body='+encodeURIComponent(body);
  var h=bar('Ticket raised','#'+E(b.id),'bxBackFromIssue()');
  h+='<div class="bxok"><span>'+I('check')+'</span><h2>We got your request</h2><p>Our team will look into it and get back to you on <b>+91 '+E(t.phone)+'</b>. You can track it in My tickets.</p><div class="bxtk">'+E(t.id)+'</div></div>';
  h+='<div class="bxl"><a class="bxb" style="text-decoration:none" href="'+mail+'">'+I('mail')+'Email this ticket</a></div><div class="bxl"><button class="bxb" type="button" onclick="bxOpen(\''+E(b.id)+'\')">'+I('chev')+'Back to booking</button></div>';
  h+='<div class="bxbar"><div><button class="bxb p" type="button" onclick="bxTickets()">'+I('ticket')+'View my tickets</button></div></div>';
  openPg(h);
};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pg.classList.contains('on')&&!document.getElementById('au').classList.contains('on')){e.preventDefault();view==='detail'||view==='done'?bxClose():(view==='cancel'?bxOpen(curId):bxBackFromIssue())}});
if(document.getElementById('p-book').offsetParent!==null)renderBookList();
})();
