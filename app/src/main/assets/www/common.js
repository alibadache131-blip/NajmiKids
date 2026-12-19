/* نجمي — أدوات مشتركة بين كلّ السّنوات */
var R=function(a,b){return a+Math.floor(Math.random()*(b-a+1))};
var pick=function(a){return a[Math.floor(Math.random()*a.length)]};
var shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
/* سؤال اختيار من متعدّد : الجواب + بدائل مختلفة */
function mc(o,ans,wrong){var s=[String(ans)];for(var i=0;i<wrong.length&&s.length<(o.n||3);i++){var w=String(wrong[i]);if(s.indexOf(w)<0)s.push(w)}o.ch=shuf(s);o.a=String(ans);return o}
function numWrong(n,max){var c=[n+1,n-1,n+10,n-10,n+2,n-2,n+100,n-100,n+R(3,9)];var t=String(n);if(t.length>1){var r=t.split('').reverse().join('');if(r!==t&&r[0]!=='0')c.unshift(+r)}return shuf(c.filter(function(x){return x>=0&&x<=(max||10000)&&x!==n}))}

/* رسوم مشتركة */
var THINGS=['🍎','⭐','🐟','🌸','⚽','🐤','🍊','🚗','🎈','🐞'];
var NAMES={'🍎':'التفّاحات','⭐':'النجوم','🐟':'الأسماك','🌸':'الأزهار','⚽':'الكرات','🐤':'الصيصان','🍊':'البرتقالات','🚗':'السيّارات','🎈':'البالونات','🐞':'الخنافس'};
function shapeSvg(k){var c='#2b3bd6',s={
 'مربّع':'<rect x="30" y="30" width="120" height="120" rx="4" fill="'+c+'"/>',
 'مستطيل':'<rect x="10" y="50" width="160" height="80" rx="4" fill="#1fb58a"/>',
 'مثلّث':'<path d="M90 20L165 155H15z" fill="#ff5c7a"/>',
 'دائرة':'<circle cx="90" cy="90" r="70" fill="#ffc42e"/>'}[k];
 return '<svg viewBox="0 0 180 180">'+s+'</svg>'}
function clockSvg(h,m){var ah=((h%12)+m/60)*30,am=m*6,t='';
 for(var i=1;i<=12;i++){var a=i*30*Math.PI/180;t+='<text x="'+(90+64*Math.sin(a))+'" y="'+(97-64*Math.cos(a))+'" text-anchor="middle" font-size="18" font-family="Alegreya,serif" fill="#1b1f4b">'+i+'</text>'}
 return '<svg viewBox="0 0 180 180" direction="ltr"><circle cx="90" cy="90" r="84" fill="#fff" stroke="#2b3bd6" stroke-width="7"/>'+t+
 '<line x1="90" y1="90" x2="90" y2="48" stroke="#1b1f4b" stroke-width="7" stroke-linecap="round" transform="rotate('+ah+' 90 90)"/>'+
 '<line x1="90" y1="90" x2="90" y2="30" stroke="#ff5c7a" stroke-width="4" stroke-linecap="round" transform="rotate('+am+' 90 90)"/><circle cx="90" cy="90" r="6" fill="#1b1f4b"/></svg>'}
function hourTxt(h,m){return 'السّاعة '+h+(m===30?' والنّصف':m===15?' والرّبع':m===45?' إلّا ربعًا':'')}

