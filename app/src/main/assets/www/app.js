/* نجمي — Najmi Kids : الواجهة (مشتركة بين كلّ السّنوات) */
(function(){
/* رقم واتساب البائع: يُفتح مباشرة عند الضّغط على «إرسال الرّمز». لتغييره لاحقًا، عدّل السّطرين التّاليين فقط. */
var SELLER_WA='213557401836';   /* صيغة دوليّة بدون + ولا أصفار البداية (للرّابط wa.me) */
var SELLER_TEL='0557401836';    /* الصّيغة المحليّة المعروضة للعميل */
/* روابط التّنزيل: «latest» يعطي دائمًا آخر نسخة من كلّ تطبيق */
var REPO='alibadache131-blip/NajmiKids';
var SITE='https://alibadache131-blip.github.io/NajmiKids';
function dlUrl(id){return 'https://github.com/'+REPO+'/releases/latest/download/NajmiKids-'+id+'.apk'}
function openExt(u){try{if(A.openUrl){A.openUrl(u);return}}catch(e){}try{window.open(u,'_blank')}catch(e){}}
var KEY='najmi_'+YEAR.id,S;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
/* مشترك للجهاز كلّه: الرّموز المفعّلة واللّغة ووتيرة التّحدّي ورمز الأولياء */
S.codes=S.codes||{};S.lang=S.lang||'ar';S.speed=S.speed||'slow';
/* حقول التّقدّم الخاصّة بكلّ طفل (تُحفظ داخل ملفّه) */
var LIVE=['stars','best','badges','log','att','ch','ex','gc','gt'];
function defLive(){S.stars=S.stars||0;S.best=S.best||{};S.badges=S.badges||[];S.log=S.log||{};S.att=S.att||{};S.ch=S.ch||{};S.ex=S.ex||{};S.gc=S.gc||0;S.gt=S.gt||0}
defLive();
function snapshot(){var p=S.profiles&&S.profiles[S.active];if(!p)return;p.name=S.name||'';var d=p.data||(p.data={});LIVE.forEach(function(k){d[k]=S[k]})}
function loadLive(i){S.active=i;var p=S.profiles[i],d=p.data||{};S.name=p.name||'';LIVE.forEach(function(k){S[k]=d[k]});defLive();save()}
/* ترحيل: عند أوّل تشغيل بعد التّحديث، نحوّل التّقدّم القديم إلى ملفّ طفل أوّل */
if(!S.profiles||!S.profiles.length){S.profiles=[{id:'p'+Date.now(),name:S.name||'',avatar:0,pic:null,data:{}}];S.active=0;var d0=S.profiles[0].data;LIVE.forEach(function(k){d0[k]=S[k]})}
if(S.active==null||S.active>=S.profiles.length)S.active=0;
/* ترحيل المحتوى (2.5) : رُتّبت الدّروس حسب المخطّطات الوزاريّة، فننقل نجوم كلّ طفل من الرّقم القديم (o) إلى الجديد */
if((S.cv||1)<2){S.profiles.forEach(function(p){var d=p.data||(p.data={}),b=d.best||{},n={};
 YEAR.subjects.forEach(function(s){var re=s.L.some(function(l){return l.f});s.L.forEach(function(l,j){var o=re?l.o:j;if(o!=null&&b[s.k+o]!=null)n[s.k+j]=b[s.k+o]})});d.best=n});S.cv=2}
function save(){try{snapshot();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
loadLive(S.active);
/* صور الأفاتار وصور قفل الأطفال */
var AVA=['🦁','🐯','🐸','🦊','🐱','🐼','🐰','🐥','🦄','🐧','🐢','🐠'];
var PICIMG=['🌸','🎈','🏰','🚲','⭐','🍎','🐱','⚽','🌙','🚗','🐟','🌳'];
/* ====== العروض والأسعار (مكان واحد لتعديلها) ====== */
var CUR='DA';
var LEVELS=[{id:'1AP',ar:'السّنة الأولى',fr:'1re année',price:1500},{id:'2AP',ar:'السّنة الثّانية',fr:'2e année',price:1500},{id:'3AP',ar:'السّنة الثّالثة',fr:'3e année',price:2900},{id:'4AP',ar:'السّنة الرّابعة',fr:'4e année',price:3900},{id:'5AP',ar:'السّنة الخامسة',fr:'5e année',price:4500}];
var PACKS=[{ar:'باقة سنتين (حسب اختياركم)',fr:'Pack 2 niveaux au choix',arS:'تخفيض 15٪',frS:'\u2212 15\u00a0%'},{ar:'باقة 3 سنوات فأكثر',fr:'Pack 3 niveaux et +',arS:'تخفيض 20٪',frS:'\u2212 20\u00a0%'},{ar:'كامل المرحلة الابتدائيّة (5 سنوات)',fr:'Toute la primaire (1→5\u00a0AP)',arS:'تخفيض 30٪',frS:'\u2212 30\u00a0%'}];
var _M=['M','الرّياضيّات','Mathématiques'],_A=['A','اللّغة العربيّة','Langue arabe'],_I=['I','التّربية الإسلاميّة','Éducation islamique'],_F=['F','اللّغة الفرنسيّة','Français'],_E=['E','اللّغة الإنجليزيّة','Anglais'],_S3=['S','التّربية العلميّة والمدنيّة','Sciences et éduc. civique'],_S=['S','التّربية العلميّة','Sciences'],_H=['H','التّاريخ والجغرافيا والتّربية المدنيّة','Histoire-géo et éduc. civique'];
var SUBS={'1AP':[_M,_A,_I],'2AP':[_M,_A,_I],'3AP':[_M,_A,_I,_F,_E,_S3],'4AP':[_M,_A,_I,_F,_E,_H,_S],'5AP':[_M,_A,_I,_F,_E,_H,_S]};
function chalSecs(){return Math.round(YEAR.chal*({slow:1.6,normal:1,fast:.75}[S.speed]||1.6))}
var offersFrom='home';
/* 🛒 صفحة الطّلب: رمز الهاتف والسّنة والمادّة مملوءة مسبقًا. الرّابط الوسيط commander.html في موقعنا يحوّل إلى المنصّة */
function cmdUrl(y,p){return SITE.replace(/\/+$/,'')+'/commander.html?dev='+encodeURIComponent(DEV)+'&y='+encodeURIComponent(y||YEAR.id)+(p?'&p='+p:'')+'&lang='+(isFr()?'fr':'ar')}
function commander(y,p){try{if(A.openUrl){A.openUrl(cmdUrl(y,p));return true}}catch(e){}toast(T('devCode')+DEV+' — '+SELLER_TEL);return false}
/* «عروضنا»: مباشرة إلى صفحة الطّلب */
function goOffers(from){if(A.openUrl)commander();else offers(from)}
var A=window.Android||{};
var TM=null,RAF=null;
function stopTimers(){if(TM){clearInterval(TM);TM=null}if(RAF){cancelAnimationFrame(RAF);RAF=null}}
var $=function(h){stopTimers();document.getElementById('app').innerHTML=h;window.scrollTo(0,0)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var byId=function(i){return document.getElementById(i)};

/* ---------- اللّغة : عربية / فرنسية ---------- */
var TXT={
ar:{hello:'مرحبًا يا بطل!',helloN:function(n){return 'مرحبًا '+n+'!'},star:'نجمة',trial:'تجربة',lessons:'درسًا',badgesBtn:'🏅 أوسمتي',parents:'ركن الأولياء',lang:'Français',
 chalHome:'⚡ تحدّي السّرعة في الرّياضيّات',chalSub:'أجب بسرعة قبل نهاية الوقت!',game:function(n){return '🎮 لعبة الاستراحة ('+n+')'},
 restTitle:'🔒 باقي الدّروس',restTxt:'الدّرسان الأوّلان مجّانيّان. لفتح كلّ الدّروس، اطلب من وليّك رمز التّفعيل.',locked:'هذا الدّرس مقفل. اطلب رمز التّفعيل من وليّك.',
 chal:'⚡ تحدّي السّرعة',chalD:function(s){return s+' ثانية · أفضل نتيجة: '},exams:'📝 نماذج الاختبارات',examsD:'اختبار كلّ فصل مع الوقت',
 good:['أحسنت! ★','ممتاز! ★','رائع يا بطل! ★','بارك الله فيك! ★'],retry:'حاول مرّة أخرى 💪',
 r3:'ممتاز!',r2:'أحسنت!',r1:'جيّد، واصل!',r0:'لا بأس، نحاول من جديد!',okOf:function(a,b){return a+' إجابات صحيحة من '+b},newBadge:'🏅 وسام جديد: ',
 again:'أعيد الدّرس',next:'الدّرس التّالي',menu:'القائمة',home:'الرّئيسيّة',playGame:'🎮 لعبة الاستراحة (دقيقتان)',gotGame:'🎮 ربحت لعبة استراحة!',
 myBadges:'أوسمتي',parentsOnly:'للأولياء فقط',gateQ:'أجيبوا عن السّؤال للدّخول:',wrongAns:'إجابة خاطئة',
 childName:'اسم الطّفل',namePh:'الاسم',saveB:'حفظ',saved:'تمّ الحفظ',activ:'تفعيل الموادّ',orderCode:'اطلبوا رمز التّفعيل',activTxt:'اضغطوا الزّرّ: تُفتح صفحة الطّلب ورمز هاتفكم مملوء فيها. بعد تأكيد الدّفع، الصقوا رمز التّفعيل هنا.',
 sendWa:'مساعدة عبر واتساب',activate:'تفعيل',activated:'الموادّ المفعّلة',fullPack:'الحزمة الكاملة',on:'مفعّلة ✓',off:'تجربة (درسان)',
 badCode:'الرّمز غير صحيح. الصقوه كاملًا كما وصلكم.',codePh:'الصقوا رمز التّفعيل هنا',packOk:'تمّ تفعيل الحزمة الكاملة ✓',subjOk:function(t){return 'تمّ تفعيل '+t+' ✓'},
 waMsg:function(y,d){return 'السّلام عليكم، أريد تفعيل Najmi Kids '+y+'. رمز الهاتف: '+d},devCode:'رمز الهاتف: ',
 statsBtn:'📊 إحصائيّات الطّفل',stats:'إحصائيّات الطّفل',sum:'ملخّص',stars:'مجموع النّجوم',answered:'أسئلة مجابة',rate:'نسبة النّجاح',time:'وقت التّعلّم',days:'أيّام النّشاط',
 week:'نشاط آخر 7 أيّام (عدد الأسئلة)',done:'دروس منجزة',review:'يحتاج مراجعة: ',bestChal:'أفضل تحدٍّ',examG:'الاختبارات',noData:'لا توجد بيانات بعد. ابدأ أوّل درس!',min:'د',
 exitApp:'اضغط مرّة أخرى للخروج',chalGo:'ابدأ التّحدّي',chalRules:function(s){return 'أجب عن أكبر عدد من الأسئلة في '+s+' ثانية. الإجابة الخاطئة لا تُحسب.'},
 score:'النّتيجة',record:'🏆 رقم قياسي جديد!',bestIs:'أفضل نتيجة: ',chalAgain:'أعيد التّحدّي',secs:'ث',
 trim:function(n){return 'اختبار الفصل '+['الأوّل','الثّاني','الثّالث'][n]},examInfo:function(q,m){return q+' أسئلة · '+m+' دقائق'},examLock:'يُفتح بعد تفعيل المادّة',
 examStart:'ابدأ الاختبار',examRules:function(q,m){return 'عندك '+m+' دقائق للإجابة عن '+q+' أسئلة. لا تظهر الإجابة الصّحيحة إلّا في النّهاية. ركّز ونظّم وقتك!'},
 timeUp:'⏰ انتهى الوقت!',grade:'العلامة',usedT:'الوقت المستعمل',correction:'التّصحيح',yourA:'إجابتك: ',rightA:'الصّحيح: ',noA:'لم تُجب',
 g9:'ممتاز',g7:'جيّد جدًّا',g5:'مقبول',g0:'يحتاج مراجعة',lastG:'آخر علامة: ',
 gameT:'لعبة الاستراحة',pop:'فرقع الفقاعات!',memo:'لعبة الذّاكرة',popped:'فقاعات: ',pairs:'أزواج: ',gameEnd:'انتهت الاستراحة، عد إلى الدّروس! 🌟',gameWin:'أحسنت! وجدت كلّ الأزواج 🎉',back:'رجوع'},
fr:{hello:'Salut champion\u00a0!',helloN:function(n){return 'Salut '+n+'\u00a0!'},star:'étoiles',trial:'essai',lessons:'leçons',badgesBtn:'🏅 Mes badges',parents:'Coin des parents',lang:'العربية',
 chalHome:'⚡ Défi rapidité en maths',chalSub:'Réponds vite avant la fin du temps !',game:function(n){return '🎮 Jeu détente ('+n+')'},
 restTitle:'🔒 Les autres leçons',restTxt:'Les deux premières leçons sont gratuites. Pour tout ouvrir, demande le code d\'activation à tes parents.',locked:'Leçon verrouillée. Demande le code d\'activation à tes parents.',
 chal:'⚡ Défi rapidité',chalD:function(s){return s+' secondes · meilleur score : '},exams:'📝 Modèles d\'examen',examsD:'L\'examen de chaque trimestre, chronométré',
 good:['Bravo ! ★','Excellent ! ★','Super champion ! ★','Très bien ! ★'],retry:'Essaie encore 💪',
 r3:'Excellent !',r2:'Bravo !',r1:'Bien, continue !',r0:'Pas grave, on recommence !',okOf:function(a,b){return a+' bonnes réponses sur '+b},newBadge:'🏅 Nouveau badge : ',
 again:'Refaire la leçon',next:'Leçon suivante',menu:'Menu',home:'Accueil',playGame:'🎮 Jeu détente (2 minutes)',gotGame:'🎮 Tu as gagné un jeu détente !',
 myBadges:'Mes badges',parentsOnly:'Réservé aux parents',gateQ:'Répondez à la question pour entrer :',wrongAns:'Mauvaise réponse',
 childName:'Prénom de l\'enfant',namePh:'Prénom',saveB:'Enregistrer',saved:'Enregistré',activ:'Activer les matières',orderCode:'Commander le code d\'activation',activTxt:'Appuyez sur le bouton : la page de commande s\'ouvre, le code de ce téléphone est déjà rempli. Une fois le paiement confirmé, collez ici le code reçu.',
 sendWa:'Besoin d\'aide ? WhatsApp',activate:'Activer',activated:'Matières activées',fullPack:'Pack complet',on:'activée ✓',off:'essai (2 leçons)',
 badCode:'Code incorrect. Collez-le en entier tel que reçu.',codePh:'Collez le code d\'activation ici',packOk:'Pack complet activé ✓',subjOk:function(t){return t+' activée ✓'},
 waMsg:function(y,d){return 'Bonjour, je souhaite activer Najmi Kids '+y+'. Code du téléphone : '+d},devCode:'Code du téléphone : ',
 statsBtn:'📊 Statistiques de l\'enfant',stats:'Statistiques de l\'enfant',sum:'Résumé',stars:'Étoiles gagnées',answered:'Questions répondues',rate:'Taux de réussite',time:'Temps d\'apprentissage',days:'Jours d\'activité',
 week:'Activité des 7 derniers jours (questions)',done:'leçons faites',review:'À revoir : ',bestChal:'Meilleur défi',examG:'Examens',noData:'Pas encore de données. Commencez la première leçon !',min:'min',
 exitApp:'Appuyez encore pour quitter',chalGo:'Commencer le défi',chalRules:function(s){return 'Réponds au plus grand nombre de questions en '+s+' secondes. Une mauvaise réponse ne compte pas.'},
 score:'Score',record:'🏆 Nouveau record !',bestIs:'Meilleur score : ',chalAgain:'Refaire le défi',secs:'s',
 trim:function(n){return 'Examen du '+['1er','2e','3e'][n]+' trimestre'},examInfo:function(q,m){return q+' questions · '+m+' minutes'},examLock:'S\'ouvre après activation',
 examStart:'Commencer l\'examen',examRules:function(q,m){return 'Tu as '+m+' minutes pour '+q+' questions. La correction s\'affiche à la fin. Concentre-toi et gère ton temps !'},
 timeUp:'⏰ Temps écoulé !',grade:'Note',usedT:'Temps utilisé',correction:'Correction',yourA:'Ta réponse : ',rightA:'Bonne réponse : ',noA:'pas de réponse',
 g9:'Excellent',g7:'Très bien',g5:'Passable',g0:'À revoir',lastG:'Dernière note : ',
 gameT:'Jeu détente',pop:'Éclate les bulles !',memo:'Jeu de mémoire',popped:'Bulles : ',pairs:'Paires : ',gameEnd:'Fin de la pause, retour aux leçons ! 🌟',gameWin:'Bravo ! Toutes les paires trouvées 🎉',back:'Retour'}};
var TXT2={
ar:{who:'من يستعمل التّطبيق؟',offersBtn:'🛒 عروضنا',offersTitle:'العروض والأسعار',offersIntro:'اختاروا السّنة أو الباقة ثمّ اطلبوا رمز التّفعيل من صفحة الطّلب.',order:'اطلب الرّمز',choose:'اختيار',packFull:'الحزمة الكاملة (كلّ الموادّ)',orMatiere:'أو مادّة واحدة:',matNote:'سعر المادّة الواحدة يظهر في صفحة الطّلب.',thisApp:'هذه السّنة',packsTitle:'باقات العائلة',active:'نشط',
 dlStep:'1) حمّلوا التّطبيق',dlApp:'⬇️ تحميل التّطبيق',dlNote:'بعد التّنزيل، افتحوا الملفّ واسمحوا بالتّثبيت من هذا المصدر.',dlHere:'هذا التّطبيق مثبّت على هذا الهاتف ✓',actStep:'2) فعّلوا بالرّمز',seeSite:'🌐 كلّ التّطبيقات + المساعدة على التّثبيت',
 speedTitle:'⚡ وتيرة تحدّي السّرعة',speedHint:'اختاروها حسب مستوى الطّفل في القراءة. الدّروس العاديّة بدون وقت.',speedSlow:'مبتدئ (وقت أكثر)',speedNormal:'متوسّط',speedFast:'سريع (وقت أقلّ)',
 pinSet:'اختاروا رمزًا سرّيًّا من 4 أرقام',pinConfirm:'أعيدوا إدخال الرّمز نفسه',pinEnter:'أدخلوا رمز الأولياء',pinWrong:'رمز خاطئ',pinNoMatch:'الرّمزان غير متطابقين',pinForgot:'نسيتم الرّمز؟',pinChange:'🔑 تغيير رمز الأولياء',pinSaved:'تمّ حفظ الرّمز ✓',
 profilesTitle:'👧👦 ملفّات الأطفال',addChild:'➕ إضافة طفل',switchChild:'🔄 تبديل الطّفل',editChild:'تعديل الملفّ',delChild:'حذف هذا الملفّ',delConfirm:'اضغطوا مرّة أخرى للحذف نهائيًّا',avatar:'الصّورة',
 picLock:'🔒 قفل بالصّور',picLockOn:'مفعّل ✓ — يطلب 3 صور عند الدّخول',picLockOff:'غير مفعّل — الدّخول مباشر',setPic:'اختاروا 3 صور مع الطّفل',picAgain:'أعيدوا الصّور الثّلاث نفسها',picNoMatch:'الصّور غير متطابقة، أعيدوا من جديد.',picWrong:'صور خاطئة، حاولوا مرّة أخرى',picEnter:'اضغطوا على صوركم الثّلاث بالتّرتيب',picClear:'مسح',picRemove:'إزالة القفل',askParent:'اطلب من وليّك',childSaved:'تمّ الحفظ ✓',newChild:'طفل جديد'},
fr:{who:'Qui utilise l\'application\u00a0?',offersBtn:'🛒 Nos offres',offersTitle:'Offres & tarifs',offersIntro:'Choisissez un niveau ou un pack, puis commandez le code sur notre page.',order:'Commander le code',choose:'Choisir',packFull:'Pack complet (toutes les matières)',orMatiere:'ou une seule matière :',matNote:'Le prix d\'une matière s\'affiche sur la page de commande.',thisApp:'Ce niveau',packsTitle:'Packs famille',active:'actif',
 dlStep:'1) Téléchargez l\'appli',dlApp:'⬇️ Télécharger l\'appli',dlNote:'Après le téléchargement, ouvrez le fichier et autorisez l\'installation depuis cette source.',dlHere:'Cette appli est déjà installée sur ce téléphone ✓',actStep:'2) Activez avec le code',seeSite:'🌐 Toutes les applis + aide à l\'installation',
 speedTitle:'⚡ Vitesse du défi',speedHint:'Réglez selon le niveau de lecture de l\'enfant. Les leçons normales ne sont pas chronométrées.',speedSlow:'Débutant (plus de temps)',speedNormal:'Moyen',speedFast:'Rapide (moins de temps)',
 pinSet:'Choisissez un code secret à 4 chiffres',pinConfirm:'Saisissez le même code à nouveau',pinEnter:'Entrez le code parents',pinWrong:'Code incorrect',pinNoMatch:'Les deux codes ne correspondent pas',pinForgot:'Code oublié\u00a0?',pinChange:'🔑 Changer le code parents',pinSaved:'Code enregistré ✓',
 profilesTitle:'👧👦 Profils enfants',addChild:'➕ Ajouter un enfant',switchChild:'🔄 Changer d\'enfant',editChild:'Modifier le profil',delChild:'Supprimer ce profil',delConfirm:'Appuyez encore pour supprimer définitivement',avatar:'Avatar',
 picLock:'🔒 Verrou par images',picLockOn:'activé ✓ — 3 images demandées à l\'entrée',picLockOff:'désactivé — entrée directe',setPic:'Choisissez 3 images avec l\'enfant',picAgain:'Refaites la même suite de 3 images',picNoMatch:'Les images ne correspondent pas, recommencez.',picWrong:'Images incorrectes, réessayez',picEnter:'Appuyez sur vos 3 images dans l\'ordre',picClear:'Effacer',picRemove:'Retirer le verrou',askParent:'Demander à un parent',childSaved:'Enregistré ✓',newChild:'Nouvel enfant'}};
Object.keys(TXT2).forEach(function(l){for(var k in TXT2[l])TXT[l][k]=TXT2[l][k]});
function T(k){return TXT[S.lang][k]}
function isFr(){return S.lang==='fr'}
function sName(s){return isFr()?s.tf:s.t}
function yTitle(){return isFr()?YEAR.titleF:YEAR.title}
function bk(){return isFr()?'←':'→'}
function applyLang(){var r=document.documentElement;r.lang=S.lang;r.dir=isFr()?'ltr':'rtl'}
applyLang();

/* ---------- رمز الجهاز وتفعيل الرّخصة (توقيع رقميّ) ----------
 * الرّخصة موقّعة بمفتاح خاصّ لا يوجد إلّا في صفحة «رموز Najmi Kids».
 * التّطبيق لا يحمل إلّا المفتاح العموميّ، فهو يتحقّق من التّوقيع ولا يصنعه:
 * قراءة ملفّ APK لا تمكّن من توليد ولا رمز واحد. */
var PUBKEY='MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAECzNK0ruTJmUAhTqrW3s1t4S54id/15WltUmCkJqP5A8rZjPm5fQR7m+Hcm0aBqaGrv8g9sXg4v79lwQS9kDW7w==';
var AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function h53(str,seed){var h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(var i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)}
function enc(n,len){var s='';for(var i=0;i<len;i++){s+=AB[n%32];n=Math.floor(n/32)}return s}
function devCode(){var raw='';try{raw=A.deviceId?A.deviceId():''}catch(e){}
 if(!raw){raw=S.rid;if(!raw){raw=String(Date.now())+Math.random();S.rid=raw;save()}}
 var c=enc(h53('dev|'+raw,7),8);return c.slice(0,4)+'-'+c.slice(4)}
var DEV=devCode();
function b64bytes(b64){var s=atob(b64),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
var _pub=null;
function pubKey(){return _pub||(_pub=crypto.subtle.importKey('spki',b64bytes(PUBKEY),{name:'ECDSA',namedCurve:'P-256'},false,['verify']))}
function verifySig(prod,code){/* يتحقّق أنّ «code» توقيع صحيح للرّخصة prod على هذا الهاتف */
 var licId=YEAR.id+'-'+prod;
 try{if(A&&A.verifyLicense)return Promise.resolve(!!A.verifyLicense(DEV,licId,code));/* التّحقّق في Java (التّطبيق) */
  var sig=b64bytes(code.replace(/-/g,'+').replace(/_/g,'/'));if(sig.length!==64)return Promise.resolve(false);/* احتياط للمعاينة في المتصفّح */
  var msg=new TextEncoder().encode(DEV+'|'+licId);
  return pubKey().then(function(k){return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,sig,msg)}).catch(function(){return false})}
 catch(e){return Promise.resolve(false)}}
function owns(k){return !!(S.codes[YEAR.id+'-'+k]||S.codes[YEAR.id+'-ALL'])}
function tryCode(input){/* يُرجع وعدًا بالرّخصة المفعّلة أو null */
 var c=(input||'').replace(/\s/g,'');if(c.length<80)return Promise.resolve(null);
 var prods=['ALL'].concat(YEAR.subjects.map(function(s){return s.k}));
 return prods.reduce(function(chain,p){return chain.then(function(found){if(found)return found;
   return verifySig(p,c).then(function(ok){if(ok){S.codes[YEAR.id+'-'+p]=c;save();return p}return null})})},Promise.resolve(null))}

/* ---------- أصوات خفيفة ---------- */
var AC;function tone(notes,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;
 notes.forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(vol||.18,t+i*.12);g.gain.exponentialRampToValueAtTime(.001,t+i*.12+.2);o.connect(g);g.connect(AC.destination);o.start(t+i*.12);o.stop(t+i*.12+.22)})}catch(e){}}
function beep(ok){tone(ok?[660,880]:[300,220]);if(ok){try{A.vibrate&&A.vibrate()}catch(e){}}}
function toast(m){var t=byId('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.k);toast.k=setTimeout(function(){t.hidden=true},2600)}

/* ---------- الإحصائيّات ---------- */
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var qT0=0;
function logAnswer(ok,subjK){var d=today(),L=S.log[d]||(S.log[d]={q:0,ok:0,t:0});L.q++;if(ok)L.ok++;
 var dt=qT0?Math.min(60,Math.round((Date.now()-qT0)/1000)):0;L.t+=dt;
 var a=S.att[subjK]||(S.att[subjK]={q:0,ok:0});a.q++;if(ok)a.ok++;
 var keys=Object.keys(S.log).sort();if(keys.length>120)delete S.log[keys[0]]}

/* ---------- التميمة ---------- */
function mascot(mood){return '<svg class="m" viewBox="-40 -40 80 80"><path fill="#ffc42e" stroke="#e0a300" stroke-width="2" d="M0-34l9.6 20.4 22.4 2.3-16.9 15.2 4.9 22.1L0 14.7-20 26l4.9-22.1L-32-11.3l22.4-2.3z"/><circle cx="-7" cy="-4" r="3.4" fill="#1b1f4b"/><circle cx="7" cy="-4" r="3.4" fill="#1b1f4b"/>'+
 (mood==='sad'?'<path d="M-6 8q6-5 12 0" stroke="#1b1f4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>':'<path d="M-7 4q7 8 14 0" stroke="#1b1f4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>')+
 '<circle cx="-14" cy="3" r="3.5" fill="#ff5c7a" opacity=".45"/><circle cx="14" cy="3" r="3.5" fill="#ff5c7a" opacity=".45"/></svg>'}

var BADGES=[[10,'نجم صغير','Petite étoile'],[50,'نجم لامع','Étoile brillante'],[100,'بطل القسم','Champion de la classe'],[250,'نجم المدرسة','Étoile de l\'école'],[500,'نجم الجزائر','Étoile de l\'Algérie']];
function bName(b){return isFr()?b[2]:b[1]}
function subjStars(s){var n=0;s.L.forEach(function(l,i){n+=S.best[s.k+i]||0});return n}
function setCol(c,c2){document.documentElement.style.setProperty('--c',c);document.documentElement.style.setProperty('--c2',c2)}
function playable(s){var own=owns(s.k);return s.L.map(function(l,j){return j}).filter(function(j){return own||j<YEAR.free})}
function hs(t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return h}
function qSig(q){return (q.svg?hs(q.svg):'')+'|'+(q.ask||'')+'|'+(q.big||'')+'|'+(q.bigAr||'')+'|'+(q.pic||'')+'|'+(q.qv||'')+'|'+(q.a||'')}
function makeQs(i,lessons,n){var s=YEAR.subjects[i],qs=[],seen={};
 var rk='rq_'+s.k,useR=(n>=5),recent={};
 if(useR){S[rk]=S[rk]||[];S[rk].forEach(function(k){recent[k]=1})}
 for(var t=0;qs.length<n&&t<n*40;t++){var j=pick(lessons),q=s.L[j].g(),k=qSig(q);
  if(seen[k])continue;                      /* jamais de doublon exact dans la série */
  if(useR&&recent[k]&&t<n*25)continue;       /* éviter les questions vues récemment */
  seen[k]=1;q.lj=j;if(s.dir)q.dir=s.dir;qs.push(q)}
 if(useR){var ks=qs.map(qSig).concat(S[rk]);S[rk]=ks.filter(function(x,idx){return ks.indexOf(x)===idx}).slice(0,80);save()}
 return qs}
function mathIdx(){for(var i=0;i<YEAR.subjects.length;i++)if(YEAR.subjects[i].k==='M')return i;return 0}

/* ---------- الشاشات ---------- */
var view='home',cur=null;
function home(){view='home';setCol('#2b3bd6','#e1e5ff');
 var nm=S.name?T('helloN')(esc(S.name)):T('hello');
 $('<div class="scr"><div class="hero">'+mascot()+'<div style="flex:1"><div class="brand">Najmi Kids</div><h1>'+nm+'</h1><p>'+yTitle()+'</p><span class="stars">★ '+S.stars+' '+T('star')+'</span></div><button class="lg" id="lg">'+T('lang')+'</button></div>'+
 '<button class="chal-card" id="chm"><b>'+T('chalHome')+'</b><small>'+T('chalSub')+'</small></button>'+
 '<div class="subs">'+YEAR.subjects.map(function(s,i){var tot=s.L.length*3,got=subjStars(s);
  return '<button class="sub" data-s="'+i+'"><span class="ic" style="background:'+s.c+'">'+s.icon+'</span><span style="flex:1"><b>'+sName(s)+(owns(s.k)?'':'<span class="lock">'+T('trial')+'</span>')+'</b><small>'+s.L.length+' '+T('lessons')+' · '+got+' / '+tot+' ★</small><span class="bar"><i style="width:'+Math.round(got/tot*100)+'%"></i></span></span></button>'}).join('')+'</div>'+
 (S.gt>0?'<div class="foot"><button id="gm" class="gm">'+T('game')(S.gt)+'</button></div>':'')+
 '<div class="foot"><button id="bd">'+T('badgesBtn')+'</button><button id="of">'+T('offersBtn')+'</button>'+(S.profiles.length>1?'<button id="sw">'+T('switchChild')+'</button>':'')+'<button id="pa">'+T('parents')+'</button></div></div>');
 document.querySelectorAll('.sub').forEach(function(b){b.onclick=function(){subject(+b.dataset.s)}});
 byId('pa').onclick=gate;byId('bd').onclick=badges;byId('chm').onclick=function(){chalIntro(mathIdx())};
 byId('of').onclick=function(){goOffers('home')};if(byId('sw'))byId('sw').onclick=who;
 byId('lg').onclick=function(){S.lang=isFr()?'ar':'fr';save();applyLang();home()};
 if(byId('gm'))byId('gm').onclick=function(){game('home')}}

function subject(i){view='subject';cur={s:i};var s=YEAR.subjects[i];setCol(s.c,s.c2);var own=owns(s.k);
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+sName(s)+'</h2><span class="pill">★ '+subjStars(s)+'</span></div>'+
 '<div class="tools"><button class="tool" id="tc"><b>'+T('chal')+'</b><small>'+T('chalD')(chalSecs())+(S.ch[s.k]||0)+'</small></button><button class="tool" id="te"><b>'+T('exams')+'</b><small>'+T('examsD')+'</small></button></div>'+
 '<div class="lessons">'+
 s.L.map(function(l,j){var off=!own&&j>=YEAR.free,b=S.best[s.k+j]||0;
  return '<button class="les'+(off?' off':'')+'" data-l="'+j+'"><span class="n">'+(off?'🔒':j+1)+'</span><span class="t" dir="'+(s.dir||'rtl')+'"><b>'+l.t+'</b><small>'+l.d+'</small></span><span class="st">'+'★★★'.slice(0,b)+'<span style="opacity:.25">'+'★★★'.slice(b)+'</span></span></button>'}).join('')+
 (own?'':'<div class="card" style="margin:6px 0 0"><h3>'+T('restTitle')+'</h3><p class="small" style="margin:0 0 6px">'+T('restTxt')+'</p><button class="btn y" id="act">'+T('parents')+'</button></div>')+
 '</div></div>');
 byId('bk').onclick=home;var a=byId('act');if(a)a.onclick=gate;
 byId('tc').onclick=function(){chalIntro(i)};byId('te').onclick=function(){exams(i)};
 document.querySelectorAll('.les').forEach(function(b){b.onclick=function(){var j=+b.dataset.l;if(!own&&j>=YEAR.free){toast(T('locked'));return}quiz(i,j)}})}

/* ---------- عرض السّؤال (مشترك) ---------- */
function qBody(q){var body='';
 if(q.pic)body+='<div class="pic">'+q.pic+'</div>';
 if(q.svg)body+='<div class="svgq">'+q.svg+'</div>';
 if(q.big!=null)body+='<div class="big">'+esc(q.big)+'</div>';
 if(q.bigAr)body+='<div class="big ar">'+esc(q.bigAr)+'</div>';
 if(q.qv)body+='<div class="qv q">'+esc(q.qv)+'</div>';
 var cls=(q.one||q.qf&&q.ch.some(function(c){return c.length>18}))?'ch one':'ch';
 return '<div class="qa" dir="'+(q.dir||'rtl')+'"><div class="ask">'+esc(q.ask)+'</div>'+body+'<div class="fb" id="fb"></div><div class="'+cls+'">'+
 q.ch.map(function(c,k){return '<button data-k="'+k+'" class="'+(q.lt?'lt':'')+(q.qf?' qf':'')+'">'+esc(c)+'</button>'}).join('')+'</div></div>'}

var Q;
function quiz(i,j){view='quiz';Q={i:i,j:j,qs:makeQs(i,[j],10),n:0,ok:0,res:[]};cur={s:i};ask()}
function ask(){var s=YEAR.subjects[Q.i],q=Q.qs[Q.n];
 $('<div class="scr"><div class="top"><button class="ib" id="bk">✕</button><h2 dir="'+(s.dir||'rtl')+'">'+s.L[Q.j].t+'</h2><span class="pill">'+(Q.n+1)+' / '+Q.qs.length+'</span></div>'+
 '<div class="prog">'+Q.qs.map(function(x,k){return '<i class="'+(Q.res[k]===1?'ok':Q.res[k]===0?'no':k===Q.n?'cur':'')+'"></i>'}).join('')+'</div>'+qBody(q)+'</div>');
 byId('bk').onclick=function(){subject(Q.i)};qT0=Date.now();
 var tried=false;
 document.querySelectorAll('.ch button').forEach(function(b){b.onclick=function(){if(b.disabled)return;var c=q.ch[+b.dataset.k],fb=byId('fb');
  if(c===q.a){b.className+=' ok';beep(1);if(!tried){Q.ok++;Q.res[Q.n]=1;S.stars++;S.gc++;logAnswer(1,s.k);save()}
   fb.className='fb ok';fb.textContent=pick(T('good'));
   document.querySelectorAll('.ch button').forEach(function(x){x.disabled=true});setTimeout(next,900)}
  else{b.className+=' no';b.disabled=true;beep(0);if(!tried){tried=true;Q.res[Q.n]=0;logAnswer(0,s.k);save()}fb.className='fb no';fb.textContent=T('retry')}}})}
function next(){Q.n++;if(Q.n<Q.qs.length)ask();else result()}
function earnGames(){var got=false;while(S.gc>=5){S.gc-=5;if(S.gt<3){S.gt++;got=true}}return got}
function result(){view='result';var s=YEAR.subjects[Q.i],key=s.k+Q.j,rt=Q.ok/(Q.qs.length||1),st=rt>=.9?3:rt>=.7?2:rt>=.5?1:0;
 if(st>(S.best[key]||0))S.best[key]=st;
 var nb=null;BADGES.forEach(function(b){if(S.stars>=b[0]&&S.badges.indexOf(b[1])<0){S.badges.push(b[1]);nb=b}});var gg=earnGames();save();
 var msg=st===3?T('r3'):st===2?T('r2'):st===1?T('r1'):T('r0');
 $('<div class="scr"><div class="res">'+mascot(st?'':'sad')+'<h1>'+msg+'</h1><div class="s3">'+'★★★'.slice(0,st)+'<span class="e">'+'★★★'.slice(st)+'</span></div><p style="margin:0;font-size:21px">'+T('okOf')(Q.ok,Q.qs.length)+'</p>'+
 (nb?'<div class="badge">'+T('newBadge')+bName(nb)+'</div>':'')+(gg?'<div class="badge" style="color:var(--blue)">'+T('gotGame')+'</div>':'')+
 '<div class="btns">'+(S.gt>0?'<button class="p" id="gm" style="background:var(--pink)">'+T('playGame')+'</button>':'')+'<button class="p" id="ag">'+T('again')+'</button><button id="nx">'+T('next')+'</button><button id="hm">'+T('menu')+'</button></div></div></div>');
 if(st)beep(1);
 byId('ag').onclick=function(){quiz(Q.i,Q.j)};
 byId('hm').onclick=function(){subject(Q.i)};
 if(byId('gm'))byId('gm').onclick=function(){game('subject')};
 var n=Q.j+1,nx=byId('nx');if(n>=s.L.length||(!owns(s.k)&&n>=YEAR.free))nx.hidden=true;else nx.onclick=function(){quiz(Q.i,n)}}

/* ---------- ⚡ تحدّي السّرعة ---------- */
var C;
function chalIntro(i){view='chalintro';cur={s:i};var s=YEAR.subjects[i];setCol(s.c,s.c2);var cs=chalSecs();
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('chal')+' · '+sName(s)+'</h2></div><div class="res" style="background:var(--c2)">'+mascot()+
 '<h1 style="font-size:30px">⚡ '+cs+' '+T('secs')+'</h1><p style="margin:0 12px;font-size:19px">'+T('chalRules')(cs)+'</p><p style="margin:0;font-weight:700">'+T('bestIs')+(S.ch[s.k]||0)+'</p>'+
 '<div class="btns"><button class="p" id="go">'+T('chalGo')+'</button></div></div></div>');
 byId('bk').onclick=function(){subject(i)};byId('go').onclick=function(){chal(i)}}
function chal(i){view='chal';var s=YEAR.subjects[i],cs=chalSecs();C={i:i,secs:cs,end:Date.now()+cs*1000,ok:0,n:0,pool:playable(s)};chalAsk()}
function chalAsk(){var s=YEAR.subjects[C.i],q=makeQs(C.i,C.pool,1)[0],left=Math.max(0,C.end-Date.now());
 $('<div class="scr"><div class="top"><button class="ib" id="bk">✕</button><h2>⚡ '+C.ok+'</h2><span class="pill" id="tl">'+Math.ceil(left/1000)+' '+T('secs')+'</span></div>'+
 '<div class="tbar"><i id="tb" style="width:'+(left/(C.secs*10))+'%"></i></div>'+qBody(q)+'</div>');
 byId('bk').onclick=function(){subject(C.i)};qT0=Date.now();
 TM=setInterval(function(){var l=C.end-Date.now();if(l<=0){chalEnd();return}byId('tl').textContent=Math.ceil(l/1000)+' '+T('secs');byId('tb').style.width=(l/(C.secs*10))+'%';if(l<10000)byId('tb').style.background='var(--pink)'},200);
 var lock=false;
 document.querySelectorAll('.ch button').forEach(function(b){b.onclick=function(){if(lock)return;lock=true;var c=q.ch[+b.dataset.k],ok=c===q.a;C.n++;logAnswer(ok,s.k);
  if(ok){C.ok++;b.className+=' ok';tone([700,940],.12);setTimeout(function(){if(Date.now()<C.end)chalAsk();else chalEnd()},250)}
  else{b.className+=' no';tone([300,220],.12);document.querySelectorAll('.ch button').forEach(function(x){if(q.ch[+x.dataset.k]===q.a)x.className+=' ok'});setTimeout(function(){if(Date.now()<C.end)chalAsk();else chalEnd()},700)}}})}
function chalEnd(){view='chalres';var s=YEAR.subjects[C.i],rec=C.ok>(S.ch[s.k]||0);if(rec)S.ch[s.k]=C.ok;var add=Math.floor(C.ok/3);S.stars+=add;save();
 $('<div class="scr"><div class="res">'+mascot(C.ok?'':'sad')+'<h1>'+T('timeUp')+'</h1><div class="s3" style="font-size:56px;font-family:Alegreya,serif">'+C.ok+'</div><p style="margin:0;font-size:20px">'+T('okOf')(C.ok,C.n)+(add?' · +'+add+' ★':'')+'</p>'+
 (rec&&C.ok?'<div class="badge">'+T('record')+'</div>':'<p style="margin:0">'+T('bestIs')+(S.ch[s.k]||0)+'</p>')+
 '<div class="btns"><button class="p" id="ag">'+T('chalAgain')+'</button><button id="hm">'+T('menu')+'</button></div></div></div>');
 beep(1);byId('ag').onclick=function(){chal(C.i)};byId('hm').onclick=function(){subject(C.i)}}

/* ---------- 📝 نماذج الاختبارات ---------- */
function trimLessons(s,t){var fs=[];s.L.forEach(function(l,j){if(l.f===t+1)fs.push(j)});if(fs.length)return fs;
 var n=s.L.length,a=Math.floor(n*t/3),b=Math.floor(n*(t+1)/3),r=[];for(var j=a;j<b;j++)r.push(j);return r}
function examOpen(s,t){return owns(s.k)||t===0}
function gradeTxt(g){return g>=9?T('g9'):g>=7?T('g7'):g>=5?T('g5'):T('g0')}
var E;
function exams(i){view='exams';cur={s:i};var s=YEAR.subjects[i];setCol(s.c,s.c2);
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('exams')+'</h2></div><div class="lessons">'+
 [0,1,2].map(function(t){var o=examOpen(s,t),r=S.ex[s.k+t];return '<button class="les'+(o?'':' off')+'" data-t="'+t+'"><span class="n">'+(o?'📝':'🔒')+'</span><span class="t"><b>'+T('trim')(t)+'</b><small>'+T('examInfo')(YEAR.exam.n,YEAR.exam.min)+(o?'':' · '+T('examLock'))+'</small></span><span class="st" style="letter-spacing:0;font:700 20px Alegreya,serif;color:var(--c)">'+(r?r.best+'/10':'')+'</span></button>'}).join('')+
 '</div></div>');
 byId('bk').onclick=function(){subject(i)};
 document.querySelectorAll('.les').forEach(function(b){b.onclick=function(){var t=+b.dataset.t;if(!examOpen(s,t)){toast(T('examLock'));return}examIntro(i,t)}})}
function examIntro(i,t){view='examintro';var s=YEAR.subjects[i],r=S.ex[s.k+t];
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('trim')(t)+'</h2></div><div class="res" style="background:var(--c2)">'+mascot()+
 '<h1 style="font-size:28px">⏱️ '+YEAR.exam.min+' '+T('min')+'</h1><p style="margin:0 12px;font-size:19px">'+T('examRules')(YEAR.exam.n,YEAR.exam.min)+'</p>'+(r?'<p style="margin:0;font-weight:700">'+T('lastG')+r.last+'/10</p>':'')+
 '<div class="btns"><button class="p" id="go">'+T('examStart')+'</button></div></div></div>');
 byId('bk').onclick=function(){exams(i)};byId('go').onclick=function(){exam(i,t)}}
