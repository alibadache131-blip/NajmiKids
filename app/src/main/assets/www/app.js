/* نجمي — Najmi Kids : الواجهة */
(function(){
var KEY='najmi_'+YEAR.id,S;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.stars=S.stars||0;S.best=S.best||{};S.codes=S.codes||{};S.badges=S.badges||[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var A=window.Android||{};
var $=function(h){document.getElementById('app').innerHTML=h;window.scrollTo(0,0)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---------- رمز الجهاز ورموز التفعيل ---------- */
var SECRET='NJK-26-alibadache-رمز';
var AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function h53(str,seed){var h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(var i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)}
function enc(n,len){var s='';for(var i=0;i<len;i++){s+=AB[n%32];n=Math.floor(n/32)}return s}
function devCode(){var raw='';try{raw=A.deviceId?A.deviceId():''}catch(e){}
 if(!raw){raw=S.rid;if(!raw){raw=String(Date.now())+Math.random();S.rid=raw;save()}}
 var c=enc(h53('dev|'+raw,7),8);return c.slice(0,4)+'-'+c.slice(4)}
function actCode(dev,prod){var c=enc(h53(SECRET+'|'+dev+'|'+prod,11),8);return c.slice(0,4)+'-'+c.slice(4)}
var DEV=devCode();
function owns(k){return !!(S.codes[YEAR.id+'-'+k]||S.codes[YEAR.id+'-ALL'])}
function tryCode(input){var c=input.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==8)return null;c=c.slice(0,4)+'-'+c.slice(4);
 var prods=['ALL'].concat(YEAR.subjects.map(function(s){return s.k}));
 for(var i=0;i<prods.length;i++){if(actCode(DEV,YEAR.id+'-'+prods[i])===c){S.codes[YEAR.id+'-'+prods[i]]=c;save();return prods[i]}}return null}

/* ---------- أصوات خفيفة ---------- */
var AC;function beep(ok){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime,notes=ok?[660,880]:[300,220];
 notes.forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.18,t+i*.12);g.gain.exponentialRampToValueAtTime(.001,t+i*.12+.2);o.connect(g);g.connect(AC.destination);o.start(t+i*.12);o.stop(t+i*.12+.22)})}catch(e){}
 if(ok){try{A.vibrate&&A.vibrate()}catch(e){}}}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.k);toast.k=setTimeout(function(){t.hidden=true},2600)}

/* ---------- التميمة ---------- */
function mascot(mood){return '<svg class="m" viewBox="-40 -40 80 80"><path fill="#ffc42e" stroke="#e0a300" stroke-width="2" d="M0-34l9.6 20.4 22.4 2.3-16.9 15.2 4.9 22.1L0 14.7-20 26l4.9-22.1L-32-11.3l22.4-2.3z"/><circle cx="-7" cy="-4" r="3.4" fill="#1b1f4b"/><circle cx="7" cy="-4" r="3.4" fill="#1b1f4b"/>'+
 (mood==='sad'?'<path d="M-6 8q6-5 12 0" stroke="#1b1f4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>':'<path d="M-7 4q7 8 14 0" stroke="#1b1f4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>')+
 '<circle cx="-14" cy="3" r="3.5" fill="#ff5c7a" opacity=".45"/><circle cx="14" cy="3" r="3.5" fill="#ff5c7a" opacity=".45"/></svg>'}

var BADGES=[[10,'نجم صغير'],[50,'نجم لامع'],[100,'بطل القسم'],[250,'نجم المدرسة'],[500,'نجم الجزائر']];
function subjStars(s){var n=0;s.L.forEach(function(l,i){n+=S.best[s.k+i]||0});return n}

/* ---------- الشاشات ---------- */
var view='home',cur=null;
function home(){view='home';document.documentElement.style.setProperty('--c','#2b3bd6');document.documentElement.style.setProperty('--c2','#e1e5ff');
 var nm=S.name?'مرحبًا '+esc(S.name)+'!':'مرحبًا يا بطل!';
 $('<div class="scr"><div class="hero">'+mascot()+'<div><div class="brand">Najmi Kids</div><h1>'+nm+'</h1><p>'+YEAR.title+'</p><span class="stars">★ '+S.stars+' نجمة</span></div></div>'+
 '<div class="subs">'+YEAR.subjects.map(function(s,i){var tot=s.L.length*3,got=subjStars(s);
  return '<button class="sub" data-s="'+i+'"><span class="ic" style="background:'+s.c+'">'+s.icon+'</span><span style="flex:1"><b>'+s.t+(owns(s.k)?'':'<span class="lock">تجربة</span>')+'</b><small>'+s.L.length+' درسًا · '+got+' / '+tot+' ★</small><span class="bar"><i style="width:'+Math.round(got/tot*100)+'%"></i></span></span></button>'}).join('')+'</div>'+
 '<div class="foot"><button id="bd">🏅 أوسمتي</button><button id="pa">ركن الأولياء</button></div></div>');
 document.querySelectorAll('.sub').forEach(function(b){b.onclick=function(){subject(+b.dataset.s)}});
 document.getElementById('pa').onclick=gate;document.getElementById('bd').onclick=badges}