/* صور وحروف */
var PICS=[['☀️','شمس','ش'],['🏠','بيت','ب'],['🍎','تفّاحة','ت'],['🐟','سمكة','س'],['🐱','قطّة','ق'],['🐶','كلب','ك'],['🌹','وردة','و'],['📖','كتاب','ك'],['✏️','قلم','ق'],['🚪','باب','ب'],['🐫','جمل','ج'],['🐘','فيل','ف'],['🦁','أسد','أ'],['🍌','موزة','م'],['🌳','شجرة','ش'],['🐝','نحلة','ن'],['🐴','حصان','ح'],['🐓','ديك','د'],['🦆','بطّة','ب'],['🦒','زرافة','ز'],['🐑','خروف','خ'],['✈️','طائرة','ط'],['🚗','سيّارة','س'],['🔑','مفتاح','م'],['⭐','نجمة','ن'],['☁️','غيمة','غ'],['🦊','ثعلب','ث'],['✉️','ظرف','ظ'],['🐸','ضفدع','ض'],['🚀','صاروخ','ص'],['📱','هاتف','هـ'],['🍇','عنب','ع'],['🌙','قمر','ق'],['🥛','حليب','ح'],['🐔','دجاجة','د'],['🥕','جزرة','ج'],['🐢','سلحفاة','س'],['👁️','عين','ع'],['🍋','ليمون','ل'],['🌴','نخلة','ن'],['🍉','بطّيخة','ب'],['🪁','طائرة ورقيّة','ط'],['🎒','محفظة','م'],['🪑','كرسيّ','ك'],['🛏️','سرير','س'],['🧸','دبّ','د'],['🔔','جرس','ج'],['🥄','ملعقة','م'],['🚲','درّاجة','د'],['⛵','قارب','ق'],['🧦','جورب','ج'],['🥚','بيضة','ب'],['🦋','فراشة','ف'],['🍯','عسل','ع'],['🧀','جبن','ج'],['🌵','صبّار','ص'],['🪵','خشب','خ'],['🫖','إبريق','إ']];
var LET='أبتثجحخدذرزسشصضطظعغفقكلمنهـوي'.replace('هـ','ه').split('').concat(['هـ']);

/* سور القرآن الكريم (النصّ برواية ورش في quran.js) */
function suraGen(name){return function(){var v=SURAS[name],k=R(0,2);
  var ok=[];for(var x=0;x<v.length-1;x++)if(v.indexOf(v[x])===v.lastIndexOf(v[x]))ok.push(x);
  if(k===0&&ok.length){var i=pick(ok),o=shuf(v.filter(function(x,j){return j!==i+1&&j!==i&&x!==v[i+1]}));var q=mc({ask:'ما الآية التي تأتي بعد؟',qv:v[i]},v[i+1],o.length?o:[v[0]]);q.qf=1;q.one=1;return q}
  var ws=[],vi;for(var t=0;t<20&&ws.length<2;t++){vi=R(0,v.length-1);ws=v[vi].split(' ')}
  if(ws.length<2){vi=v.length-1;ws=v[vi].split(' ')}
  var wi=R(0,ws.length-1),ans=ws[wi],pool=[];v.forEach(function(x){x.split(' ').forEach(function(w){var t=ws.slice();t[wi]=w;if(w!==ans&&pool.indexOf(w)<0&&v.indexOf(t.join(' '))<0)pool.push(w)})});
  var shown=ws.slice();shown[wi]='......';var q2=mc({ask:'أكمل الآية الكريمة',qv:shown.join(' ')},ans,shuf(pool));q2.qf=1;return q2}}
function isBank(l){var x=pick(l);return mc({ask:x[0]},x[1],x[2])}

/* بنك أسئلة عامّ : [السّؤال، الجواب، [بدائل]، (تعليمة اختياريّة)] — «___» = فراغ يُملأ */
function bq(l,fillAsk){return function(){var x=pick(l),fill=x[0].indexOf('___')>=0;
 var o=fill?{ask:x[3]||fillAsk||'اختر الكلمة المناسبة',bigAr:x[0]}:{ask:x[0]};if(x[2].length>2)o.n=Math.min(4,x[2].length+1);return mc(o,x[1],x[2])}}
