(function(){
var I={clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.2c2.6.2 4.2 1.7 4.6 4.3"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',cal:'<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.8v3.4M16 2.8v3.4"/>',id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.5-1.6 1.8-2.4 3.2-2.4s2.7.8 3.2 2.4M14.5 10h4M14.5 13.5h3"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',back:'<path d="m15 6-6 6 6 6"/>',chev:'<path d="m9 6 6 6-6 6"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 7.6-8 9-4.6-1.4-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',rupee:'<path d="M7 5h10M7 9h10M7 5c5 0 7 1.5 7 4s-2 4-7 4l7 7"/>',pad:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 12h4M9 10v4M15 13h.01M18 11h.01"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'}
var OF=[
{id:'weekday',n:'Weekday 30% Off',img:'PS5',c:'#0a4fd6',a:'#29b6f6',p:'p1',tag:'Mon to Thu',fig:'30%',u:'OFF',bs:'Gaming & table bookings',
 sub:'Quiet weekday hours, full console and table access at a lower rate.',
 ben:[['clock','Applies from 11 AM to 4 PM'],['pad','Valid on every console game and table'],['users','Works for solo and group sessions']],
 valid:'31 Jan 2027',days:'Mon to Thu',time:'11 AM to 4 PM',code:'WEEK30',
 desc:'Skip the weekend rush. Book any slot between 11 AM and 4 PM from Monday to Thursday and get 30% off the hourly rate on consoles and tables.',
 steps:['Book a slot that starts between 11 AM and 4 PM, Monday to Thursday.','Show the code WEEK30 at the counter before you start.','The discount is applied to your bill when you pay.'],
 terms:['Not valid on public holidays.','Cannot be combined with another offer.','The whole session must fall inside the offer hours.','The cafe may change or withdraw the offer without notice.']},
{id:'squad',n:'Squad Pack',img:'pool',c:'#0e5a47',a:'#e9b44c',p:'p3',tag:'4 or more players',fig:'20%',u:'OFF',bs:'Bring the whole group',
 sub:'A better rate when your group is four or more.',
 ben:[['users','20% off for groups of 4 and above'],['clock','Any day, any time slot'],['star','Priority on the table you ask for']],
 valid:'31 Jan 2027',days:'All days',time:'Any time',code:'SQUAD20',
 desc:'Coming in with friends, a team or a class group? Book for four or more players and the whole session is 20% cheaper.',
 steps:['Book your slot and set the player count to 4 or more.','Show the code SQUAD20 at the counter.','Everyone in the group plays at the reduced rate.'],
 terms:['The group must arrive together.','Minimum 4 players for the full session.','Cannot be combined with another offer.','Table is subject to availability.']},
{id:'student',n:'Student Offer',img:'chess',c:'#1d2433',a:'#e9b44c',p:'p2',tag:'With college ID',fig:'15%',u:'OFF',bs:'Monday to Friday',
 sub:'Show a valid student ID and play for less on weekdays.',
 ben:[['id','15% off with a valid college or school ID'],['cal','Valid Monday to Friday'],['bolt','Just show your ID at the counter']],
 valid:'31 Jan 2027',days:'Mon to Fri',time:'Any time',code:'STUDENT15',
 desc:'Studying nearby? Carry your student ID and get 15% off on weekdays, on any game or table.',
 steps:['Book your slot or walk in on a weekday.','Show your student ID at the counter.','The discount is applied to your bill.'],
 terms:['Original ID is required, a photo is not accepted.','One ID covers one player.','Not valid on weekends or public holidays.','Cannot be combined with another offer.']},
{id:'night',n:'Night Owl',img:'uno',c:'#2a2f6b',a:'#ff8a3d',p:'p1',tag:'10 PM to 1 AM',fig:'25%',u:'OFF',bs:'Late night sessions',
 sub:'Late hours are quieter. Take a console for less.',
 ben:[['moon','25% off from 10 PM to 1 AM'],['pad','All consoles and board games'],['users','Solo or with friends']],
 valid:'31 Jan 2027',days:'Fri and Sat',time:'10 PM to 1 AM',code:'NIGHT25',
 desc:'For the late crowd. On Friday and Saturday nights, sessions between 10 PM and 1 AM are 25% off.',
 steps:['Book a slot that starts at or after 10 PM.','Show the code NIGHT25 at the counter.','The discount is applied when you pay.'],
 terms:['Valid on Friday and Saturday only.','Last session ends at 1 AM.','Cannot be combined with another offer.','Minimum booking of 1 hour.']},
{id:'birthday',n:'Birthday Bash',img:'Offers',c:'#a3273a',a:'#ffc400',p:'p2',tag:'Birthday week',fig:'1 HR',u:'FREE',bs:'For the birthday player',
 sub:'Celebrate with a game session on the house.',
 ben:[['gift','One free hour for the birthday player'],['tag','10% off for the rest of the group'],['cal','Valid in your birthday week']],
 valid:'31 Jan 2027',days:'Birthday week',time:'Any time',code:'BDAY',
 desc:'Birthday coming up? Book a group session in your birthday week and the birthday player plays one hour free, with 10% off for everyone else.',
 steps:['Book a group slot of at least 3 players.','Show an ID with your date of birth at the counter.','Free hour and group discount are applied to the bill.'],
 terms:['Minimum 3 players including the birthday player.','ID with date of birth is required.','Free hour applies to one player only.','Book at least one day in advance.']},
{id:'friend',n:'Bring a Friend',img:'ludo',c:'#b3601a',a:'#1d2433',p:'p3',tag:'Both of you save',fig:'\u20B9100',u:'OFF',bs:'On your next booking',
 sub:'Introduce a friend to Heritage and both of you get a discount.',
 ben:[['users','\u20B9100 off for you and your friend'],['user','Friend must be a first time visitor'],['rupee','Applied on a booking of \u20B9400 or more']],
 valid:'31 Jan 2027',days:'All days',time:'Any time',code:'FRIEND100',
 desc:'Bring someone who has never visited Heritage. When you both play a session, each of you gets \u20B9100 off the bill.',
 steps:['Come in together and book a session.','Tell the counter your friend is a first time visitor.','Both bills get \u20B9100 off.'],
 terms:['Friend must be visiting for the first time.','Minimum bill of \u20B9400 each.','One use per friend.','Cannot be combined with another offer.']}];
var cur=null;
function img(k){var e=document.querySelector('#home img[alt="'+k+'"]')||document.querySelector('img[alt="'+k+'"]');return e?e.src:''}
function ban(o){var s=img(o.img);return '<div class="of-ban '+o.p+'" style="--b:'+o.c+';--a:'+o.a+'"><span class="of-disc"></span>'+(s?'<img class="of-img" alt="" src="'+s+'">':'')+'<div class="of-tx"><span class="of-tag">'+o.tag+'</span><div><div class="of-fig"><b>'+o.fig+'</b><span>'+o.u+'</span></div><div class="of-bs" style="margin-top:8px">'+o.bs+'</div></div></div></div>'}
function bn(o){return '<ul class="of-bn">'+o.ben.map(function(b){return '<li><span class="of-ic">'+ic(b[0])+'</span><span>'+b[1]+'</span></li>'}).join('')+'</ul>'}
function list(){return '<p class="of-lead">Running now at Heritage. Tap an offer to see how to claim it.</p>'+OF.map(function(o){return '<button class="of-card" style="--ac:'+o.c+'" onclick="ofOpen(\''+o.id+'\')">'+ban(o)+'<div class="of-body"><div class="of-nm">'+o.n+'</div><div class="of-sb">'+o.sub+'</div>'+bn(o)+'<div class="of-ft"><span>'+ic('cal')+'Valid till '+o.valid+'</span><span><em>View details</em>'+ic('chev')+'</span></div></div></button>'}).join('')}
function det(o){return '<div class="of-d" style="--ac:'+o.c+';--b:'+o.c+'"><button class="of-back" onclick="ofBack()">'+ic('back')+'Offers</button>'+ban(o)+'<h2 class="of-dn">'+o.n+'</h2><p class="of-dd">'+o.desc+'</p>'
 +'<div class="of-facts"><div>'+ic('cal')+'<small>Valid till</small><b>'+o.valid+'</b></div><div>'+ic('tag')+'<small>Days</small><b>'+o.days+'</b></div><div>'+ic('clock')+'<small>Time</small><b>'+o.time+'</b></div></div>'
 +'<h3 class="of-h">What you get</h3><div class="of-box">'+bn(o)+'</div>'
 +'<h3 class="of-h">How to claim</h3><div class="of-box"><ol class="of-st">'+o.steps.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol></div>'
 +'<h3 class="of-h">Offer code</h3><div class="of-code"><div><small>Apply on the payment page, or show at the counter</small><b>'+o.code+'</b></div><button class="of-cp" onclick="ofCopy(\''+o.code+'\')">'+ic('copy')+'Copy</button></div>'
 +'<h3 class="of-h">Terms</h3><div class="of-box"><ul class="of-tm">'+o.terms.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ul></div>'
 +'<button class="of-cta" onclick="startBooking()">Book a slot</button></div>'}
window.renderOffers=function(){var o=OF.filter(function(x){return x.id===cur})[0];document.getElementById('p-offers').innerHTML=o?det(o):list()};
window.offersEnter=function(){cur=null;renderOffers()};
window.ofOpen=function(id){cur=id;renderOffers();window.scrollTo(0,0)};
window.ofBack=function(){cur=null;renderOffers();window.scrollTo(0,0)};
window.ofCopy=function(c){var ok=function(){toast('Code '+c+' copied')};try{navigator.clipboard.writeText(c).then(ok,function(){ofFb(c,ok)})}catch(e){ofFb(c,ok)}};
function ofFb(c,ok){var t=document.createElement('textarea');t.value=c;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(t);ok()}
})();