function subject(i){view='subject';cur={s:i};var s=YEAR.subjects[i];
 document.documentElement.style.setProperty('--c',s.c);document.documentElement.style.setProperty('--c2',s.c2);var own=owns(s.k);
 $('<div class="scr"><div class="top"><button class="ib" id="bk">→</button><h2>'+s.t+'</h2><span class="pill">★ '+subjStars(s)+'</span></div><div class="lessons">'+
 s.L.map(function(l,j){var off=!own&&j>=YEAR.free,b=S.best[s.k+j]||0;
  return '<button class="les'+(off?' off':'')+'" data-l="'+j+'"><span class="n">'+(off?'🔒':j+1)+'</span><span class="t"><b>'+l.t+'</b><small>'+l.d+'</small></span><span class="st">'+'★★★'.slice(0,b)+'<span style="opacity:.25">'+'★★★'.slice(b)+'</span></span></button>'}).join('')+
 (own?'':'<div class="card" style="margin:6px 0 0"><h3>🔒 باقي الدّروس</h3><p class="small" style="margin:0 0 6px">الدّرسان الأوّلان مجّانيّان. لفتح كلّ الدّروس، اطلب من وليّك رمز التّفعيل.</p><button class="btn y" id="act">ركن الأولياء</button></div>')+
 '</div></div>');
 document.getElementById('bk').onclick=home;var a=document.getElementById('act');if(a)a.onclick=gate;
 document.querySelectorAll('.les').forEach(function(b){b.onclick=function(){var j=+b.dataset.l;if(!own&&j>=YEAR.free){toast('هذا الدّرس مقفل. اطلب رمز التّفعيل من وليّك.');return}quiz(i,j)}})}

var Q;
function quiz(i,j){view='quiz';var s=YEAR.subjects[i],l=s.L[j],qs=[],seen={};
 for(var t=0;qs.length<10&&t<200;t++){var q=l.g(),k=(q.ask||'')+(q.big||'')+(q.bigAr||'')+(q.pic||'')+(q.qv||'')+q.a;if(seen[k]&&t<150)continue;seen[k]=1;qs.push(q)}
 Q={i:i,j:j,qs:qs,n:0,ok:0,res:[]};cur={s:i};ask()}
function ask(){var s=YEAR.subjects[Q.i],q=Q.qs[Q.n];
 var body='';
 if(q.pic)body+='<div class="pic">'+q.pic+'</div>';
 if(q.svg)body+='<div class="svgq">'+q.svg+'</div>';
 if(q.big!=null)body+='<div class="big">'+esc(q.big)+'</div>';
 if(q.bigAr)body+='<div class="big ar">'+esc(q.bigAr)+'</div>';
 if(q.qv)body+='<div class="qv q">'+esc(q.qv)+'</div>';
 var cls=(q.one||q.qf&&q.ch.some(function(c){return c.length>18}))?'ch one':'ch';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">✕</button><h2>'+s.L[Q.j].t+'</h2><span class="pill">'+(Q.n+1)+' / '+Q.qs.length+'</span></div>'+
 '<div class="prog">'+Q.qs.map(function(x,k){return '<i class="'+(Q.res[k]===1?'ok':Q.res[k]===0?'no':k===Q.n?'cur':'')+'"></i>'}).join('')+'</div>'+
 '<div class="qa"><div class="ask">'+esc(q.ask)+'</div>'+body+'<div class="fb" id="fb"></div><div class="'+cls+'">'+
 q.ch.map(function(c,k){return '<button data-k="'+k+'" class="'+(q.lt?'lt':'')+(q.qf?' qf':'')+'">'+esc(c)+'</button>'}).join('')+'</div></div></div>');
 document.getElementById('bk').onclick=function(){subject(Q.i)};
 var tried=false;
 document.querySelectorAll('.ch button').forEach(function(b){b.onclick=function(){if(b.disabled)return;var c=q.ch[+b.dataset.k],fb=document.getElementById('fb');
  if(c===q.a){b.className+=' ok';beep(1);if(!tried){Q.ok++;Q.res[Q.n]=1;S.stars++;save()}
   fb.className='fb ok';fb.textContent=pick(['أحسنت! ★','ممتاز! ★','رائع يا بطل! ★','بارك الله فيك! ★']);
   document.querySelectorAll('.ch button').forEach(function(x){x.disabled=true});setTimeout(next,900)}
  else{b.className+=' no';b.disabled=true;beep(0);if(!tried){tried=true;Q.res[Q.n]=0}fb.className='fb no';fb.textContent='حاول مرّة أخرى 💪'}}})}