function exam(i,t){view='exam';var s=YEAR.subjects[i];E={i:i,t:t,qs:makeQs(i,trimLessons(s,t),YEAR.exam.n),n:0,ans:[],t0:Date.now(),end:Date.now()+YEAR.exam.min*60000};examAsk()}
function mmss(ms){var x=Math.max(0,Math.ceil(ms/1000));return Math.floor(x/60)+':'+('0'+x%60).slice(-2)}
function examAsk(){var s=YEAR.subjects[E.i],q=E.qs[E.n];
 $('<div class="scr"><div class="top"><button class="ib" id="bk">✕</button><h2>📝 '+(E.n+1)+' / '+E.qs.length+'</h2><span class="pill" id="tl" style="direction:ltr">⏱️ '+mmss(E.end-Date.now())+'</span></div>'+
 '<div class="tbar"><i id="tb" style="width:'+((E.end-Date.now())/(YEAR.exam.min*600))+'%"></i></div>'+qBody(q)+'</div>');
 byId('bk').onclick=function(){exams(E.i)};qT0=Date.now();
 TM=setInterval(function(){var l=E.end-Date.now();if(l<=0){examEnd(true);return}byId('tl').textContent='⏱️ '+mmss(l);byId('tb').style.width=(l/(YEAR.exam.min*600))+'%';if(l<60000)byId('tb').style.background='var(--pink)'},250);
 var lock=false;
 document.querySelectorAll('.ch button').forEach(function(b){b.onclick=function(){if(lock)return;lock=true;var c=q.ch[+b.dataset.k];E.ans[E.n]=c;logAnswer(c===q.a,s.k);b.className+=' sel';tone([520],.08);
  setTimeout(function(){E.n++;if(E.n<E.qs.length)examAsk();else examEnd(false)},350)}})}