/* أدوات حساب للسّنوات 3 إلى 5 */
function sp(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function opQ(a,op,b,res,extra){return mc({ask:'احسب',big:sp(a)+' '+op+' '+sp(b)+' = ؟',lt:1},sp(res),(extra||[]).concat(numWrong(res,1e9)).map(sp))}
function dec(x,d){return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace('.',',')}
function fracSvg(n,d){var w=200/d,s='';for(var i=0;i<d;i++)s+='<rect x="'+(i*w+2)+'" y="40" width="'+(w-4)+'" height="60" rx="6" fill="'+(i<n?'#ff5c7a':'#eef0fb')+'" stroke="#1b1f4b" stroke-width="2"/>';return '<svg viewBox="0 0 204 140" direction="ltr">'+s+'</svg>'}
/* رسومات أصليّة (من صنعنا) : إطار العدّ، خطّ الأعداد، النّقود */
function tenFrameSvg(n){n=Math.max(0,Math.min(20,n));var s='';for(var i=0;i<20;i++){var x=(i%10)*20+5,y=Math.floor(i/10)*20+5;s+='<rect x="'+x+'" y="'+y+'" width="16" height="16" rx="3" fill="#fff" stroke="#c7cbe8" stroke-width="1.5"/>';if(i<n)s+='<circle cx="'+(x+8)+'" cy="'+(y+8)+'" r="6" fill="#ff5c7a"/>'}return '<svg viewBox="0 0 205 45" direction="ltr">'+s+'</svg>'}
function numLineSvg(a,b,mark){var w=270,n=Math.max(1,b-a),s='<line x1="12" y1="42" x2="'+(w-12)+'" y2="42" stroke="#1b1f4b" stroke-width="3"/>';for(var i=0;i<=n;i++){var x=12+(w-24)*i/n,v=a+i,hl=v===mark;s+='<line x1="'+x+'" y1="35" x2="'+x+'" y2="49" stroke="#1b1f4b" stroke-width="2"/>';if(v===mark)s+='<circle cx="'+x+'" cy="42" r="7" fill="#ff5c7a"/>';s+='<text x="'+x+'" y="24" text-anchor="middle" font-size="13" font-family="Alegreya,serif" fill="'+(hl?'#ff5c7a':'#1b1f4b')+'">'+(v===mark?'؟':v)+'</text>'}return '<svg viewBox="0 0 '+w+' 58" direction="ltr">'+s+'</svg>'}
function coinsSvg(list){var s='',x=26;list.forEach(function(v){s+='<circle cx="'+x+'" cy="36" r="23" fill="#ffc42e" stroke="#e0a800" stroke-width="3"/><text x="'+x+'" y="34" text-anchor="middle" font-size="15" font-weight="700" font-family="Alegreya,serif" fill="#1b1f4b">'+v+'</text><text x="'+x+'" y="48" text-anchor="middle" font-size="9" font-family="Alegreya,serif" fill="#1b1f4b">دج</text>';x+=54});return '<svg viewBox="0 0 '+x+' 72" direction="ltr">'+s+'</svg>'}

/* ====== بناء الدّروس وفق المخطّطات السّنويّة الوزاريّة ======
   f = الفصل الدّراسيّ (1، 2، 3) — يُستعمل في نماذج الاختبارات
   o = رقم الدّرس القديم (النّسخة 2.4) — لنقل نجوم الطّفل دون ضياع */
function keep(a,i,f,t,d){var x=a[i];x.o=i;x.f=f;if(t)x.t=t;if(d)x.d=d;return x}
function LB(f,t,d,list,o,fill){var x={f:f,t:t,d:d,g:bq(list,fill)};if(o!=null)x.o=o;return x}
function LG(f,t,d,g,o){var x={f:f,t:t,d:d,g:g};if(o!=null)x.o=o;return x}
function LS(f,name,o){return LG(f,'سورة '+name,'نحفظ ونكمل',suraGen(name),o)}
function ne(a,l){return l.filter(function(x){return String(x)!==String(a)})}
/* رسومات هندسيّة أصليّة */
function svgBox(w,h,s){return '<svg viewBox="0 0 '+w+' '+h+'" direction="ltr">'+s+'</svg>'}
var INK='stroke="#1b1f4b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
function solidSvg(k){var s={
 'مكعّب':'<path d="M40 60h80v80H40z" fill="#9aa6ff" '+INK+'/><path d="M40 60l30-30h80l-30 30z" fill="#c9d0ff" '+INK+'/><path d="M120 60l30-30v80l-30 30z" fill="#6f7ef0" '+INK+'/>',
 'متوازي مستطيلات':'<path d="M15 75h115v55H15z" fill="#8fe0c4" '+INK+'/><path d="M15 75l28-28h115l-28 28z" fill="#c5f2e2" '+INK+'/><path d="M130 75l28-28v55l-28 28z" fill="#4fbf98" '+INK+'/>',
 'كرة':'<circle cx="90" cy="90" r="62" fill="#ffc42e" '+INK+'/><ellipse cx="90" cy="90" rx="62" ry="17" fill="none" stroke="#1b1f4b" stroke-width="2" stroke-dasharray="5 5"/><circle cx="68" cy="62" r="10" fill="#fff" opacity=".6"/>',
 'أسطوانة':'<path d="M45 45v90a45 16 0 0 0 90 0V45" fill="#ff9db0" '+INK+'/><ellipse cx="90" cy="45" rx="45" ry="16" fill="#ffd0d9" '+INK+'/>',
 'مخروط':'<path d="M90 20L35 135a55 18 0 0 0 110 0z" fill="#d7b8ff" '+INK+'/>',
 'هرم':'<path d="M85 22L25 130h85z" fill="#ffcf9e" '+INK+'/><path d="M85 22l25 108 40-28z" fill="#f2a65a" '+INK+'/>'}[k];return svgBox(180,170,s)}
function linesSvg(k){var s=k==='متوازيان'?'<path d="M20 120L140 30M50 145L170 55" '+INK+' fill="none"/>':k==='متعامدان'?'<path d="M15 85H165M90 15V155" '+INK+' fill="none"/><path d="M90 69h16v16" fill="none" stroke="#ff5c7a" stroke-width="3"/>':'<path d="M20 110L165 65M60 20L110 150" '+INK+' fill="none"/>';return svgBox(185,165,s)}
function angleSvg(k){var e={'حادّة':[140,50],'قائمة':[40,20],'منفرجة':[5,45]}[k];
 return svgBox(180,160,'<path d="M'+e[0]+' '+e[1]+'L'+(k==='منفرجة'?70:40)+' 130H165" fill="none" '+INK+'/>'+(k==='قائمة'?'<path d="M40 112h18v18" fill="none" stroke="#ff5c7a" stroke-width="3"/>':'<circle cx="'+(k==='منفرجة'?70:40)+'" cy="130" r="5" fill="#ff5c7a"/>'))}
function triSvg(k){var p={'متقايس الأضلاع':'90 20 155 133 25 133','متساوي السّاقين':'90 15 130 140 50 140','قائم':'40 25 150 140 40 140'}[k],m='';
 if(k==='متقايس الأضلاع')m='<path d="M52 72l11 6M117 78l11-6M90 127v12" stroke="#ff5c7a" stroke-width="3"/>';
 if(k==='متساوي السّاقين')m='<path d="M64 75l11 4M105 79l11-4" stroke="#ff5c7a" stroke-width="3"/>';
 if(k==='قائم')m='<path d="M40 122h18v18" fill="none" stroke="#ff5c7a" stroke-width="3"/>';
 return svgBox(180,160,'<polygon points="'+p+'" fill="#e1e5ff" '+INK+'/>'+m)}
function quadSvg(k){var p={'مربّع':'40 25 150 25 150 135 40 135','مستطيل':'15 45 170 45 170 120 15 120','معيّن':'92 12 150 82 92 152 34 82','متوازي أضلاع':'50 40 175 40 135 125 10 125'}[k];return svgBox(185,165,'<polygon points="'+p+'" fill="#d6f5ea" '+INK+'/>')}
function circleSvg(k){var l={'نصف القطر':'<path d="M90 85H150" stroke="#ff5c7a" stroke-width="5"/>','القطر':'<path d="M30 85H150" stroke="#ff5c7a" stroke-width="5"/>','المركز':''}[k];return svgBox(180,170,'<circle cx="90" cy="85" r="60" fill="#fff6dd" '+INK+'/>'+l+'<circle cx="90" cy="85" r="6" fill="'+(k==='المركز'?'#ff5c7a':'#1b1f4b')+'"/>')}
/* [شكل، الخطّ، هل هو محور تناظر؟] */
var SYMS=[['<rect x="20" y="45" width="140" height="80"','M90 20V150',1],['<rect x="20" y="45" width="140" height="80"','M20 45L160 125',0],['<rect x="40" y="35" width="100" height="100"','M25 20L155 150',1],['<polygon points="90 25 145 140 35 140"','M90 10V155',1],['<polygon points="40 25 150 140 40 140"','M90 10V155',0],['<polygon points="55 45 170 45 125 125 10 125"','M90 15V155',0],['<circle cx="90" cy="85" r="58"','M15 85H165',1],['<polygon points="90 15 150 85 90 155 30 85"','M90 5V165',1],['<rect x="20" y="45" width="140" height="80"','M60 20V150',0],['<path d="M90 140C20 90 35 30 90 60C145 30 160 90 90 140z"','M90 20V155',1]];
function symQ(){var x=pick(SYMS);return {ask:'هل الخطّ الأحمر المنقّط محور تناظر للشّكل؟',svg:svgBox(180,170,x[0]+' fill="#e1e5ff" '+INK+'/><path d="'+x[1]+'" stroke="#ff5c7a" stroke-width="4" stroke-dasharray="8 7"/>'),ch:['نعم','لا'],a:x[2]?'نعم':'لا'}}
function chartSvg(l,v){var m=Math.max.apply(null,v),w=250,s='<path d="M26 12V132H'+(w-4)+'" fill="none" stroke="#1b1f4b" stroke-width="2"/>',c=['#ff5c7a','#2b3bd6','#1fb58a','#ffc42e'];
 v.forEach(function(x,i){var h=100*x/m,xx=42+i*52;s+='<rect x="'+xx+'" y="'+(131-h)+'" width="34" height="'+h+'" rx="4" fill="'+c[i%4]+'"/><text x="'+(xx+17)+'" y="'+(126-h)+'" text-anchor="middle" font-size="14" font-weight="700" font-family="Alegreya,serif" fill="#1b1f4b">'+x+'</text><text x="'+(xx+17)+'" y="150" text-anchor="middle" font-size="14" font-family="Amiri,serif" fill="#1b1f4b">'+l[i]+'</text>'});return svgBox(w,158,s).replace('<svg ','<svg style="width:320px;max-width:100%;height:auto" ')}
function dz(x,d){return dec(x,d).replace(/,0+$/,'')}
function tableHtml(rows){return '<table dir="rtl" style="border-collapse:collapse;margin:auto;font-size:20px;line-height:1.5">'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td style="border:2px solid #1b1f4b;padding:4px 10px;'+(i===0?'background:#e1e5ff;font-weight:700':'')+'">'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
/* قراءة مخطّط أو جدول */
function dataQ(min,max,step){var T=pick([['الكتب المقروءة',['أنس','مريم','يوسف','سارة']],['الأشجار المغروسة',['الأحد','الاثنين','الثّلاثاء','الأربعاء']],['النّقاط المحصّل عليها',['الفوج أ','الفوج ب','الفوج ج','الفوج د']]]),v=[],x;
 while(v.length<4){x=R(min,max)*(step||1);if(v.indexOf(x)<0)v.push(x)}
 var svg=chartSvg(T[1],v),i=R(0,3),j=(i+R(1,3))%4,k=R(0,4),L=T[1],mx=v.indexOf(Math.max.apply(null,v)),mn=v.indexOf(Math.min.apply(null,v)),q='المخطّط يمثّل: '+T[0]+'. ';
 if(k===0)return mc({ask:q+'ما العدد المقابل لـ «'+L[i]+'»؟',svg:svg,lt:1},v[i],ne(v[i],v));
 if(k===1)return mc({ask:q+'من صاحب أكبر عدد؟',svg:svg},L[mx],ne(L[mx],L));
 if(k===2)return mc({ask:q+'من صاحب أصغر عدد؟',svg:svg},L[mn],ne(L[mn],L));
 if(k===3){var s=v[i]+v[j];return mc({ask:q+'ما مجموع «'+L[i]+'» و«'+L[j]+'»؟',svg:svg,lt:1},s,ne(s,[s+(step||1),s-(step||1),v[i]]))}
 var a=Math.abs(v[i]-v[j]);return mc({ask:q+'ما الفرق بين «'+L[i]+'» و«'+L[j]+'»؟',svg:svg,lt:1},a,ne(a,[a+(step||1),v[i]+v[j],v[i],a+2*(step||1)]))}
/* مساحة شكل على مرصوفة (وحدة القياس: مربّع) */
function gridAreaQ(){var n=R(5,16),c={},l=[[2,2]],s='',t=0;c['2,2']=1;while(l.length<n&&t++<400){var p=pick(l),d=pick([[0,1],[1,0],[0,-1],[-1,0]]),x=p[0]+d[0],y=p[1]+d[1];if(x<0||y<0||x>5||y>4||c[x+','+y])continue;c[x+','+y]=1;l.push([x,y])}
 for(var i=0;i<6;i++)for(var j=0;j<5;j++)s+='<rect x="'+(i*30+3)+'" y="'+(j*30+3)+'" width="30" height="30" fill="'+(c[i+','+j]?'#ff9db0':'#fff')+'" stroke="#8a90c0" stroke-width="1.5"/>';
 n=l.length;return mc({ask:'ما مساحة الشّكل الملوّن؟ (وحدة القياس: مربّع واحد)',svg:svgBox(186,156,s),lt:1},n,[n+1,n-1,n+2])}