function next(){Q.n++;if(Q.n<Q.qs.length)ask();else result()}
function result(){view='result';var s=YEAR.subjects[Q.i],key=s.k+Q.j,st=Q.ok>=9?3:Q.ok>=7?2:Q.ok>=5?1:0;
 if(st>(S.best[key]||0))S.best[key]=st;
 var nb=null;BADGES.forEach(function(b){if(S.stars>=b[0]&&S.badges.indexOf(b[1])<0){S.badges.push(b[1]);nb=b[1]}});save();
 var msg=st===3?'ممتاز!':st===2?'أحسنت!':st===1?'جيّد، واصل!':'لا بأس، نحاول من جديد!';
 $('<div class="scr"><div class="res">'+mascot(st?'':'sad')+'<h1>'+msg+'</h1><div class="s3">'+'★★★'.slice(0,st)+'<span class="e">'+'★★★'.slice(st)+'</span></div><p style="margin:0;font-size:21px">'+Q.ok+' إجابات صحيحة من '+Q.qs.length+'</p>'+
 (nb?'<div class="badge">🏅 وسام جديد: '+nb+'</div>':'')+
 '<div class="btns"><button class="p" id="ag">أعيد الدّرس</button><button id="nx">الدّرس التّالي</button><button id="hm">القائمة</button></div></div></div>');
 if(st)beep(1);
 document.getElementById('ag').onclick=function(){quiz(Q.i,Q.j)};
 document.getElementById('hm').onclick=function(){subject(Q.i)};
 var n=Q.j+1,nx=document.getElementById('nx');if(n>=s.L.length||(!owns(s.k)&&n>=YEAR.free))nx.hidden=true;else nx.onclick=function(){quiz(Q.i,n)}}

function badges(){view='badges';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">→</button><h2>أوسمتي</h2><span class="pill">★ '+S.stars+'</span></div><div class="pad" style="text-align:center">'+mascot()+'</div>'+
 '<div class="card"><div class="bdg">'+BADGES.map(function(b){var on=S.stars>=b[0];return '<span class="'+(on?'':'off')+'">'+(on?'🏅 ':'🔒 ')+b[1]+' · '+b[0]+' ★</span>'}).join('')+'</div></div>'+
 YEAR.subjects.map(function(s){return '<div class="card"><h3 style="color:'+s.c+'">'+s.t+'</h3>'+s.L.map(function(l,j){var b=S.best[s.k+j]||0;return '<div class="row"><span>'+l.t+'</span><span style="color:#e0a300">'+'★★★'.slice(0,b)+'<span style="opacity:.25">'+'★★★'.slice(b)+'</span></span></div>'}).join('')+'</div>'}).join('')+'</div>');
 document.getElementById('bk').onclick=home}

/* بوّابة الأولياء : سؤال حساب بسيط لا يعرفه الطفل الصّغير */
function gate(){view='gate';var a=R(6,9),b=R(6,9),ans=a*b,opts=shuf([ans,ans+a,ans-b,ans+1,ans-2,ans+10]).slice(0,5);if(opts.indexOf(ans)<0)opts[0]=ans;opts=shuf(opts.concat([ans+b])).slice(0,6);if(opts.indexOf(ans)<0)opts[R(0,5)]=ans;
 $('<div class="scr"><div class="top"><button class="ib" id="bk">→</button><h2>ركن الأولياء</h2></div><div class="card" style="margin-top:16px"><h3>للأولياء فقط</h3><p class="small">أجيبوا عن السّؤال للدّخول:</p><div class="big">'+a+' × '+b+' = ?</div><div class="gate">'+opts.map(function(o){return '<button>'+o+'</button>'}).join('')+'</div></div></div>');
 document.getElementById('bk').onclick=home;
 document.querySelectorAll('.gate button').forEach(function(x){x.onclick=function(){if(+x.textContent===ans)parents();else{toast('إجابة خاطئة');home()}}})}