function examEnd(timeout){view='examres';var s=YEAR.subjects[E.i],ok=0;E.qs.forEach(function(q,k){if(E.ans[k]===q.a)ok++});
 var g=Math.round(ok/E.qs.length*100)/10,used=Math.min(Date.now(),E.end)-E.t0,key=s.k+E.t,r=S.ex[key]||{best:0};r.last=g;if(g>r.best)r.best=g;r.time=Math.round(used/1000);S.ex[key]=r;S.stars+=ok>=E.qs.length/2?2:0;save();
 $('<div class="scr"><div class="res" style="flex:none;padding-bottom:18px">'+mascot(g>=5?'':'sad')+(timeout?'<div class="badge">'+T('timeUp')+'</div>':'')+
 '<p style="margin:0">'+T('grade')+'</p><div class="s3" style="font:700 56px Alegreya,serif;letter-spacing:0;direction:ltr">'+g+' / 10</div><h1 style="font-size:28px">'+gradeTxt(g)+'</h1>'+
 '<p style="margin:0">'+T('usedT')+' : <b style="direction:ltr;display:inline-block">'+mmss(used)+'</b></p>'+
 '<div class="btns"><button class="p" id="ag">'+T('examStart')+'</button><button id="hm">'+T('menu')+'</button></div></div>'+
 '<div class="card" style="margin-top:14px"><h3>'+T('correction')+'</h3>'+E.qs.map(function(q,k){var a=E.ans[k],ok=a===q.a;
  return '<div class="corr" dir="'+(q.dir||'rtl')+'"><span class="'+(ok?'ok-t':'no-t2')+'">'+(ok?'✓':'✗')+'</span><div><b>'+(k+1)+'. '+esc(q.ask)+(q.big!=null?' <span class="lat" style="direction:ltr;display:inline-block">'+esc(q.big)+'</span>':'')+(q.bigAr?' '+esc(q.bigAr):'')+(q.qv?'<br><span class="q">'+esc(q.qv)+'</span>':'')+'</b>'+
  (ok?'':'<div class="small">'+T('yourA')+(a!=null?esc(a):T('noA'))+'</div>')+'<div class="small" style="color:var(--green)">'+T('rightA')+'<span class="'+(q.qf?'q':'')+'">'+esc(q.a)+'</span></div></div></div>'}).join('')+'</div></div>');
 beep(g>=5);byId('ag').onclick=function(){examIntro(E.i,E.t)};byId('hm').onclick=function(){exams(E.i)}}

