(function(){
var IC={bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>',back:'<path d="M15 6l-6 6 6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',pad:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 12h4M9 10v4M15 13h.01M18 11h.01"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>'};
function ni(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'}
window.hgLoggedIn=function(){var n=(store('hg_name')||'').trim(),p=store('hg_phone')||'';return n.length>=2&&/^[6-9]\d{9}$/.test(p)};
window.loginCard=function(){return '<div class="bk-login"><span class="bl-i">'+ni('user')+'</span><div style="flex:1;min-width:0"><b>Log in to your account</b><small>Log in to keep your bookings and tickets with your name and number.</small></div><button onclick="hgLogin()">Log in</button></div>'};
function readSet(){try{return JSON.parse(store('hg_nread')||'[]')}catch(e){return[]}}
function saveRead(a){store('hg_nread',JSON.stringify(a))}
function ago(t){var m=Math.floor((Date.now()-t)/60000);if(m<1)return 'Just now';if(m<60)return m+' min ago';var h=Math.floor(m/60);if(h<24)return h+(h===1?' hour ago':' hours ago');var d=Math.floor(h/24);if(d<7)return d+(d===1?' day ago':' days ago');return new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
function items(){
  loadBK();var L=[],today=new Date().toDateString();
  BK.slice().sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0)}).forEach(function(b){
    var when=dlabel(b.date)+', '+trange(b.h,b.hrs),t=b.createdAt||b.ts||0;
    if(b.st==='cancelled'){L.push({id:'bk-x-'+b.id,ic:'x',k:'bad',t:'Booking cancelled',p:b.gn+' on '+when+' was cancelled.',ts:b.cancelledAt||t,go:'book'});return}
    L.push({id:'bk-'+b.id,ic:'ok',k:'ok',t:'Booking confirmed',p:b.gn+', '+when+'. Booking ID '+b.id+'.',ts:t,go:'book'});
    if(b.paymentStatus==='Pending'&&b.method==='UPI')L.push({id:'pay-'+b.id,ic:'wallet',k:'gold',t:'Payment awaiting verification',p:'The cafe will verify your UPI payment of \u20B9'+b.total+' soon. Your slot is reserved.',ts:t+1,go:'book'});
    if(!isPast(b)&&dparse(b.date).toDateString()===today)L.push({id:'rm-'+b.id,ic:'clock',k:'',t:'Your session is today',p:b.gn+' at '+hf(b.h)+'. Please arrive 5 minutes early.',ts:Date.now(),go:'book'});
  });
  var base=parseInt(store('hg_nbase')||'0',10);if(!base){base=Date.now();store('hg_nbase',String(base))}
  L.push({id:'off-student',ic:'tag',k:'gold',t:'Student offer: 15% off',p:'Use code STUDENT15 on the payment page, Monday to Friday.',ts:base-3600000,go:'offers'});
  L.push({id:'off-week',ic:'gift',k:'gold',t:'Weekday 30% off',p:'Book between 11 AM and 4 PM, Monday to Thursday, with code WEEK30.',ts:base-7200000,go:'offers'});
  L.push({id:'welcome',ic:'pad',k:'',t:'Welcome to Heritage Gaming Cafe',p:'Pick a game, choose a slot and pay with UPI or at the counter.',ts:base-86400000,go:'games'});
  return L.sort(function(a,b){return b.ts-a.ts});
}
function unread(){var r=readSet();return items().filter(function(x){return r.indexOf(x.id)<0}).length}
window.nfDot=function(){var b=document.getElementById('bell');if(b){var u=unread();b.classList.toggle('has',u>0);b.setAttribute('aria-label',u?'Notifications, '+u+' unread':'Notifications')}};
window.renderNotif=function(){
  var r=readSet(),L=items(),u=L.filter(function(x){return r.indexOf(x.id)<0}).length;
  var h='<div class="nf-hd"><button class="nf-bk" onclick="go(\'home\')" aria-label="Back">'+ni('back')+'</button><h2>Notifications</h2><button class="nf-all" onclick="nfAll()"'+(u?'':' disabled')+'>Mark all as read</button></div>';
  var nw=L.filter(function(x){return r.indexOf(x.id)<0}),old=L.filter(function(x){return r.indexOf(x.id)>=0});
  function card(x,un){return '<button class="nf'+(un?' un':'')+'" onclick="nfOpen(\''+x.id+'\',\''+x.go+'\')"><span class="nf-ic '+(x.k||'')+'">'+ni(x.ic)+'</span><span class="nf-t"><b>'+esc(x.t)+'</b><p>'+esc(x.p)+'</p><small>'+ago(x.ts)+'</small></span></button>'}
  if(nw.length)h+='<div class="nf-sec">New</div>'+nw.map(function(x){return card(x,1)}).join('');
  if(old.length)h+='<div class="nf-sec">Earlier</div>'+old.map(function(x){return card(x,0)}).join('');
  if(!L.length)h+='<div class="nf-em">You have no notifications.</div>';
  document.getElementById('p-notif').innerHTML=h;nfDot();
};
window.nfOpen=function(id,to){var r=readSet();if(r.indexOf(id)<0){r.push(id);saveRead(r)}nfDot();go(to)};
window.nfAll=function(){saveRead(items().map(function(x){return x.id}));renderNotif()};
var _go=go;
go=function(t){_go(t);var pt=document.getElementById('ptitle');if(t==='notif'){pt.style.display='none';renderNotif()}nfDot()};
window.go=go;
nfDot();
})();