function parents(){view='parents';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">→</button><h2>ركن الأولياء</h2></div><div style="height:14px"></div>'+
 '<div class="card"><h3>اسم الطّفل</h3><input id="nm" style="direction:rtl;font-family:Hafs,Amiri,serif;letter-spacing:0;text-transform:none" maxlength="20" placeholder="الاسم" value="'+esc(S.name||'')+'"><button class="btn" id="svn">حفظ</button></div>'+
 '<div class="card"><h3>تفعيل الموادّ</h3><p class="small" style="margin:0 0 6px">أرسلوا رمز هذا الهاتف إلى Najmi Kids بعد الدّفع، وستصلكم رموز التّفعيل.</p><div class="code" id="dv">'+DEV+'</div>'+
 '<button class="btn y" id="sh">إرسال رمز الهاتف عبر واتساب</button>'+
 '<div style="margin-top:14px"><input id="cd" maxlength="9" placeholder="XXXX-XXXX" autocomplete="off"><button class="btn" id="ok">تفعيل</button></div></div>'+
 '<div class="card"><h3>الموادّ المفعّلة</h3>'+(S.codes[YEAR.id+'-ALL']?'<div class="row"><span>الحزمة الكاملة — '+YEAR.title+'</span><span class="ok-t">مفعّلة ✓</span></div>':'')+
 YEAR.subjects.map(function(s){return '<div class="row"><span>'+s.t+'</span>'+(owns(s.k)?'<span class="ok-t">مفعّلة ✓</span>':'<span class="no-t">تجربة (درسان)</span>')+'</div>'}).join('')+'</div>'+
 '<div class="card"><h3>تقدّم الطّفل</h3><div class="row"><span>مجموع النّجوم</span><b>'+S.stars+' ★</b></div>'+
 YEAR.subjects.map(function(s){var d=0,w=[];s.L.forEach(function(l,j){var b=S.best[s.k+j];if(b)d++;if(b!=null&&b<2)w.push(l.t)});
  return '<div class="row"><span>'+s.t+'</span><span>'+d+' / '+s.L.length+' درس</span></div>'+(w.length?'<p class="small" style="margin:2px 0 8px">يحتاج مراجعة: '+w.map(esc).join('، ')+'</p>':'')}).join('')+'</div>'+
 '<p class="small" style="text-align:center;padding:0 16px 20px">Najmi Kids · '+YEAR.id+' · v'+(window.APPV||'1.0')+'</p></div>');
 document.getElementById('bk').onclick=home;
 document.getElementById('svn').onclick=function(){S.name=document.getElementById('nm').value.trim().slice(0,20);save();toast('تمّ الحفظ')};
 document.getElementById('sh').onclick=function(){var t='السّلام عليكم، أريد تفعيل Najmi Kids '+YEAR.id+'. رمز الهاتف: '+DEV;try{if(A.openUrl){A.openUrl('https://wa.me/?text='+encodeURIComponent(t));return}}catch(e){}toast('رمز الهاتف: '+DEV)};
 var cd=document.getElementById('cd');cd.oninput=function(){var v=cd.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);cd.value=v.length>4?v.slice(0,4)+'-'+v.slice(4):v};
 document.getElementById('ok').onclick=function(){var p=tryCode(cd.value);if(!p){toast('الرّمز غير صحيح. تأكّدوا منه.');return}
  toast(p==='ALL'?'تمّ تفعيل الحزمة الكاملة ✓':'تمّ تفعيل '+YEAR.subjects.filter(function(s){return s.k===p})[0].t+' ✓');beep(1);parents()}}

/* زرّ الرّجوع في أندرويد */
window.appBack=function(){if(view==='home'){if(Date.now()-(window._bk||0)<2000)return 'exit';window._bk=Date.now();toast('اضغط مرّة أخرى للخروج');return 'stay'}
 if(view==='quiz'||view==='result'){subject(Q.i);return 'stay'}home();return 'stay'};
window.NAJMI={actCode:actCode,dev:function(){return DEV}};
home();
})();