/* ---------- 🎮 لعبة الاستراحة (دقيقتان) ---------- */
var G;
function game(from){if(S.gt<=0){home();return}S.gt--;save();view='game';G={from:from,end:Date.now()+120000};setCol('#8a4fff','#ece2ff');
 if(R(0,1))gamePop();else gameMemo()}
function gameLeave(){if(G.from==='subject'&&cur)subject(cur.s);else home()}
function gameTop(title,cnt){return '<div class="top"><button class="ib" id="bk">✕</button><h2>'+title+'</h2><span class="pill" id="gc">'+cnt+'</span><span class="pill" id="tl" style="direction:ltr">'+mmss(G.end-Date.now())+'</span></div>'}
function gameTimer(){TM=setInterval(function(){var l=G.end-Date.now();var e=byId('tl');if(e)e.textContent=mmss(l);if(l<=0){stopTimers();gameOver(T('gameEnd'))}},300)}
function gameOver(msg){view='gameres';$('<div class="scr"><div class="res">'+mascot()+'<h1 style="font-size:28px">'+msg+'</h1><div class="btns"><button class="p" id="hm">'+T('back')+'</button></div></div></div>');byId('hm').onclick=gameLeave}
function gamePop(){var n=0;
 $('<div class="scr">'+gameTop(T('pop'),T('popped')+0)+'<div class="pond" id="pond"></div></div>');byId('bk').onclick=gameLeave;gameTimer();
 var pond=byId('pond'),B=[],last=0,COL=['#ff5c7a','#ffc42e','#1fb58a','#2b3bd6','#8a4fff','#ff8a2b'],EM=['⭐','🌟','🎈','🍬','🌸','💎','🐟'];
 function add(){var w=pond.clientWidth,el=document.createElement('button'),sz=R(56,84);el.className='bub';el.style.width=el.style.height=sz+'px';el.style.left=R(0,Math.max(0,w-sz))+'px';el.style.borderColor=pick(COL);el.textContent=pick(EM);
  var b={el:el,y:B.length<6&&!add.k?R(80,pond.clientHeight):pond.clientHeight,v:R(50,110)/60,dx:Math.random()*2-1};el.style.transform='translateY('+b.y+'px)';
  if(B.length>=5)add.k=1;el.onpointerdown=function(){if(el.dataset.p)return;el.dataset.p=1;n++;byId('gc').textContent=T('popped')+n;tone([R(600,1000)],.1);el.className+=' popd';setTimeout(function(){el.remove()},250);b.dead=1};pond.appendChild(el);B.push(b)}
 function step(t){if(view!=='game')return;if(t-last>650){last=t;if(B.length<9)add()}
  B.forEach(function(b){if(b.dead)return;b.y-=b.v;b.el.style.transform='translateY('+b.y+'px) translateX('+(Math.sin(b.y/40)*10*b.dx)+'px)';if(b.y<-100){b.dead=1;b.el.remove()}});
  B=B.filter(function(b){return !b.dead});RAF=requestAnimationFrame(step)}
 RAF=requestAnimationFrame(step)}
