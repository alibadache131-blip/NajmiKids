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
