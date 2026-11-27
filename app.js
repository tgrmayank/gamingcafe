var LSOK=true,MEMS={};
try{localStorage.setItem('__hgt','1');localStorage.removeItem('__hgt')}catch(e){LSOK=false}
if(!LSOK){try{var _w=JSON.parse(window.name||'');if(_w&&_w.__hg)MEMS=_w.__hg}catch(e){}}
function memSave(){try{window.name=JSON.stringify({__hg:MEMS})}catch(e){}}
/* storage: localStorage when available, otherwise memory (kept in window.name so a reload does not lose bookings) */
function store(k,v){
 if(LSOK){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);return null}catch(e){LSOK=false}}
 if(v===undefined)return MEMS[k]===undefined?null:MEMS[k];
 if(v===null)delete MEMS[k];else MEMS[k]=v;
 memSave();return null;
}
var $e=function(i){return document.getElementById(i)};
var epArm=false,lgArm=null,toastT=null;
function toast(m){var t=$e('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},2300)}
function fmtPh(p){return '+91 '+p.slice(0,5)+' '+p.slice(5)}
function renderProfile(){
  if(typeof loadBK==='function')loadBK();
  var n=store('hg_name')||'',ph=store('hg_phone')||'',has=!!n;
  $e('pname').textContent=n||'Guest Gamer';
  $e('pphone').textContent=ph?fmtPh(ph):(has?'Add your mobile number':'Create your profile to book faster');
  $e('pav').textContent=(n||'G').charAt(0).toUpperCase();
  $e('pbadge').style.display=has?'':'none';
  $e('peditt').textContent=has?'Edit Profile':'Create Profile';
  $e('mept').textContent=has?'Edit Profile':'Create Profile';
  $e('plogout').style.display=has?'':'none';
  var ok=(typeof BK!=='undefined'&&BK&&BK.length!==undefined&&typeof GAMES!=='undefined');
  var conf=ok?BK.filter(function(b){return b.st==='confirmed'}):[],up=[],hrs=0;
  conf.forEach(function(b){if(isPast(b))hrs+=b.hrs;else up.push(b)});
  up.sort(function(a,b){return (a.date+('0'+a.h).slice(-2))<(b.date+('0'+b.h).slice(-2))?-1:1});
  $e('sb').textContent=conf.length;$e('su').textContent=up.length;$e('sh').textContent=hrs;
  $e('mbk').textContent=up.length?up.length+' upcoming':'View all bookings';
  var nx=$e('pnext');
  if(!ok){nx.innerHTML=''}
  else if(up.length){var b=up[0];nx.innerHTML='<div class="bkc nx" onclick="go(\'book\')"><div class="nxl">Next session</div><div class="t2">'+tile(gbyname(b.gn))+'<div class="gi"><b style="font-size:14px">'+esc(b.gn)+'</b><small>'+dlabel(b.date)+' &bull; '+trange(b.h,b.hrs)+'</small><small>'+b.hrs+' hr &bull; &#8377;'+b.total+'</small></div><i class="chv">&#8250;</i></div></div>'}
  else{nx.innerHTML=''}
  syncTheme();
}
function renderEdit(){
  var n=store('hg_name')||'',ph=store('hg_phone')||'';
  $e('fname').value=n;$e('fphone').value=ph;
  $e('epav').textContent=(n||'G').charAt(0).toUpperCase();
  $e('enerr').textContent='';$e('eperr').textContent='';
  $e('enw').classList.remove('bad');$e('epw').classList.remove('bad');
  $e('epmsg').textContent='';$e('epcancel').textContent='Cancel';epArm=false;
  $e('epsave').textContent=n?'Save Changes':'Create Profile';
}
function epLive(){
  var n=$e('fname').value.trim();
  $e('epav').textContent=(n||'G').charAt(0).toUpperCase();
  $e('enerr').textContent='';$e('eperr').textContent='';
  $e('enw').classList.remove('bad');$e('epw').classList.remove('bad');
  if(epArm){epArm=false;$e('epmsg').textContent='';$e('epcancel').textContent='Cancel'}
}
function epClean(){return $e('fname').value.trim().replace(/\s+/g,' ')}
function epDirty(){return epClean()!==(store('hg_name')||'')||$e('fphone').value.trim()!==(store('hg_phone')||'')}
function editBack(){
  if(epDirty()&&!epArm){epArm=true;$e('epmsg').textContent='You have unsaved changes. Tap again to discard them.';$e('epcancel').textContent='Discard changes';return}
  go('profile');
}
function saveProfile(){
  var n=epClean(),ph=$e('fphone').value.trim(),bad=null;
  $e('enerr').textContent='';$e('eperr').textContent='';
  $e('enw').classList.remove('bad');$e('epw').classList.remove('bad');
  if(n.length<2){$e('enerr').textContent='Please enter your full name';$e('enw').classList.add('bad');bad='fname'}
  if(!/^[6-9]\d{9}$/.test(ph)){$e('eperr').textContent='Enter a valid 10-digit mobile number';$e('epw').classList.add('bad');if(!bad)bad='fphone'}
  if(bad){$e(bad).focus();return}
  var had=!!store('hg_name'),changed=epDirty();
  store('hg_name',n);store('hg_phone',ph);renderProfile();go('profile');
  if(changed)toast(had?'Profile updated':'Profile created');
}
function logoutProfile(){
  var b=$e('plogout'),t=$e('plogt');
  if(!lgArm){lgArm=setTimeout(function(){lgArm=null;b.classList.remove('arm');t.textContent='Log out'},3000);b.classList.add('arm');t.textContent='Tap again to log out';return}
  clearTimeout(lgArm);lgArm=null;b.classList.remove('arm');t.textContent='Log out';
  store('hg_name',null);store('hg_phone',null);renderProfile();toast('Logged out');
}
function isDark(){var d=document.documentElement;return d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function syncTheme(){var s=$e('sw');if(s){s.classList.toggle('on',isDark());if(s.parentNode)s.parentNode.setAttribute('aria-checked',isDark())}}
function toggleTheme(){var n=isDark()?'light':'dark';document.documentElement.dataset.theme=n;store('hg_theme',n);syncTheme()}
(function(){var t=store('hg_theme');document.documentElement.dataset.theme=(t==='dark')?'dark':'light'})();
renderProfile();

var GAMES=[
 {n:'EA Sports FC 25',c:'Console',p:'PS5',g:'Sports',pl:'1-4',col:'#0a8f4e,#43d17a',ab:'FC'},
 {n:'GTA V',c:'Console',p:'PS5 / PS4',g:'Action',pl:'1',col:'#1b1b2f,#e07b00',ab:'GTA'},
 {n:'Tekken 8',c:'Console',p:'PS5',g:'Fighting',pl:'1-2',col:'#8b0000,#ff5252',ab:'T8'},
 {n:'Mortal Kombat 1',c:'Console',p:'PS5',g:'Fighting',pl:'1-2',col:'#5a0a0a,#d4a017',ab:'MK'},
 {n:'God of War Ragnarok',c:'Console',p:'PS5 / PS4',g:'Adventure',pl:'1',col:'#2c3e50,#6aa6c9',ab:'GoW'},
 {n:'Spider-Man 2',c:'Console',p:'PS5',g:'Action',pl:'1',col:'#b3001b,#1e3c9c',ab:'SM2'},
 {n:'Call of Duty',c:'Console',p:'PS5',g:'Shooter',pl:'1-4',col:'#2b2b2b,#6b7a3c',ab:'CoD'},
 {n:'NBA 2K25',c:'Console',p:'PS5',g:'Sports',pl:'1-4',col:'#c4501a,#ffa24a',ab:'2K'},
 {n:'WWE 2K24',c:'Console',p:'PS5',g:'Fighting',pl:'1-4',col:'#7a0f0f,#e0a100',ab:'WWE'},
 {n:'Gran Turismo 7',c:'Console',p:'PS5',g:'Racing',pl:'1-2',col:'#0a4fd6,#29b6f6',ab:'GT7'},
 {n:'Need for Speed',c:'Console',p:'PS4',g:'Racing',pl:'1-2',col:'#0f6a8a,#2ee6d0',ab:'NFS'},
 {n:'It Takes Two',c:'Console',p:'PS5',g:'Co-op',pl:'2',col:'#c2185b,#ff8fb3',ab:'ITT'},
 {n:'Pool Table',c:'Table',g:'Shoot & Play',pl:'2-4',img:'pool',tag:'Table'},
 {n:'Table Tennis',c:'Table',g:'Play Together',pl:'2-4',img:'tt',tag:'Table'},
 {n:'Carrom',c:'Table',g:'Striker Fun',pl:'2-4',img:'carrom',tag:'Table'},
 {n:'Chess',c:'Board & Cards',g:'Think & Win',pl:'2',img:'chess',tag:'Board'},
 {n:'UNO',c:'Board & Cards',g:'Card Fun',pl:'2-8',img:'uno',tag:'Cards'},
 {n:'Ludo',c:'Board & Cards',g:'Play Together',pl:'2-4',img:'ludo',tag:'Board'}
];
var GCATS=['All','Console','Table','Board & Cards'],gcat='All',gimgs={};
document.querySelectorAll('#home .game img').forEach(function(i){gimgs[i.alt]=i.src});
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var GF={plat:[],genre:[],grp:0,budget:0,sort:'pop'};
var GSORTS=[['pop','Popular'],['az','A\u2013Z'],['lo','Price: Low to High'],['hi','Price: High to Low']];
var GKIND={'All':'grid','Console':'pad','Table':'table','Board & Cards':'cards'};
function dic(n){return '<svg class="dtg" aria-hidden="true"><use href="#dt-'+n+'"/></svg>'}
function gic(n){return '<svg class="gi"><use href="#gi-'+n+'"/></svg>'}
function gMin(x){return +String(x.pl).split('-')[0]}
function gFiltered(skipCat){
  var q=(document.getElementById('gq').value||'').trim().toLowerCase();
  var L=GAMES.filter(function(x){
    if(!skipCat&&gcat!=='All'&&x.c!==gcat)return false;
    if(q&&(x.n+' '+x.g+' '+(x.p||'')+' '+x.c+' '+(x.tag||'')).toLowerCase().indexOf(q)<0)return false;
    if(GF.plat.length&&!GF.plat.some(function(p){return x.p&&x.p.indexOf(p)>-1}))return false;
    if(GF.genre.length&&GF.genre.indexOf(x.g)<0)return false;
    if(GF.grp){if(GF.grp>=5){if(gmax(x)<5)return false}else if(GF.grp<gMin(x)||GF.grp>gmax(x))return false}
    if(GF.budget&&rate(x)>GF.budget)return false;
    return true;
  });
  if(GF.sort==='az')L.sort(function(a,b){return a.n<b.n?-1:1});
  if(GF.sort==='lo')L.sort(function(a,b){return rate(a)-rate(b)});
  if(GF.sort==='hi')L.sort(function(a,b){return rate(b)-rate(a)});
  return L;
}
function gfCount(){return (gcat!=='All'?1:0)+GF.plat.length+GF.genre.length+(GF.grp?1:0)+(GF.budget?1:0)}
function gxCard(x,n){
  var i=GAMES.indexOf(x),e=(typeof DET!=='undefined'&&DET[x.n])||{pr:100,age:'All ages'};
  var art=x.img&&gimgs[x.img]?'<div class="gx-art im"><img alt="" src="'+gimgs[x.img]+'"></div>':'<div class="gx-art" style="background:linear-gradient(135deg,'+(x.col||'#0a4fd6,#29b6f6')+')">'+esc(x.ab||x.n.charAt(0))+'</div>';
  var pl=String(x.pl).replace('-','\u2013')+(x.pl==='1'?' player':' players');
  return '<article class="gx-card" style="animation-delay:'+Math.min(n,8)*40+'ms" onclick="prev=\'games\';openGame('+i+')">'+art
   +'<div class="gx-b"><div class="gx-k">'+gic(GKIND[x.c]||'pad')+esc(x.p||x.c)+'<i></i><span>'+esc(x.g)+'</span></div><h3>'+esc(x.n)+'</h3>'
   +'<div class="gx-m"><span>'+gic('users')+pl+'</span><span>'+gic('shield')+esc(e.age)+'</span></div>'
   +'<div class="gx-f"><div class="gx-pr"><b>&#8377;'+e.pr+'</b><small>/hr</small></div><button class="gx-bk" onclick="event.stopPropagation();startBooking('+i+')">Book '+gic('arrow')+'</button></div></div></article>';
}
function renderGames(){
  var qv=document.getElementById('gq').value;
  document.getElementById('gclr').classList.toggle('show',!!qv);
  var base=gFiltered(true);
  document.getElementById('gchips').innerHTML=GCATS.map(function(c){
    var n=c==='All'?base.length:base.filter(function(x){return x.c===c}).length;
    return '<button class="gx-cat'+(c===gcat?' on':'')+'" onclick="setGcat(\''+c.replace(/&/g,'&amp;')+'\')">'+gic(GKIND[c])+esc(c)+'<em>'+n+'</em></button>';
  }).join('');
  var L=gFiltered(false),fc=gfCount();
  var fb=document.getElementById('gfb');fb.classList.toggle('has',fc>0);document.getElementById('gfn').textContent=fc;
  var pills=[];
  if(gcat!=='All')pills.push(['cat',0,gcat]);
  GF.plat.forEach(function(v){pills.push(['plat',v,v])});
  GF.genre.forEach(function(v){pills.push(['genre',v,v])});
  if(GF.grp)pills.push(['grp',0,GF.grp>=5?'5+ players':GF.grp+(GF.grp===1?' player':' players')]);
  if(GF.budget)pills.push(['budget',0,'Up to \u20B9'+GF.budget]);
  document.getElementById('gactive').innerHTML=pills.length?pills.map(function(p){return '<button class="gx-pill" onclick="rmF(\''+p[0]+'\',\''+esc(p[1])+'\')">'+esc(p[2])+gic('x')+'</button>'}).join('')+'<button class="gx-pill all" onclick="resetF()">Clear all</button>':'';
  document.getElementById('gcount').innerHTML='<b>'+L.length+'</b> game'+(L.length===1?'':'s')+(qv.trim()?' for \u201C'+esc(qv.trim())+'\u201D':'');
  document.getElementById('gsortl').textContent=GSORTS.filter(function(s){return s[0]===GF.sort})[0][1];
  document.getElementById('glist').innerHTML=L.length?L.map(gxCard).join(''):'<div class="gx-empty"><div class="ic">'+gic('search')+'</div><b>No games found</b><p>Try a different keyword or loosen your filters.</p><button onclick="resetAll()">Reset all</button></div>';
  if(document.getElementById('gxsheet').classList.contains('show'))renderSheet();
}
function setGcat(c){gcat=c;renderGames()}
function clearQ(){var q=document.getElementById('gq');q.value='';q.focus();renderGames()}
function cycleSort(){var k=GSORTS.map(function(s){return s[0]}),i=k.indexOf(GF.sort);GF.sort=k[(i+1)%k.length];renderGames()}
function rmF(t,v){if(t==='cat')gcat='All';else if(t==='plat'||t==='genre')GF[t]=GF[t].filter(function(a){return a!==v});else GF[t]=0;renderGames()}
function toggleF(t,v){var a=GF[t],i=a.indexOf(v);if(i>-1)a.splice(i,1);else a.push(v);renderGames()}
function setF(t,v){GF[t]=(GF[t]===v?0:v);renderGames()}
function setSortV(k){GF.sort=k;renderGames()}
function resetF(){gcat='All';GF.plat=[];GF.genre=[];GF.grp=0;GF.budget=0;GF.sort='pop';renderGames()}
function resetAll(){gcat='All';document.getElementById('gq').value='';resetF()}
function renderSheet(){
  var genres=[];GAMES.forEach(function(x){if(genres.indexOf(x.g)<0)genres.push(x.g)});
  var opt=function(on,fn,t){return '<button class="gx-opt'+(on?' on':'')+'" onclick="'+fn+'">'+gic('check')+t+'</button>'};
  var seg=function(arr,cur,fn){return '<div class="gx-seg">'+arr.map(function(a){return '<button class="'+(cur===a[0]?'on':'')+'" onclick="'+fn+'('+JSON.stringify(a[0]).replace(/"/g,'&quot;')+')">'+a[1]+'</button>'}).join('')+'</div>'};
  document.getElementById('gxsb').innerHTML=
   '<div class="gx-g"><label>Category</label><div class="gx-o">'+GCATS.map(function(c){return opt(gcat===c,'setGcat(\''+c.replace(/&/g,'&amp;')+'\')',esc(c))}).join('')+'</div></div>'
  +'<div class="gx-g"><label>Sort by</label><div class="gx-o">'+GSORTS.map(function(s){return opt(GF.sort===s[0],'setSortV(\''+s[0]+'\')',s[1])}).join('')+'</div></div>'
  +'<div class="gx-g"><label>Platform</label><div class="gx-o">'+['PS5','PS4'].map(function(p){return opt(GF.plat.indexOf(p)>-1,'toggleF(\'plat\',\''+p+'\')',p)}).join('')+'</div></div>'
  +'<div class="gx-g"><label>Genre</label><div class="gx-o">'+genres.map(function(g){return opt(GF.genre.indexOf(g)>-1,'toggleF(\'genre\',\''+esc(g)+'\')',esc(g))}).join('')+'</div></div>'
  +'<div class="gx-g"><label>Group size</label>'+seg([[0,'Any'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5+']],GF.grp,'setF.bind(null,\'grp\')')+'</div>'
  +'<div class="gx-g"><label>Budget per hour</label>'+seg([[0,'Any'],[60,'\u20B960'],[100,'\u20B9100'],[150,'\u20B9150']],GF.budget,'setF.bind(null,\'budget\')')+'</div>';
  var n=gFiltered(false).length;
  document.getElementById('gxshow').textContent='Show '+n+' game'+(n===1?'':'s');
}
function openFilters(){renderSheet();document.getElementById('gxov').classList.add('show');var s=document.getElementById('gxsheet');s.classList.add('show');s.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeFilters(){var s=document.getElementById('gxsheet');if(!s)return;document.getElementById('gxov').classList.remove('show');s.classList.remove('show');s.setAttribute('aria-hidden','true');document.body.style.overflow=''}

var DET={
 'EA Sports FC 25':{d:'Football ka sabse popular game. Apni favourite team chuno aur dosto ke saath head-to-head match khelo.',f:['Local multiplayer up to 4 players','Real clubs, leagues & players','Quick match & tournament mode'],age:'3+',pr:150},
 'GTA V':{d:'Open-world action game. Los Santos ki duniya me missions, cars aur masti.',f:['Huge open world','Story mode with 3 characters','Fast cars, bikes & helicopters'],age:'18+',pr:150},
 'Tekken 8':{d:'Top-class 3D fighting game. Dost ke saath versus mode me asli muqabla.',f:['2-player versus mode','Big roster of fighters','Great for friendly battles'],age:'16+',pr:150},
 'Mortal Kombat 1':{d:'Brutal fighting action with powerful combos and fatalities.',f:['2-player versus mode','Cinematic story mode','Kameo fighter system'],age:'18+',pr:150},
 'God of War Ragnarok':{d:'Kratos aur Atreus ki epic Norse adventure. Story-driven single player game.',f:['Cinematic storytelling','Intense boss fights','Stunning PS5 graphics'],age:'18+',pr:150},
 'Spider-Man 2':{d:'New York ki sadkon par Peter aur Miles ke saath web-swinging action.',f:['Swing across open-world NYC','Play as two Spider-Men','Fast, fluid combat'],age:'12+',pr:150},
 'Call of Duty':{d:'Fast-paced shooter. Team banao aur multiplayer matches jeeto.',f:['Team-based multiplayer','Single-player campaign','Great with a squad'],age:'18+',pr:150},
 'NBA 2K25':{d:'Realistic basketball simulation with real NBA teams and players.',f:['Up to 4 players','Real NBA teams','Quick play & season mode'],age:'3+',pr:150},
 'WWE 2K24':{d:'Wrestling ka maza. Apne favourite superstar ke saath ring me utro.',f:['Up to 4 players','Superstars & legends','Ladder, cage & tag matches'],age:'16+',pr:150},
 'Gran Turismo 7':{d:'Realistic racing simulator with licensed cars and real tracks.',f:['Split-screen racing','Hundreds of real cars','Beautiful tracks'],age:'3+',pr:150},
 'Need for Speed':{d:'Street racing, drifting aur police chases. Pure adrenaline.',f:['Split-screen racing','Car customisation','Street race events'],age:'12+',pr:120},
 'It Takes Two':{d:'Sirf 2 players ke liye bana co-op adventure. Dost ke saath mil kar puzzles solve karo.',f:['Dedicated 2-player co-op','Creative puzzles & levels','Award-winning game'],age:'12+',pr:150},
 'Pool Table':{d:'Professional-size pool table. Dosto ke saath frame lagao aur best shooter bano.',f:['Full-size table','Cues & balls provided','Perfect for 2-4 players'],age:'All ages',pr:200},
 'Table Tennis':{d:'Fast aur fun table tennis. Singles ya doubles dono khel sakte ho.',f:['Standard TT table','Bats & balls provided','Singles & doubles'],age:'All ages',pr:100},
 'Carrom':{d:'Classic striker game. Family aur dosto ke saath timeless fun.',f:['Full-size board','Striker & coins provided','Singles & doubles'],age:'All ages',pr:60},
 'Chess':{d:'Dimaag ka game. Apni strategy dikhao aur muqabla jeeto.',f:['Tournament-style set','Quiet, comfortable table','Chess clock on request'],age:'All ages',pr:50},
 'UNO':{d:'Simple rules, bahut saara maza. Group ke saath khelne ka best card game.',f:['Up to 8 players','Easy to learn','Great for big groups'],age:'7+',pr:50},
 'Ludo':{d:'Sabka favourite board game. Dosto ke saath dice roll karo aur sabse pehle ghar pahuncho.',f:['2-4 players','Easy to learn','Fun for all ages'],age:'All ages',pr:50}
};
renderGames();
var curGi=-1,prev='games',gtitle='';var TITLES={book:'Bookings',games:'Games',tour:'Tournaments',offers:'Offers',profile:'Profile',flow:'Book a Slot',editprofile:'Edit Profile',notif:''};
function openGame(i){
  curGi=i;var x=GAMES[i],e=DET[x.n]||{d:'',f:[],age:'All ages',pr:100};
  var big=x.img&&gimgs[x.img]?'<div class="gt im"><img alt="" src="'+gimgs[x.img]+'"></div>':'<div class="gt">'+esc(x.ab||x.n.charAt(0))+'</div>';
  var bg=x.col||'#061a4a,#0a4fd6 70%,#29b6f6';
  var mode=x.pl==='1'?'Single player':(x.pl==='2'&&x.g==='Co-op'?'Co-op':'Multiplayer');
  var tone=(x.col||'#0a4fd6,#29b6f6').split(',')[0];
  var thumb=x.img&&gimgs[x.img]?'<div class="dt-thumb im"><img alt="" src="'+gimgs[x.img]+'"></div>':'<div class="dt-thumb" style="background:'+tone+'">'+esc(x.ab||x.n.charAt(0))+'</div>';
  var ageTxt=/^\d+\+$/.test(e.age)?e.age+' years':e.age;
  var plTxt=String(x.pl).replace('-','\u2013')+(x.pl==='1'?' player':' players');
  var modeIc=x.pl==='1'?'user':'users';
  var kindIc=GKIND[x.c]||'pad';
  var fact=function(ic,l,v){return '<div class="dt-fact"><span class="dt-fi">'+dic(ic)+'</span><div><small>'+l+'</small><b>'+v+'</b></div></div>'};
  var steps=[['Pick a slot','Choose date, time and number of players.'],['Come to the cafe','Show your booking at the counter.'],['Play, then pay','Pay at the cafe after your session.']];
  document.getElementById('p-detail').innerHTML=
   '<button class="dt-back" onclick="go(prev)">'+dic('back')+'<span>Back</span></button>'+
   '<section class="dt-head">'+thumb+'<div class="dt-ht"><div class="dt-tags"><span>'+esc(x.c)+'</span>'+(x.p?'<span>'+esc(x.p)+'</span>':'')+'</div><h2>'+esc(x.n)+'</h2><div class="dt-rate"><b>&#8377;'+e.pr+'</b> / hour</div></div></section>'+
   '<section class="dt-facts">'+fact('users','Players',plTxt)+fact(kindIc,x.p?'Platform':'Type',esc(x.p||x.c))+fact('shield','Age limit',esc(ageTxt))+fact('tag','Genre',esc(x.g))+fact(modeIc,'Mode',mode)+fact('clock','Open hours',hf(OPEN).replace(':00','')+' \u2013 '+hf(CLOSE).replace(':00',''))+'</section>'+
   '<section class="dt-sec"><h3>About this game</h3><p>'+esc(e.d)+'</p></section>'+
   '<section class="dt-sec"><h3>What you get</h3><ul class="dt-ul">'+e.f.map(function(t){return '<li><span>'+dic('check')+'</span>'+esc(t)+'</li>'}).join('')+'</ul></section>'+
   '<section class="dt-sec"><h3>How booking works</h3><ol class="dt-steps">'+steps.map(function(s,k){return '<li><i>'+(k+1)+'</i><div><b>'+s[0]+'</b><small>'+s[1]+'</small></div></li>'}).join('')+'</ol></section>';
  document.getElementById('cprice').innerHTML='&#8377;'+e.pr;
  gtitle=x.n;go('detail');
}
document.querySelectorAll('#home .game').forEach(function(b){
  b.addEventListener('click',function(){
    var nm=b.querySelector('b').textContent.trim();
    for(var i=0;i<GAMES.length;i++)if(GAMES[i].n===nm){prev='home';openGame(i);return}
  });
});

var BK=[],B={},flowFrom='home',cur='home',armed=null,OPEN=11,CLOSE=23;
function loadBK(){try{BK=JSON.parse(store('hg_bookings')||'[]')}catch(e){BK=[]}}
function saveBK(){store('hg_bookings',JSON.stringify(BK))}
loadBK();
function hf(h){return (h%12||12)+':00 '+(h>=12?'PM':'AM')}
function dk(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dparse(k){var p=k.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function dlabel(k){return dparse(k).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}
function gmax(x){var m=String(x.pl).split('-');return +m[m.length-1]}
function rate(x){return (DET[x.n]||{pr:100}).pr}
function ea(t){return esc(t).replace(/"/g,'&quot;')}
function gbyname(n){for(var i=0;i<GAMES.length;i++)if(GAMES[i].n===n)return GAMES[i];return null}
function tile(x){return x&&x.img&&gimgs[x.img]?'<div class="gt im"><img alt="" src="'+gimgs[x.img]+'"></div>':'<div class="gt" style="background:linear-gradient(135deg,'+((x&&x.col)||'#0a4fd6,#29b6f6')+')">'+esc(x?(x.ab||x.n.charAt(0)):'?')+'</div>'}
function trange(h,n){return hf(h)+' - '+hf(h+n)}

function startBooking(i){
  flowFrom=cur==='flow'?'home':cur;
  var has=(i!=null&&i>=0);
  B={step:has?2:1,gi:has?i:-1,date:dk(new Date()),time:null,hrs:1,pl:1,name:store('hg_name')||'',phone:store('hg_phone')||'',note:'',cat:'All',done:null};
  if(has)B.pl=Math.min(2,gmax(GAMES[i]));
  go('flow');renderFlow();
}
function fBack(){
  if(B.done){go('home');return}
  if(B.step>1){B.step--;renderFlow();window.scrollTo(0,0)}else go(flowFrom);
}
function slotOk(h){
  var now=new Date();
  if(B.date===dk(now)&&h<=now.getHours())return false;
  if(h+B.hrs>CLOSE)return false;
  if(B.gi<0)return true;
  var gn=GAMES[B.gi].n;
  for(var i=0;i<BK.length;i++){var b=BK[i];if(b.st==='confirmed'&&b.gn===gn&&b.date===B.date&&h<b.h+b.hrs&&b.h<h+B.hrs)return false}
  return true;
}
function fixTime(){if(B.time!==null&&!slotOk(B.time))B.time=null}
function setCat(j){B.cat=GCATS[j];renderFlow()}
function pickGame(i){B.gi=i;B.pl=Math.min(B.pl,gmax(GAMES[i]));fixTime();renderFlow()}
function pickDate(k){B.date=k;fixTime();renderFlow()}
function pickHrs(n){B.hrs=n;fixTime();renderFlow()}
function pickTime(h){B.time=h;renderFlow()}
function chgPl(d){var m=gmax(GAMES[B.gi]);B.pl=Math.max(1,Math.min(m,B.pl+d));renderFlow()}
function rows(r){
  var x=gbyname(r.gn);
  var R=[['Game',r.gn],['Date',dlabel(r.date)],['Time',trange(r.h,r.hrs)],['Duration',r.hrs+(r.hrs===1?' hour':' hours')],['Players',r.pl],['Name',r.name],['Mobile','+91 '+r.phone]];
  return R.map(function(a){return '<div class="srow"><span>'+a[0]+'</span><b>'+esc(a[1])+'</b></div>'}).join('')+'<div class="srow"><span>Total</span><b style="color:var(--p);font-size:15px">&#8377;'+r.total+'</b></div>';
}
function cur2rec(){var x=GAMES[B.gi];return {gn:x.n,date:B.date,h:B.time,hrs:B.hrs,pl:B.pl,name:B.name,phone:B.phone,total:rate(x)*B.hrs}}

function renderFlow(){
  var el=document.getElementById('p-flow'),h='',x=B.gi>=0?GAMES[B.gi]:null;
  var fb=document.getElementById('fbar'),total=x?rate(x)*B.hrs:0;
  if(B.done){
    var r=B.done;el.classList.remove('bk-on');document.getElementById('ptitle').style.display='block';
    el.innerHTML=printerWrap(r)+''+dock(r)+'<div class="prt-after">'+((r.method==='UPI'&&r.paymentStatus==='Pending')?'<div class="pdn"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg></span><div><b>Payment pending verification</b><p>Your slot is reserved. The cafe team will verify your UPI payment against their statement. It will show as Paid in Bookings once verified.</p></div></div>':'')+'<p class="ticket-note">Show this card at the cafe or scan the barcode (token number). Please arrive 5 minutes early.'+((r.method==='UPI'&&r.paymentStatus==='Pending')?'':' Payment: '+esc((r.method||'Cash on counter')+' \u00B7 '+(r.paymentStatus||'Pending'))+'.')+'</p><button class="btn save" style="margin-top:8px" onclick="go(\'book\')">View My Bookings</button><button class="btn save" style="margin-top:10px;background:var(--card);color:var(--p)" onclick="go(\'home\')">Back to Home</button></div>';
    startPrint(el);fb.style.display='none';window.scrollTo(0,0);return;
  }
  var STEPS=['Choose a game','Date and time','Confirm booking','Payment'];
  if(B.step>4)B.step=4;
  el.classList.add('bk-on');document.getElementById('ptitle').style.display='none';
  var rt=x?rate(x):0,m=x?gmax(x):1;
  h+='<header class="bk-hd"><button class="bk-back" onclick="fBack()" aria-label="Back">'+bki('back')+'</button><div class="bk-ht"><small>Step '+B.step+' of 4</small><h2>'+STEPS[B.step-1]+'</h2></div></header>';
  h+='<div class="bk-prog">'+[1,2,3,4].map(function(n){return n<B.step?'<button class="bk-seg dn" onclick="bkGo('+n+')" aria-label="Go to step '+n+'"></button>':'<i class="bk-seg'+(n===B.step?' on':'')+'"></i>'}).join('')+'</div><div class="bk-main'+(B.step>=3?' s3':'')+(B.step===4?' s4':'')+'">';
  if(B.step===1){
    var cats=['Console','Table','Board & Cards'],ci={'Console':'gi-pad','Table':'gi-table','Board & Cards':'gi-cards'};
    if(cats.indexOf(B.cat)<0)B.cat=(x&&x.c)||'Console';
    h+='<div class="bk-tabs" role="tablist">'+cats.map(function(c,j){return '<button class="bk-tab" role="tab" aria-selected="'+(c===B.cat)+'" onclick="bkCat('+j+')">'+bki(ci[c])+esc(c)+'</button>'}).join('')+'</div><div class="bk-grid">';
    GAMES.forEach(function(g,i){
      if(g.c!==B.cat)return;var on=i===B.gi;
      h+='<button class="bk-g'+(on?' on':'')+'" onclick="pickGame('+i+')" aria-pressed="'+on+'">'+bkThumb(g)+'<span class="bk-gt"><b>'+esc(g.n)+'</b><span class="bk-gm"><em>&#8377;'+rate(g)+'/hr</em><span>'+bki('users')+esc(String(g.pl).replace('-','\u2013'))+'</span></span></span>'+(on?'<span class="bk-ck">'+bki('check')+'</span>':'')+'</button>';
    });
    h+='</div>';
  }
  if(B.step===2){
    h+='<div class="bk-game">'+bkThumb(x)+'<span class="bk-gt"><b>'+esc(x.n)+'</b><span class="bk-gm"><em>&#8377;'+rt+'/hr</em><span>'+esc(x.g)+'</span></span></span><button class="bk-chg" onclick="B.step=1;renderFlow()">Change</button></div>';
    var ds='';
    for(var j=0;j<7;j++){var d=new Date();d.setDate(d.getDate()+j);var k=dk(d);ds+='<button class="bk-d'+(k===B.date?' on':'')+'" onclick="pickDate(\''+k+'\')" aria-pressed="'+(k===B.date)+'"><small>'+(j===0?'Today':d.toLocaleDateString('en-IN',{weekday:'short'}))+'</small><b>'+d.getDate()+'</b><small>'+d.toLocaleDateString('en-IN',{month:'short'})+'</small></button>'}
    h+='<div class="bk-sec"><div class="bk-lb"><span>Date</span><small>'+dparse(B.date).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})+'</small></div><div class="bk-dates">'+ds+'</div></div>';
    h+='<div class="bk-sec bk-two"><div><div class="bk-lb"><span>Duration</span></div><div class="bk-sgm">'+[1,2,3,4].map(function(n){return '<button onclick="pickHrs('+n+')" aria-pressed="'+(n===B.hrs)+'">'+n+' hr</button>'}).join('')+'</div></div>'
     +'<div><div class="bk-lb"><span>Players</span><small>Max '+m+'</small></div><div class="bk-step"><button onclick="chgPl(-1)" aria-label="Fewer players"'+(B.pl<=1?' disabled':'')+'>'+bki('minus')+'</button><b>'+B.pl+'</b><button onclick="chgPl(1)" aria-label="More players"'+(B.pl>=m?' disabled':'')+'>'+bki('plus')+'</button></div></div></div>';
    var sl='',any=false;
    for(var t=OPEN;t<CLOSE;t++){var ok=slotOk(t);if(ok)any=true;sl+='<button class="bk-s" onclick="pickTime('+t+')" aria-pressed="'+(t===B.time)+'"'+(ok?'':' disabled')+'>'+bkhs(t)+'</button>'}
    h+='<div class="bk-sec"><div class="bk-lb"><span>Start time</span><small>Open '+bkhs(OPEN)+' to '+bkhs(CLOSE)+'</small></div>'+(any?'<div class="bk-slots">'+sl+'</div>':'<div class="bk-none">No slots left for this day. Pick another date.</div>')+'</div>';
  }
  if(B.step===3){
    var ac=bkAcc();
    if(ac){B.name=ac.n;B.phone=ac.p;h+='<div class="bk-acc"><span class="bk-av">'+esc(ac.n.charAt(0).toUpperCase())+'</span><span class="bk-gt"><b>'+esc(ac.n)+'</b><span class="bk-gm"><span>'+bki('phone')+'+91 '+ac.p.slice(0,5)+' '+ac.p.slice(5)+'</span></span></span></div>'}
    h+='<div class="bk-sum'+(ac?' bk-sec':'')+'"><div class="bk-game">'+bkThumb(x)+'<span class="bk-gt"><b>'+esc(x.n)+'</b><span class="bk-gm"><em>&#8377;'+rt+'/hr</em><span>'+esc(x.g)+'</span></span></span><button class="bk-chg" onclick="B.step=2;renderFlow()">Edit</button></div>'
     +'<div class="bk-facts"><div class="bk-f"><small>'+bki('cal')+'Date</small><b>'+dlabel(B.date)+'</b></div><div class="bk-f"><small>'+bki('clock')+B.hrs+(B.hrs===1?' hour':' hours')+'</small><b>'+bkhs(B.time)+' \u2013 '+bkhs(B.time+B.hrs)+'</b></div><div class="bk-f"><small>'+bki('users')+'Players</small><b>'+B.pl+'</b></div></div></div>';
    h+='<div class="bk-form bk-sec">'
     +(ac?'':'<div class="bk-fld"><label for="bn">Full name</label><div class="bk-in" id="bnw">'+bki('user')+'<input id="bn" value="'+ea(B.name)+'" placeholder="Your name" autocomplete="name" oninput="bkLive()" onkeydown="if(event.key===\'Enter\')this.blur()"></div><div class="bk-em" id="bne" role="alert">'+bki('alert')+'<span></span></div></div>'
     +'<div class="bk-fld"><label for="bp">Mobile number</label><div class="bk-in" id="bpw"><span class="pre">+91</span><input id="bp" type="tel" inputmode="numeric" maxlength="10" value="'+ea(B.phone)+'" placeholder="10-digit mobile number" autocomplete="tel-national" oninput="bkLive()" onkeydown="if(event.key===\'Enter\')this.blur()"></div><div class="bk-em" id="bpe" role="alert">'+bki('alert')+'<span></span></div></div>')
     +'<div class="bk-fld"><label for="bnote">Note <span>(optional)</span></label><div class="bk-in">'+bki('note')+'<input id="bnote" value="'+ea(B.note)+'" placeholder="Anything we should know?" oninput="bkLive()"></div></div></div>';
    h+='<div class="bk-pay bk-sec">'+bki('wallet')+'<span>&#8377;'+rt+' &times; '+B.hrs+(B.hrs===1?' hour':' hours')+'. Choose how to pay on the next step.</span></div>';
  }
  if(B.step===4)h+=payHtml()+legalNote('continuing');
  h+='<div class="bk-err" id="ferr"></div></div>';
  el.innerHTML=h;
  var sub,big,dis=false;
  if(B.step===1){sub=x?esc(x.n):'No game selected';big=x?'&#8377;'+rt+'<i>/hr</i>':'&mdash;';dis=!x}
  else if(B.step===2){sub=B.time!==null?dlabel(B.date)+', '+bkhs(B.time)+' \u2013 '+bkhs(B.time+B.hrs):'Pick a start time';big='&#8377;'+total;dis=B.time===null}
  else if(B.step===3){sub='Total';big='&#8377;'+total}else{sub='Amount to pay';big='&#8377;'+payTotal()}
  fb.querySelector('small').innerHTML=sub;document.getElementById('ftot').innerHTML=big;
  var fn=document.getElementById('fnext');fn.disabled=dis;
  fn.innerHTML=(B.step===4?(B.method==='cafe'?'Confirm booking':'Pay &#8377;'+payTotal()):'Continue')+bki('arrow');bkSwSetup(B.step===3);
  fb.style.display='flex';
}
function bki(n){return '<svg class="bki" aria-hidden="true"><use href="#'+(n.indexOf('gi-')===0?n:'bk-'+n)+'"/></svg>'}
function bkhs(t){return (t%12||12)+' '+(t>=12?'PM':'AM')}
var BK_GENRE={'Sports':'ball','Action':'bolt','Fighting':'swords','Adventure':'compass','Shooter':'target','Racing':'flag','Co-op':'users'};
function bkThumb(x){return x.img&&gimgs[x.img]?'<span class="bk-th im"><img alt="" src="'+gimgs[x.img]+'"></span>':'<span class="bk-th">'+bki(BK_GENRE[x.g]||'gi-pad')+'</span>'}
function bkCat(j){B.cat=['Console','Table','Board & Cards'][j];renderFlow()}
function bkGo(n){if(n<B.step){B.step=n;renderFlow()}}
function bkErr(k,msg){var w=document.getElementById(k+'w'),e=document.getElementById(k+'e'),i=document.getElementById(k);if(!w||!e)return;w.classList.toggle('bad',!!msg);e.classList.toggle('on',!!msg);e.lastChild.textContent=msg||'';i.setAttribute('aria-invalid',msg?'true':'false')}
function bkLive(){var p=document.getElementById('bp');if(!p){B.note=document.getElementById('bnote').value;return}p.value=p.value.replace(/\D/g,'');B.name=document.getElementById('bn').value;B.phone=p.value;B.note=document.getElementById('bnote').value;bkErr('bn','');bkErr('bp','')}
function bkAcc(){var n=(store('hg_name')||'').trim(),p=store('hg_phone')||'';return n.length>=2&&/^[6-9]\d{9}$/.test(p)?{n:n,p:p}:null}
function bkValid(){
  var ac=bkAcc();if(ac){B.name=ac.n;B.phone=ac.p;B.note=document.getElementById('bnote').value.trim();return true}
  var n=document.getElementById('bn').value.trim().replace(/\s+/g,' '),p=document.getElementById('bp').value.trim(),bad=null;
  B.name=n;B.phone=p;B.note=document.getElementById('bnote').value.trim();
  if(n.length<2){bkErr('bn','Enter your full name');bad='bn'}else bkErr('bn','');
  if(!/^[6-9]\d{9}$/.test(p)){bkErr('bp','Enter a valid 10-digit mobile number');if(!bad)bad='bp'}else bkErr('bp','');
  if(bad){document.getElementById(bad).focus();return false}
  return true;
}
function bkSwSetup(on){
  var fb=document.getElementById('fbar');fb.classList.toggle('sw',on);
  var old=document.getElementById('bkSw');if(old)old.remove();
  if(!on)return;
  fb.insertAdjacentHTML('beforeend','<div class="bk-sw" id="bkSw" role="slider" tabindex="0" aria-label="Slide to continue booking" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="bk-sw-fill"></div><div class="bk-sw-lb"><span>Slide to continue</span><i class="bk-ch">'+bki('chev')+bki('chev')+bki('chev')+'</i></div><div class="bk-sw-knob">'+bki('arrow')+'</div></div>');
  var t=document.getElementById('bkSw'),k=t.querySelector('.bk-sw-knob'),f=t.querySelector('.bk-sw-fill'),lb=t.querySelector('.bk-sw-lb'),tx=lb.querySelector('span');
  var x=0,max=0,sx=0,drag=false,moved=false,lock=false,ht=null;
  function setX(v){x=v;k.style.transform='translateX('+v+'px)';f.style.width=(v+k.offsetWidth+6)+'px';lb.style.opacity=max?Math.max(0,1-v/max*1.5):1;t.setAttribute('aria-valuenow',max?Math.round(v/max*100):0)}
  function back(){t.classList.add('back');setX(0);setTimeout(function(){t.classList.remove('back')},320)}
  function finish(){
    if(lock)return;
    if(!bkValid()){back();return}
    lock=true;t.classList.add('bk-ok');setX(max);k.innerHTML=bki('check');tx.textContent='Continuing';
    if(navigator.vibrate)try{navigator.vibrate(20)}catch(e){}
    setTimeout(bkToPay,380);
  }
  function hint(){
    if(lock||t.classList.contains('hint'))return;
    tx.textContent='Drag right to continue';t.classList.add('hint');
    clearTimeout(ht);ht=setTimeout(function(){t.classList.remove('hint');tx.textContent='Slide to continue'},1300);
  }
  t.addEventListener('pointerdown',function(e){
    if(lock)return;max=t.clientWidth-k.offsetWidth-6;sx=e.clientX;drag=true;moved=false;t.classList.add('drag');
    try{t.setPointerCapture(e.pointerId)}catch(_){}
  });
  t.addEventListener('pointermove',function(e){
    if(!drag)return;var dx=e.clientX-sx;if(dx>6||dx<-6)moved=true;
    setX(Math.max(0,Math.min(max,dx)));
  });
  function up(){
    if(!drag)return;drag=false;t.classList.remove('drag');
    if(!moved){hint();return}
    if(x>=max*.85)finish();else back();
  }
  t.addEventListener('pointerup',up);t.addEventListener('pointercancel',function(){if(drag){drag=false;t.classList.remove('drag');back()}});
  t.addEventListener('keydown',function(e){
    if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();max=t.clientWidth-k.offsetWidth-6;setX(max);setTimeout(function(){if(!lock){if(bkValid())finish();else back()}},180)}
  });
}
function fNext(){
  if(B.step===1){if(B.gi<0)return}
  if(B.step===2){if(B.time===null)return}
  if(B.step===4){payNow();return}
  if(B.step===3){if(bkValid())bkToPay();return}
  B.step++;renderFlow();window.scrollTo(0,0);
}
function confirmBooking(){
  primeAudio();var x=GAMES[B.gi];
  if(!slotOk(B.time)){B.step=2;B.time=null;renderFlow();document.getElementById('ferr').textContent='That slot is no longer available. Pick another.';return}
  loadBK();
  var bid='HG'+Math.random().toString(36).slice(2,8).toUpperCase();
  var rec={id:bid,token:'HGC-'+B.date.replace(/-/g,'')+'-'+bid.slice(-4),gn:x.n,date:B.date,h:B.time,hrs:B.hrs,pl:B.pl,total:rate(x)*B.hrs,name:B.name,phone:B.phone,note:B.note,st:'confirmed',paymentStatus:'Pay at cafe',venue:'Heritage Gaming Cafe',createdAt:Date.now(),ts:Date.now()};
  if(B.pay){rec.total=B.pay.total;rec.subtotal=B.pay.subtotal;rec.discount=B.pay.discount;rec.coupon=B.pay.coupon;rec.method=B.pay.method;rec.paymentStatus=B.pay.status;rec.txn=B.pay.txn||'';rec.shot=B.pay.shot||''}
  MB[rec.id]=rec;
  runPayment(rec,function(){
    loadBK();BK.unshift(rec);saveBK();store('hg_name',B.name);store('hg_phone',B.phone);renderProfile();
    B.done=rec;renderFlow();
  });
}
var payBusy=false;
function runPayment(rec,done){
  if(payBusy)return;payBusy=true;
  var ov=document.getElementById('payov');
  var row=function(l,v,d){return '<div class="pp-r" style="--d:'+d+'s"><small>'+l+'</small><b>'+esc(v)+'</b></div>'};
  ov.innerHTML='<div class="pp-title">Processing payment</div><div class="pp-sub">Please don\u2019t close or go back</div>'
   +'<div class="pp-machine"><div class="pp-slot"><i></i></div><div class="pp-feed"><div class="pp-tk">'
   +'<div class="pp-band">HERITAGE GAMING CAFE</div><div class="pp-body">'
   +row('Game',rec.gn,.7)+row('Date &amp; time',dlabel(rec.date)+' \u00B7 '+trange(rec.h,rec.hrs),1.1)+row('Player',rec.name,1.5)
   +'<div class="pp-bc">'+code128(rec.token)+'</div><div class="pp-stamp" style="'+(rec.method==='UPI'&&rec.paymentStatus==='Pending'?'color:#b45309;border-color:#b45309':'')+'">'+(rec.method==='UPI'&&rec.paymentStatus==='Pending'?'PENDING':'CONFIRMED')+'</div></div></div></div></div>'
   +'<div class="pp-bar"><i></i></div>'
   +'<div class="pp-st"><span class="a">Verifying your details</span><span class="b">Reserving your slot</span><span class="c">Printing your pass</span></div>';
  ov.classList.remove('out');ov.style.display='flex';
  setTimeout(function(){
    done();
    ov.classList.add('out');
    setTimeout(function(){ov.style.display='none';ov.classList.remove('out');ov.innerHTML='';payBusy=false},380);
  },3000);
}

function ticketPayload(r){
 return {documentType:'Heritage Gaming Cafe Booking Pass',bookingId:r.id,tokenNumber:r.token||('HGC-'+String(r.date).replace(/-/g,'')+'-'+String(r.id).slice(-4)),gameName:r.gn,date:r.date,dateDisplay:dlabel(r.date),time:trange(r.h,r.hrs),durationHours:r.hrs,players:r.pl,customer:{fullName:r.name,mobile:'+91 '+r.phone,note:r.note||''},amountINR:r.total,paymentStatus:r.paymentStatus||'Pay at cafe',bookingStatus:r.st||'confirmed',venue:r.venue||'Heritage Gaming Cafe',bookedAt:new Date(r.createdAt||r.ts||Date.now()).toISOString()};
}
var TKI={headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.6"/><path d="M19 19c0 1.8-2 2.5-5 2.5"/>',joy:'<circle cx="12" cy="6" r="3"/><path d="M12 9v6"/><rect x="4" y="15" width="16" height="5.5" rx="2"/><circle cx="8" cy="17.8" r=".7"/><circle cx="16" cy="17.8" r=".7"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M9.5 17h5v3.5h-5zM8 20.5h8"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>',bolt:'<path d="M13 3 5.5 13.5H11L10 21l8-11h-5.5z"/>',crown:'<path d="M4 17 3 7l5 4 4-6 4 6 5-4-1 10z"/><path d="M4 20.5h16"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M8.6 8.4h6.8M8.6 11.2h6.8M8.6 8.4c4 0 5.2 1.3 5.2 2.8s-1.4 2.8-5.2 2.8l5.4 3.4"/>',tick:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V9a2.5 2.5 0 0 0 0 5v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V14a2.5 2.5 0 0 0 0-5z"/><path d="M14.5 6.5v11" stroke-dasharray="1.5 2"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',user:'<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.8-4 4-5.6 7.5-5.6s6.7 1.6 7.5 5.6"/>',phone:'<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/>',users:'<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.6-3.4 3.2-5 6.2-5s5.6 1.6 6.2 5"/><path d="M15.5 5.5a3.2 3.2 0 0 1 0 6M18 14.8c1.7.6 2.9 2 3.2 4.7"/>',rupee:'<path d="M7 5h10M7 9h10M7 5c5 0 7 1.5 7 4s-2 4-7 4l8 6.5"/>',pad:'<path d="M7 8h10a4.5 4.5 0 0 1 4.4 5.3l-.6 3.6a2.3 2.3 0 0 1-4 1.2L15 16H9l-1.8 2.1a2.3 2.3 0 0 1-4-1.2l-.6-3.6A4.5 4.5 0 0 1 7 8z"/><path d="M8 10.8v3M6.5 12.3h3"/><circle cx="15.5" cy="11.5" r=".7"/><circle cx="17.5" cy="13" r=".7"/>',cut:'<circle cx="6" cy="7" r="2.8"/><circle cx="6" cy="17" r="2.8"/><path d="M8.2 8.8L21 18M8.2 15.2L21 6"/>'};
function tki(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+TKI[n]+'</svg>'}
var C128=['212222','222122','222221','121223','121322','131222','122213','122312','132212','221213','221312','231212','112232','122132','122231','113222','123122','123221','223211','221132','221231','213212','223112','312131','311222','321122','321221','312212','322112','322211','212123','212321','232121','111323','131123','131321','112313','132113','132311','211313','231113','231311','112133','112331','132131','113123','113321','133121','313121','211331','231131','213113','213311','213131','311123','311321','331121','312113','312311','332111','314111','221411','431111','111224','111422','121124','121421','141122','141221','112214','112412','122114','122411','142112','142211','241211','221114','413111','241112','134111','111242','121142','121241','114212','124112','124211','411212','421112','421211','212141','214121','412121','111143','111341','131141','114113','114311','411113','411311','113141','114131','311141','411131','211412','211214','211232','2331112'];
function code128(s){
 s=String(s).replace(/[^\x20-\x7e]/g,'');var codes=[104],sum=104;
 for(var i=0;i<s.length;i++){var v=s.charCodeAt(i)-32;codes.push(v);sum+=v*(i+1)}
 codes.push(sum%103,106);
 var x=10,bars='';
 codes.forEach(function(c){var p=C128[c];for(var j=0;j<p.length;j++){var w=+p[j];if(j%2===0)bars+='<rect x="'+x+'" y="0" width="'+w+'" height="50"/>';x+=w}});
 return '<svg class="tk-bc" viewBox="0 0 '+(x+10)+' 50" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" aria-label="Barcode '+s+'" fill="#0f2250">'+bars+'</svg>';
}
var STP_SUB={'PENDING':'PAYMENT UNDER VERIFICATION','CONFIRMED':'SLOT RESERVED','COMPLETED':'THANK YOU FOR PLAYING','CANCELLED':'SLOT RELEASED'};
function stampMark(label,sc){
 var cls=sc===' x'?'s-cx':(sc===' p'?'s-dn':(sc===' w'?'s-pd':'s-ok'));
 var tl=Math.min(122,label.length*17.5);
 return '<svg class="tk-sm '+cls+'" viewBox="0 0 160 70" role="img" aria-label="Status: '+label+'"><defs><filter id="stRough" x="-6%" y="-10%" width="112%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="11" result="n2"/><feColorMatrix in="n2" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 11 0 0 0 -3.0" result="m"/><feComposite in="d" in2="m" operator="in" result="sp"/><feTurbulence type="fractalNoise" baseFrequency="0.03 0.05" numOctaves="2" seed="21" result="n3"/><feColorMatrix in="n3" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.2 0 0 0 -0.12" result="lf"/><feComposite in="sp" in2="lf" operator="in" result="uv"/><feGaussianBlur in="uv" stdDeviation="0.3"/></filter></defs>'
  +'<g filter="url(#stRough)" fill="currentColor" stroke="currentColor"><rect x="3.5" y="3.5" width="153" height="63" rx="9" fill="none" stroke-width="3.4"/><rect x="9" y="9" width="142" height="52" rx="5" fill="none" stroke-width="1.2"/>'
  +'<text x="80" y="22" text-anchor="middle" stroke="none" font-family="Arial,Helvetica,sans-serif" font-size="6.6" font-weight="700" letter-spacing="1.6" textLength="104" lengthAdjust="spacing">HERITAGE GAMING CAFE</text>'
  +'<text x="80" y="46" text-anchor="middle" stroke="none" font-family="Impact,\'Arial Black\',\'Helvetica Neue\',Arial,sans-serif" font-size="25" font-weight="900" textLength="'+tl+'" lengthAdjust="spacingAndGlyphs">'+label+'</text>'
  +'<text x="80" y="57" text-anchor="middle" stroke="none" font-family="Arial,Helvetica,sans-serif" font-size="5.8" font-weight="700" letter-spacing="1.2" textLength="'+Math.min(118,(STP_SUB[label]||'').length*4.1)+'" lengthAdjust="spacing">'+(STP_SUB[label]||'')+'</text></g></svg>';
}
function ticketMarkup(r){
 var x=gbyname(r.gn);
 var tok=r.token||('HGC-'+String(r.date).replace(/-/g,'')+'-'+String(r.id).slice(-4));
 var icon=x&&x.img&&gimgs[x.img]?'<img alt="" src="'+gimgs[x.img]+'">':tki('pad');
 var lg=document.querySelector('.top .logo'),logo=lg?lg.src:'';
 var cx=r.st==='cancelled',past=isPast(r),pend=!cx&&!past&&r.method==='UPI'&&r.paymentStatus==='Pending',status=cx?'CANCELLED':(past?'COMPLETED':(pend?'PENDING':'CONFIRMED')),sc=cx?' x':(past?' p':(pend?' w':''));
 var booked=new Date(r.createdAt||r.ts||Date.now()).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
 var f=function(ic,l,v){return '<div class="tk-f"><small><i class="tk-ic">'+tki(ic)+'</i>'+l+'</small><b>'+v+'</b></div>'};
 return '<div class="tk" id="ticket-'+ea(r.id)+'">'
 +'<div class="tk-main"><div class="tk-band">'+(logo?'<img class="tk-logo" alt="" src="'+logo+'">':'')+'<div class="tk-brand"><b>HERITAGE GAMING CAFE</b><small>PLAYER ACCESS PASS</small></div><div class="tk-admit"><small>ADMIT</small><b>'+esc(r.pl)+'</b></div></div>'
 +'<div class="tk-strip">'+tki('pad')+'<span>PLAYER 1 READY &middot; PRESS START</span>'+tki('joy')+'</div>'
 +'<div class="tk-body">'
 +'<div class="tk-top"><small class="tk-lab">'+tki('trophy')+'Game session</small></div>'+stampMark(status,sc)
 +'<div class="tk-game"><div class="tk-gi">'+icon+'</div><div style="min-width:0"><b>'+esc(r.gn)+'</b></div></div>'
 +'<div class="tk-tok"><span>'+tki('tick')+'TOKEN NO.</span><b>'+esc(tok)+'</b></div>'
 +'<div class="tk-grid">'+f('cal','Date',esc(dlabel(r.date)))+f('clock','Time slot',esc(trange(r.h,r.hrs)))+f('headset','Player',esc(r.name))+f('phone','Mobile','+91 '+esc(r.phone))+f('users','Session',r.hrs+' hr &middot; '+r.pl+' player'+(r.pl>1?'s':''))+f('coin','Amount','&#8377;'+esc(r.total))+'</div>'
 +'<div class="tk-icons">'+tki('pad')+tki('headset')+tki('joy')+tki('trophy')+tki('dice')+'</div>'
 +'<div class="tk-fine">Valid only for the date &amp; slot shown &middot; Non-transferable &middot; Show this pass at the counter &middot; '+(r.method==='UPI'?'UPI payment is subject to cafe verification':'Pay at cafe unless marked paid')+'</div></div></div>'
 +'<div class="tk-cut">'+tki('cut')+'</div>'
 +'<div class="tk-stub"><div class="tk-sr"><div class="tk-scan">'+tki('bolt')+'SCAN TOKEN AT COUNTER</div>'+code128(tok)+'<div class="tk-bcn">'+esc(tok)+'</div><div class="tk-st-meta"><div>Method<b>'+esc(r.method||'Cash on counter')+'</b></div><div style="text-align:center">Payment<b>'+esc(r.paymentStatus||'Pending')+'</b></div><div style="text-align:right">Booked<b>'+esc(booked)+'</b></div></div></div><div class="tk-serial"><span>NO. '+esc(r.id)+'</span></div></div>'
 +'</div>';
}
/* ===== Ticket printer: machine at top, ticket slides out slowly + printer sound ===== */
var AC=null,SND_ON=store('hg_sound')!=='off',PRT=null;
function primeAudio(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended')AC.resume()}catch(e){}}
function printSound(sec){
 if(!AC||!SND_ON)return function(){};
 var ctx=AC,t0=ctx.currentTime+.08,t1=t0+sec,all=[];
 var master=ctx.createGain();master.connect(ctx.destination);
 master.gain.setValueAtTime(.0001,t0);master.gain.linearRampToValueAtTime(.9,t0+.3);
 master.gain.setValueAtTime(.9,t1-.5);master.gain.linearRampToValueAtTime(.0001,t1);
 var n=ctx.sampleRate*2,buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
 function src(){var s=ctx.createBufferSource();s.buffer=buf;s.loop=true;all.push(s);return s}
 function osc(type,f){var o=ctx.createOscillator();o.type=type;o.frequency.value=f;all.push(o);return o}
 /* motor hum */
 var hum=osc('sawtooth',105),hl=ctx.createBiquadFilter(),hg=ctx.createGain();
 hl.type='lowpass';hl.frequency.value=480;hg.gain.value=.05;
 hum.frequency.setValueAtTime(104,t0);hum.frequency.linearRampToValueAtTime(118,t0+1.2);
 hum.connect(hl);hl.connect(hg);hg.connect(master);hum.start(t0);hum.stop(t1+.1);
 /* paper feed friction (slow stepper ticks) */
 var fr=src(),fb=ctx.createBiquadFilter(),fa=ctx.createGain(),fl=osc('square',17),flg=ctx.createGain();
 fb.type='bandpass';fb.frequency.value=1100;fb.Q.value=.7;fa.gain.value=.03;flg.gain.value=.03;
 fl.connect(flg);flg.connect(fa.gain);fr.connect(fb);fb.connect(fa);fa.connect(master);
 fr.start(t0);fr.stop(t1+.1);fl.start(t0);fl.stop(t1+.1);
 /* print head passes: "brrrt ... brrrt" */
 var k=0,t;
 for(t=t0+.35;t<t1-.5;t+=.62,k++){
  var s=src(),bp=ctx.createBiquadFilter(),am=ctx.createGain(),lf=osc('square',48),lg=ctx.createGain(),env=ctx.createGain();
  bp.type='bandpass';bp.Q.value=2.2;
  bp.frequency.setValueAtTime(k%2?3200:1300,t);bp.frequency.linearRampToValueAtTime(k%2?1300:3200,t+.36);
  am.gain.value=.5;lg.gain.value=.5;lf.connect(lg);lg.connect(am.gain);
  env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(.22,t+.04);
  env.gain.setValueAtTime(.22,t+.3);env.gain.linearRampToValueAtTime(.0001,t+.38);
  s.connect(bp);bp.connect(am);am.connect(env);env.connect(master);
  s.start(t);s.stop(t+.4);lf.start(t);lf.stop(t+.4);
 }
 /* paper tear tick at the end */
 var tk=src(),hp=ctx.createBiquadFilter(),tg=ctx.createGain();
 hp.type='highpass';hp.frequency.value=2400;
 tg.gain.setValueAtTime(.0001,t1);tg.gain.linearRampToValueAtTime(.28,t1+.005);tg.gain.exponentialRampToValueAtTime(.0001,t1+.08);
 tk.connect(hp);hp.connect(tg);tg.connect(ctx.destination);tk.start(t1);tk.stop(t1+.1);
 return function(){try{master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,.03);
  all.forEach(function(x){try{x.stop(ctx.currentTime+.2)}catch(e){}})}catch(e){}};
}
function toggleSnd(ev){
 if(ev){ev.stopPropagation()}
 SND_ON=!SND_ON;store('hg_sound',SND_ON?'on':'off');
 document.querySelectorAll('.prt-snd').forEach(function(b){b.classList.toggle('off',!SND_ON)});
 if(SND_ON)primeAudio();else if(PRT&&PRT.snd)PRT.snd();
}
function dock(r){
 return '<div class="prt-dock"><button type="button" class="dk-dl" onclick="downloadTicket(\''+r.id+'\')"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.8 12 15.3l4.5-4.5M5 19.5h14"/></svg>Download Ticket</button>'
  +'<button type="button" class="dk-sh" onclick="shareTicket(\''+r.id+'\')"><svg viewBox="0 0 24 24"><circle cx="18" cy="5.5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="m8.3 10.7 7.4-3.9M8.3 13.3l7.4 3.9"/></svg>Share</button></div>';
}
function printerWrap(r,custom){
 return '<div class="prt busy"><div class="prt-m"><i class="prt-sc a"></i><i class="prt-sc b"></i>'
  +'<div class="prt-top"><div class="prt-brand">'+tki('pad')+'<span><b>HERITAGE</b><small>TICKET PRINTER &middot; HG-58</small></span></div>'
  +'<button class="prt-snd'+(SND_ON?'':' off')+'" type="button" aria-label="Printer sound on or off" onclick="toggleSnd(event)"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button></div>'
  +'<div class="prt-mid"><div class="prt-lcd">PRINTING</div><div class="prt-leds"><span><i class="prt-led pw"></i>PWR</span><span><i class="prt-led"></i>PRINT</span></div></div>'
  +'<div class="prt-vents"></div><div class="prt-mouth"><div class="prt-slot"></div></div></div>'
  +'<div class="prt-feed"><div class="prt-sheet">'+(custom||ticketMarkup(r))+'</div></div></div>';
}
function stopPrint(){if(PRT){cancelAnimationFrame(PRT.raf);if(PRT.snd)PRT.snd();PRT=null}}
function startPrint(root){
 stopPrint();
 var prt=root&&root.querySelector('.prt');if(!prt)return;
 var feed=prt.querySelector('.prt-feed'),sheet=prt.querySelector('.prt-sheet'),lcd=prt.querySelector('.prt-lcd'),af=root.querySelector('.prt-after');
 function fin(quiet){
  if(PRT){cancelAnimationFrame(PRT.raf);PRT=null}
  feed.classList.add('done');feed.style.height='';prt.classList.remove('busy');prt.onclick=null;
  lcd.textContent='TAKE YOUR PASS';if(af)af.classList.add('show');var dk=root.querySelector('.prt-dock');if(dk)dk.classList.add('show');
  if(!quiet)setTimeout(function(){feed.classList.add('torn')},60);
  stampAfter(prt,quiet);
 }
 var H=sheet.offsetHeight;
 if(H<20||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){fin(true);return}
 var D=8000,t0=null;
 feed.style.height='0px';
 primeAudio();
 var st={raf:0,snd:printSound(D/1000+.1)};PRT=st;
 /* slow start, steady feed, gentle stop */
 function ease(p){var a=.1,b=.14,v=1/(1-a/2-b/2),q;
  if(p<a)return .5*v*p*p/a;
  if(p<1-b)return .5*v*a+v*(p-a);
  q=p-(1-b);return .5*v*a+v*(1-b-a)+v*(q-.5*q*q/b);}
 function frame(ts){
  if(PRT!==st)return;
  if(t0===null)t0=ts;
  var el=ts-t0,p=Math.min(1,el/D);
  feed.style.height=Math.round(H*Math.min(1,ease(p)))+'px';
  lcd.textContent='PRINTING'+'...'.slice(0,Math.floor(el/380)%4);
  if(p<1)st.raf=requestAnimationFrame(frame);else fin();
 }
 prt.onclick=function(){if(PRT===st){if(st.snd)st.snd();fin(true)}};
 st.raf=requestAnimationFrame(frame);
}
var MB={};
function findBooking(id){loadBK();for(var i=0;i<BK.length;i++)if(BK[i].id===id)return BK[i];return MB[id]||null}
function openTicket(id){var r=findBooking(id);if(!r){toast('Booking not found');return}document.getElementById('ticketModalBody').innerHTML=printerWrap(r)+''+dock(r)+'<div class="prt-after"><p class="ticket-note">Scan the barcode at the counter - it holds your token number.</p></div>';document.getElementById('ticketModal').classList.add('show');startPrint(document.getElementById('ticketModalBody'))}
function closeTicket(){stopPrint();document.getElementById('ticketModal').classList.remove('show')}
function downloadTicket(id){
 var r=findBooking(id);if(!r){toast('Booking not found');return}var w=window.open('','_blank');if(!w){toast('Allow pop-ups to download your ID card');return}
 var ticket=ticketMarkup(r);
 var tcss='';
 var html='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="'+location.href+'"><link rel="stylesheet" href="ticket.css"><link rel="stylesheet" href="stamp.css"><title>Heritage Booking ID Card</title></head><body>'+ticket+'<button class="dlbtn" onclick="window.print()">Download / Save as PDF</button><script>window.onload=function(){setTimeout(function(){window.print()},900)};<\/script></body></html>';
 w.document.open();w.document.write(html);w.document.close();
}
function shareTicket(id){var r=findBooking(id);if(!r)return;var msg='Heritage Gaming Cafe Booking\\nBooking ID: '+r.id+'\\nToken: '+(r.token||'')+'\\nGame: '+r.gn+'\\nDate: '+dlabel(r.date)+'\\nTime: '+trange(r.h,r.hrs)+'\\nName: '+r.name+'\\nMobile: +91 '+r.phone+'\\nPlayers: '+r.pl+'\\nTotal: ₹'+r.total+'\\nPayment: '+(r.paymentStatus||'Pay at cafe');if(navigator.share)navigator.share({title:'Heritage Gaming Cafe Booking Pass',text:msg}).catch(function(){});else if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(msg).then(function(){toast('Booking details copied')});else toast('Sharing is not available on this device')}

function isPast(b){var e=dparse(b.date);e.setHours(b.h+b.hrs);return e<new Date()}
function bkCard(b,up){
  var x=gbyname(b.gn),st=b.st==='cancelled'?'<span class="stt x">Cancelled</span>':(up?'<span class="stt">Confirmed</span>':'<span class="stt p">Completed</span>');
  return '<div class="bkc"><div class="t2">'+tile(x)+'<div class="gi"><b style="font-size:14px">'+esc(b.gn)+'</b><small>'+dlabel(b.date)+' &bull; '+trange(b.h,b.hrs)+'</small><small>'+b.hrs+' hr &bull; '+b.pl+' player'+(b.pl===1?'':'s')+' &bull; &#8377;'+b.total+'</small><small>ID '+b.id+'</small></div>'+st+'</div>'+'<button class="cx" style="background:#e7f2ff;color:#0a4fd6" onclick="openTicket(\''+b.id+'\')">View / Download ID Card</button>'+(up?'<button class="cx" onclick="cancelBk(\''+b.id+'\')">'+(armed===b.id?'Tap again to confirm cancel':'Cancel booking')+'</button>':'')+'</div>';
}
function cancelBk(id){
  if(armed!==id){armed=id;renderBookList();return}
  armed=null;
  for(var i=0;i<BK.length;i++)if(BK[i].id===id)BK[i].st='cancelled';
  saveBK();renderBookList();renderProfile();
}
function renderBookList(){
  loadBK();
  var up=BK.filter(function(b){return b.st==='confirmed'&&!isPast(b)}).sort(function(a,b){return (a.date+('0'+a.h).slice(-2))<(b.date+('0'+b.h).slice(-2))?-1:1});
  var past=BK.filter(function(b){return !(b.st==='confirmed'&&!isPast(b))});
  var h=hgLoggedIn()?'':loginCard();
  h+='<button class="btn save" onclick="startBooking()">+ Book a New Slot</button>';
  if(!BK.length&&hgLoggedIn())h+='<div class="empty"><svg class="i"><use href="#i-cal"/></svg><br>No bookings yet.<br>Pick a game and reserve your slot.</div>';
  if(up.length)h+='<div class="sec"><h2>Upcoming</h2></div>'+up.map(function(b){return bkCard(b,true)}).join('');
  if(past.length)h+='<div class="sec"><h2>Past &amp; Cancelled</h2></div>'+past.map(function(b){return bkCard(b,false)}).join('');
  document.getElementById('p-book').innerHTML=h;
}
renderProfile();
function go(t){stopPrint();closeFilters();
  document.getElementById('home').style.display=t==='home'?'block':'none';
  document.querySelectorAll('.page').forEach(function(p){p.style.display=(p.id==='p-'+t)?'block':'none'});
  document.querySelectorAll('.nav button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)});
  var h=t==='home',pt=document.getElementById('ptitle');pt.style.display=(h||t==='detail')?'none':'block';pt.textContent=t==='detail'?gtitle:(TITLES[t]||'');document.querySelector('.brand').style.display=h?'':'none';document.querySelector('.bell').style.display=h?'':'none';var d=t==='detail',f=t==='flow',ep=t==='editprofile';cur=t;document.querySelector('.nav').style.display=(d||f||ep)?'none':'';document.getElementById('cta').style.display=d?'flex':'none';document.getElementById('fbar').style.display=f?'flex':'none';document.querySelector('.app').style.paddingBottom=(d||f)?'110px':'';if(t==='book')renderBookList();if(t==='offers')offersEnter();if(t==='profile')renderProfile();if(t==='editprofile')renderEdit();
  window.scrollTo(0,0);
}