function gameMemo(){var em=shuf(['🍎','🐱','⭐','🚗','🌸','⚽','🐟','🎈']).slice(0,6),cards=shuf(em.concat(em)),open=[],found=0,busy=false;
 $('<div class="scr">'+gameTop(T('memo'),T('pairs')+'0 / 6')+'<div class="memo">'+cards.map(function(e,k){return '<button class="mc" data-k="'+k+'"><span>'+e+'</span></button>'}).join('')+'</div></div>');
 byId('bk').onclick=gameLeave;gameTimer();
 document.querySelectorAll('.mc').forEach(function(b){b.onclick=function(){if(busy||b.classList.contains('up'))return;b.classList.add('up');tone([620],.08);open.push(b);
  if(open.length===2){busy=true;var a=open[0],c=open[1];if(cards[+a.dataset.k]===cards[+c.dataset.k]){found++;byId('gc').textContent=T('pairs')+found+' / 6';setTimeout(function(){a.classList.add('done');c.classList.add('done');tone([660,880,1100],.12);open=[];busy=false;if(found===6){stopTimers();setTimeout(function(){gameOver(T('gameWin'))},500)}},300)}
   else setTimeout(function(){a.classList.remove('up');c.classList.remove('up');open=[];busy=false},800)}}})}

/* ---------- الأوسمة ---------- */
function badges(){view='badges';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('myBadges')+'</h2><span class="pill">★ '+S.stars+'</span></div><div class="pad" style="text-align:center">'+mascot()+'</div>'+
 '<div class="card"><div class="bdg">'+BADGES.map(function(b){var on=S.stars>=b[0];return '<span class="'+(on?'':'off')+'">'+(on?'🏅 ':'🔒 ')+bName(b)+' · '+b[0]+' ★</span>'}).join('')+'</div></div>'+
 YEAR.subjects.map(function(s){return '<div class="card"><h3 style="color:'+s.c+'">'+sName(s)+'</h3>'+s.L.map(function(l,j){var b=S.best[s.k+j]||0;return '<div class="row"><span dir="'+(s.dir||'rtl')+'">'+l.t+'</span><span style="color:#e0a300">'+'★★★'.slice(0,b)+'<span style="opacity:.25">'+'★★★'.slice(b)+'</span></span></div>'}).join('')+'</div>'}).join('')+'</div>');
 byId('bk').onclick=home}

/* ---------- اختيار الطّفل وقفل الصّور ---------- */
function start(){if(S.profiles.length>1){who();return}var p=S.profiles[S.active];if(p&&p.pic){picLogin(S.active);return}home()}
function who(){view='who';setCol('#2b3bd6','#e1e5ff');
 $('<div class="scr"><div class="hero">'+mascot()+'<div style="flex:1"><div class="brand">Najmi Kids</div><h1>'+T('who')+'</h1><p>'+yTitle()+'</p></div></div>'+
 '<div class="who">'+S.profiles.map(function(p,i){return '<button data-i="'+i+'"><span class="av">'+(AVA[p.avatar]||AVA[0])+'</span><span>'+(esc(p.name)||'★')+(p.pic?' 🔒':'')+'</span></button>'}).join('')+'</div>'+
 '<div class="foot"><button id="pa">'+T('parents')+'</button></div></div>');
 document.querySelectorAll('.who button[data-i]').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;if(S.profiles[i].pic)picLogin(i);else{loadLive(i);home()}}});
 byId('pa').onclick=gate}
function picGrid(title,hint,onDone,onBack,extraBtn){var seq=[];
 function render(){var dots='';for(var k=0;k<3;k++)dots+='<i class="'+(k<seq.length?'f':'')+'">'+(k<seq.length?PICIMG[seq[k]]:'')+'</i>';
  $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+esc(title)+'</h2></div><div class="pad"><p class="small" style="text-align:center;margin:0 0 4px">'+esc(hint)+'</p><div class="pdots">'+dots+'</div><div class="pgrid">'+PICIMG.map(function(e,k){return '<button data-k="'+k+'">'+e+'</button>'}).join('')+'</div>'+(extraBtn||'')+'</div></div>');
  byId('bk').onclick=onBack;
  var cl=byId('clr');if(cl)cl.onclick=function(){seq=[];render()};
  var ap=byId('ap');if(ap)ap.onclick=gate;
  document.querySelectorAll('.pgrid button').forEach(function(b){b.onclick=function(){if(seq.length>=3)return;seq.push(+b.dataset.k);if(seq.length===3)setTimeout(function(){onDone(seq.slice(),render,function(){seq=[]})},180);else render()}})}
 render()}
function picLogin(i){view='piclogin';var p=S.profiles[i];setCol('#2b3bd6','#e1e5ff');
 picGrid(esc(p.name)||T('parents'),T('picEnter'),function(seq,redraw,reset){if(seq.join(',')===(p.pic||[]).join(',')){loadLive(i);home()}else{toast(T('picWrong'));beep(0);reset();redraw()}},function(){S.profiles.length>1?who():start()},'<button class="link" id="ap">'+T('askParent')+'</button>')}
function setPicFlow(i){view='setpic';
 picGrid(T('setPic'),T('setPic'),function(s1){
  picGrid(T('picAgain'),T('picAgain'),function(s2,redraw,reset){if(s1.join(',')===s2.join(',')){S.profiles[i].pic=s1;save();toast(T('childSaved'));editChild(i)}else{toast(T('picNoMatch'));reset();redraw()}},function(){editChild(i)},'<button class="link" id="clr">'+T('picClear')+'</button>')
 },function(){editChild(i)},'<button class="link" id="clr">'+T('picClear')+'</button>')}

/* ---------- ملفّات الأطفال ---------- */
function editChild(i){view='editchild';var isNew=(i<0),p=isNew?{name:'',avatar:0,pic:null}:S.profiles[i],selAv=p.avatar||0;
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+(isNew?T('addChild'):T('editChild'))+'</h2></div><div style="height:12px"></div>'+
 '<div class="card"><h3>'+T('childName')+'</h3><input id="nm" style="direction:rtl;font-family:Hafs,Alegreya,Amiri,serif;letter-spacing:0;text-transform:none" maxlength="20" placeholder="'+T('namePh')+'" value="'+esc(p.name||'')+'"></div>'+
 '<div class="card"><h3>'+T('avatar')+'</h3><div class="pgrid" id="avg">'+AVA.map(function(a,k){return '<button data-k="'+k+'" class="'+(k===selAv?'sel':'')+'">'+a+'</button>'}).join('')+'</div></div>'+
 (isNew?'':'<div class="card"><h3>'+T('picLock')+'</h3><p class="small" style="margin:0 0 8px">'+(p.pic?T('picLockOn'):T('picLockOff'))+'</p><button class="btn y" id="sp">'+T('setPic')+'</button>'+(p.pic?'<button class="btn" id="rp" style="background:var(--soft)">'+T('picRemove')+'</button>':'')+'</div>')+
 '<div class="card"><button class="btn" id="sv">'+T('saveB')+'</button>'+(!isNew&&S.profiles.length>1?'<button class="btn" id="del" style="background:var(--pink)">'+T('delChild')+'</button>':'')+'</div><div style="height:10px"></div></div>');
 byId('bk').onclick=parents;
 document.querySelectorAll('#avg button').forEach(function(b){b.onclick=function(){selAv=+b.dataset.k;document.querySelectorAll('#avg button').forEach(function(x){x.className=''});b.className='sel'}});
 if(byId('sp'))byId('sp').onclick=function(){p.name=byId('nm').value.trim().slice(0,20);p.avatar=selAv;save();setPicFlow(i)};
 if(byId('rp'))byId('rp').onclick=function(){S.profiles[i].pic=null;save();toast(T('childSaved'));editChild(i)};
 byId('sv').onclick=function(){var nm=byId('nm').value.trim().slice(0,20);if(isNew){S.profiles.push({id:'p'+Date.now(),name:nm||T('newChild'),avatar:selAv,pic:null,data:{}});save();toast(T('childSaved'));parents()}else{p.name=nm;p.avatar=selAv;save();toast(T('childSaved'));parents()}};
 var db=byId('del');if(db){var dc=false;db.onclick=function(){if(!dc){dc=true;db.textContent=T('delConfirm');return}delChild(i)}}}
function delChild(i){S.profiles.splice(i,1);if(S.active>=S.profiles.length)S.active=S.profiles.length-1;if(S.active<0)S.active=0;loadLive(S.active);parents()}

/* ---------- 🛒 العروض ---------- */
function offers(from){view='offers';offersFrom=from||'home';setCol('#1fb58a','#d6f5ea');
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('offersTitle')+'</h2></div><div style="height:12px"></div>'+
 '<p class="small" style="padding:0 16px 8px;text-align:center">'+T('offersIntro')+'</p>'+
 LEVELS.map(function(l){var here=l.id===YEAR.id;return '<div class="offer'+(here?' here':'')+'"><span class="ol"><b>'+(isFr()?l.fr:l.ar)+' ('+l.id+')'+(here?' <span class="tag">'+T('thisApp')+'</span>':'')+'</b><small class="small">'+T('fullPack')+' · '+l.price+' '+CUR+'</small></span><button class="ob" data-id="'+l.id+'">'+T('choose')+'</button></div>'}).join('')+
 '<h3 style="margin:6px 16px 10px">'+T('packsTitle')+'</h3>'+
 PACKS.map(function(p,i){return '<div class="offer"><span class="ol"><b>'+(isFr()?p.fr:p.ar)+'</b><small class="small">'+(isFr()?p.frS:p.arS)+'</small></span><button class="ob" data-p="'+i+'">'+T('order')+'</button></div>'}).join('')+
 '<p class="small" style="padding:4px 16px 24px;text-align:center">'+T('devCode')+DEV+'</p></div>');
 byId('bk').onclick=function(){offersFrom==='parents'?parents():home()};
 document.querySelectorAll('.offer [data-id]').forEach(function(b){b.onclick=function(){offerLevel(b.dataset.id)}});
 document.querySelectorAll('.offer [data-p]').forEach(function(b){b.onclick=function(){commander(+b.dataset.p===2?LEVELS.map(function(l){return l.id}).join(','):YEAR.id)}})}
function offerLevel(id){view='offerlvl';var L=null;LEVELS.forEach(function(x){if(x.id===id)L=x});var subs=SUBS[id]||[],nm=isFr()?L.fr:L.ar;setCol('#1fb58a','#d6f5ea');
 var installed=(id===YEAR.id);
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+nm+' ('+id+')</h2></div><div style="height:12px"></div>'+
 /* الخطوة 1 : تنزيل التّطبيق */
 '<div class="card"><h3>'+T('dlStep')+'</h3><p class="small" style="margin:0 0 8px">'+(installed?T('dlHere'):T('dlNote'))+'</p>'+
  (installed?'<div class="row"><span>'+nm+' ('+id+')</span><span class="ok-t">'+T('on')+'</span></div>':'<button class="btn" id="dl" style="margin:0;background:var(--blue)">'+T('dlApp')+'</button>')+'</div>'+
 /* الخطوة 2 : التّفعيل */
 '<div class="card" style="padding-bottom:6px"><h3>'+T('actStep')+'</h3>'+
 '<div class="offer here" style="margin:4px 0 10px"><span class="ol"><b>'+T('packFull')+'</b><small class="small">'+T('fullPack')+'</small></span><span class="price">'+L.price+' '+CUR+'</span><button class="ob" id="opk">'+T('order')+'</button></div>'+
 '<p class="small" style="margin:0 0 6px;font-weight:700">'+T('orMatiere')+'</p>'+
 subs.map(function(s,i){return '<div class="offer" style="margin:0 0 8px"><span class="ol"><b>'+(isFr()?s[2]:s[1])+'</b></span><button class="ob" data-si="'+i+'">'+T('order')+'</button></div>'}).join('')+
 '<p class="small" style="margin:2px 0 0;text-align:center">'+T('matNote')+'</p></div>'+
 '<button class="link" id="site">'+T('seeSite')+'</button>'+
 '<p class="small" style="padding:8px 16px 24px;text-align:center">'+T('devCode')+DEV+'</p></div>');
 byId('bk').onclick=function(){offers(offersFrom)};
 if(byId('dl'))byId('dl').onclick=function(){openExt(dlUrl(id))};
 byId('site').onclick=function(){openExt(SITE)};
 byId('opk').onclick=function(){commander(id)};
 document.querySelectorAll('.offer [data-si]').forEach(function(b){b.onclick=function(){commander(id,subs[+b.dataset.si][0])}})}

/* ---------- بوّابة الأولياء : رمز PIN من 4 أرقام ---------- */
function pinPad(title,hint,cb,opts){opts=opts||{};view='pin';var code='';
 var dots='';for(var i=0;i<4;i++)dots+='<i></i>';
 var keys='';[1,2,3,4,5,6,7,8,9].forEach(function(d){keys+='<button data-d="'+d+'">'+d+'</button>'});
 keys+='<button class="kb" id="clr">⌫</button><button class="k0" data-d="0">0</button><button class="kb"></button>';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+esc(title)+'</h2></div><div class="pad" style="flex:1"><p class="small" style="text-align:center">'+esc(hint||'')+'</p><div class="dots4">'+dots+'</div><div class="keypad">'+keys+'</div>'+(opts.forgot?'<button class="link" id="fg">'+T('pinForgot')+'</button>':'')+'</div></div>');
 byId('bk').onclick=opts.back||start;
 function upd(){var ds=document.querySelectorAll('.dots4 i');for(var i=0;i<4;i++)ds[i].className=(i<code.length?'f':'')}
 function reset(){code='';upd()}
 document.querySelectorAll('.keypad button[data-d]').forEach(function(b){b.onclick=function(){if(code.length>=4)return;code+=b.dataset.d;upd();if(code.length===4)setTimeout(function(){cb(code,reset)},140)}});
 byId('clr').onclick=function(){if(code.length)code=code.slice(0,-1);upd()};
 if(opts.forgot&&byId('fg'))byId('fg').onclick=mathGate}
function gate(){if(!S.pin)pinSetup(start);else pinPad(T('parents'),T('pinEnter'),function(code,reset){if(code===S.pin)parents();else{toast(T('pinWrong'));beep(0);reset()}},{forgot:true,back:start})}
function pinSetup(back){pinPad(T('pinChange'),T('pinSet'),function(c1){pinPad(T('pinChange'),T('pinConfirm'),function(c2,reset){if(c1===c2){S.pin=c1;save();toast(T('pinSaved'));parents()}else{toast(T('pinNoMatch'));reset()}},{back:gate})},{back:back||parents})}
function mathGate(){view='gate';var a=R(6,9),b=R(6,9),ans=a*b,opts=shuf([ans,ans+a,ans-b,ans+1,ans-2,ans+10,ans+b]).slice(0,6);if(opts.indexOf(ans)<0)opts[R(0,5)]=ans;
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('parents')+'</h2></div><div class="card" style="margin-top:16px"><h3>'+T('parentsOnly')+'</h3><p class="small">'+T('gateQ')+'</p><div class="big">'+a+' × '+b+' = ?</div><div class="gate">'+opts.map(function(o){return '<button>'+o+'</button>'}).join('')+'</div></div></div>');
 byId('bk').onclick=start;
 document.querySelectorAll('.gate button').forEach(function(x){x.onclick=function(){if(+x.textContent===ans)parents();else{toast(T('wrongAns'));start()}}})}

function parents(){view='parents';setCol('#2b3bd6','#e1e5ff');var sp=S.speed||'slow';
 var ver=(A&&A.appVersion&&A.appVersion())||window.APPV||'2.5';
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('parents')+'</h2><button class="lg" id="lg" style="margin:0">'+T('lang')+'</button></div><div style="height:14px"></div>'+
 '<div class="card"><button class="btn y" id="of" style="margin:0">'+T('offersBtn')+'</button><button class="btn" id="st" style="background:var(--green)">'+T('statsBtn')+'</button></div>'+
 /* ملفّات الأطفال */
 '<div class="card"><h3>'+T('profilesTitle')+'</h3><div class="plist">'+S.profiles.map(function(p,i){return '<div class="row"><span>'+(AVA[p.avatar]||AVA[0])+' '+(esc(p.name)||'★')+(i===S.active?' <span class="tag">'+T('active')+'</span>':'')+(p.pic?' 🔒':'')+'</span><button class="ib" data-e="'+i+'" style="background:var(--c2);color:var(--c);width:40px;height:40px;font-size:18px">✎</button></div>'}).join('')+'</div>'+
 '<button class="btn" id="add">'+T('addChild')+'</button>'+(S.profiles.length>1?'<button class="btn y" id="sw">'+T('switchChild')+'</button>':'')+'</div>'+
 /* وتيرة التّحدّي */
 '<div class="card"><h3>'+T('speedTitle')+'</h3><p class="small" style="margin:0 0 8px">'+T('speedHint')+'</p><div class="seg">'+
  [['slow',T('speedSlow')],['normal',T('speedNormal')],['fast',T('speedFast')]].map(function(o){return '<button data-sp="'+o[0]+'" class="'+(sp===o[0]?'on':'')+'">'+o[1]+'</button>'}).join('')+'</div></div>'+
 /* رمز الأولياء */
 '<div class="card"><button class="btn" id="pin" style="margin:0;background:var(--soft)">'+T('pinChange')+'</button></div>'+
 /* التّفعيل */
 '<div class="card"><h3>'+T('activ')+'</h3><p class="small" style="margin:0 0 6px">'+T('activTxt')+'</p><div class="code" id="dv">'+DEV+'</div>'+
 '<button class="btn y" id="cm">'+T('orderCode')+'</button><button class="link" id="sh">'+T('sendWa')+'</button>'+
 '<div style="margin-top:14px"><input id="cd" placeholder="'+T('codePh')+'" autocomplete="off" autocapitalize="off" spellcheck="false" style="direction:ltr;font-family:Alegreya,monospace;letter-spacing:0"><button class="btn" id="ok">'+T('activate')+'</button></div></div>'+
 '<div class="card"><h3>'+T('activated')+'</h3>'+(S.codes[YEAR.id+'-ALL']?'<div class="row"><span>'+T('fullPack')+' — '+yTitle()+'</span><span class="ok-t">'+T('on')+'</span></div>':'')+
 YEAR.subjects.map(function(s){return '<div class="row"><span>'+sName(s)+'</span>'+(owns(s.k)?'<span class="ok-t">'+T('on')+'</span>':'<span class="no-t">'+T('off')+'</span>')+'</div>'}).join('')+'</div>'+
 '<p class="small" style="text-align:center;padding:0 16px 20px">Najmi Kids · '+YEAR.id+' · v'+ver+'</p></div>');
 byId('bk').onclick=home;byId('st').onclick=stats;byId('of').onclick=function(){goOffers('parents')};
 byId('lg').onclick=function(){S.lang=isFr()?'ar':'fr';save();applyLang();parents()};
 document.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){editChild(+b.dataset.e)}});
 byId('add').onclick=function(){editChild(-1)};if(byId('sw'))byId('sw').onclick=who;
 document.querySelectorAll('[data-sp]').forEach(function(b){b.onclick=function(){S.speed=b.dataset.sp;save();document.querySelectorAll('[data-sp]').forEach(function(x){x.className=''});b.className='on'}});
 byId('pin').onclick=function(){pinSetup(parents)};
 byId('cm').onclick=function(){commander()};
 byId('sh').onclick=function(){var t=T('waMsg')(YEAR.id,DEV);try{if(A.openUrl){A.openUrl('https://wa.me/'+SELLER_WA+'?text='+encodeURIComponent(t));return}}catch(e){}toast(T('devCode')+DEV+' — '+SELLER_TEL)};
 var cd=byId('cd'),okb=byId('ok');
 okb.onclick=function(){if(okb.disabled)return;okb.disabled=true;
  tryCode(cd.value).then(function(p){okb.disabled=false;if(!p){toast(T('badCode'));return}
   toast(p==='ALL'?T('packOk'):T('subjOk')(sName(YEAR.subjects.filter(function(s){return s.k===p})[0])));beep(1);parents()})
  .catch(function(){okb.disabled=false;toast(T('badCode'))})}}

/* ---------- 📊 إحصائيّات الطّفل ---------- */
function stats(){view='stats';var q=0,ok=0,t=0,days=0;Object.keys(S.log).forEach(function(d){var L=S.log[d];q+=L.q;ok+=L.ok;t+=L.t;if(L.q)days++});
 var rate=q?Math.round(ok/q*100):0,D=[],mx=1,now=new Date();
 for(var i=6;i>=0;i--){var d=new Date(now.getTime()-i*864e5),k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),L=S.log[k]||{q:0,ok:0};D.push([d,L]);if(L.q>mx)mx=L.q}
 var dn=isFr()?['D','L','M','M','J','V','S']:['أح','إث','ثل','أر','خم','جم','سب'];
 var tile=function(v,l){return '<div class="tile"><b>'+v+'</b><small>'+l+'</small></div>'};
 $('<div class="scr"><div class="top"><button class="ib" id="bk">'+bk()+'</button><h2>'+T('stats')+'</h2></div><div style="height:14px"></div>'+
 (q?'':'<div class="card"><p class="small" style="margin:0">'+T('noData')+'</p></div>')+
 '<div class="card"><h3>'+T('sum')+'</h3><div class="tiles">'+tile(S.stars+' ★',T('stars'))+tile(q,T('answered'))+tile(rate+'%',T('rate'))+tile(Math.round(t/60)+' '+T('min'),T('time'))+tile(days,T('days'))+'</div></div>'+
 '<div class="card"><h3>'+T('week')+'</h3><div class="wk">'+D.map(function(x){var L=x[1],h=Math.round(L.q/mx*100),g=L.q?Math.round(L.ok/L.q*100):0;return '<div><span class="v">'+(L.q||'')+'</span><i style="height:'+Math.max(h,3)+'%;background:'+(g>=70?'var(--green)':g>=50?'var(--sun)':L.q?'var(--pink)':'var(--line)')+'"></i><small>'+dn[x[0].getDay()]+'</small></div>'}).join('')+'</div></div>'+
 YEAR.subjects.map(function(s){var a=S.att[s.k]||{q:0,ok:0},r=a.q?Math.round(a.ok/a.q*100):0,dd=0,w=[];s.L.forEach(function(l,j){var b=S.best[s.k+j];if(b)dd++;if(b!=null&&b<2)w.push(l.t)});
  return '<div class="card"><h3 style="color:'+s.c+'">'+sName(s)+'</h3>'+
  '<div class="row"><span>'+T('done')+'</span><b>'+dd+' / '+s.L.length+'</b></div>'+
  '<div class="row"><span>'+T('rate')+'</span><b>'+(a.q?r+'% ('+a.ok+'/'+a.q+')':'—')+'</b></div><div class="bar" style="margin:0 0 6px"><i style="width:'+r+'%;background:'+s.c+'"></i></div>'+
  '<div class="row"><span>'+T('bestChal')+'</span><b>'+(S.ch[s.k]?'⚡ '+S.ch[s.k]:'—')+'</b></div>'+
  '<div class="row"><span>'+T('examG')+'</span><b style="direction:ltr">'+[0,1,2].map(function(x){var e=S.ex[s.k+x];return e?e.best+'/10':'—'}).join(' · ')+'</b></div>'+
  (w.length?'<p class="small" style="margin:6px 0 0" dir="rtl">'+T('review')+w.map(esc).join('، ')+'</p>':'')+'</div>'}).join('')+
 '<div style="height:10px"></div></div>');
 byId('bk').onclick=parents}

/* زرّ الرّجوع في أندرويد */
window.appBack=function(){if(view==='home'||view==='who'||view==='piclogin'){if(Date.now()-(window._bk||0)<2000)return 'exit';window._bk=Date.now();toast(T('exitApp'));return 'stay'}
 if(view==='quiz'||view==='result'){subject(Q.i);return 'stay'}
 if(['chalintro','chal','chalres','exams'].indexOf(view)>=0&&cur){subject(cur.s);return 'stay'}
 if(['examintro','exam','examres'].indexOf(view)>=0&&cur){exams(cur.s);return 'stay'}
 if(view==='game'||view==='gameres'){gameLeave();return 'stay'}
 if(view==='stats'){parents();return 'stay'}
 if(view==='offerlvl'){offers(offersFrom);return 'stay'}
 if(view==='offers'){offersFrom==='parents'?parents():home();return 'stay'}
 if(view==='editchild'||view==='setpic'){parents();return 'stay'}
 if(view==='gate'||view==='pin'){start();return 'stay'}
 home();return 'stay'};
window.NAJMI={dev:function(){return DEV}};
start();
})();
