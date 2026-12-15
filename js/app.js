const IMG={
 "s18": "images/supplements/max-power-whey-protein.jpg",
 "s3": "images/supplements/gorilla-pre-workout.jpg",
 "s14": "images/supplements/skull-pre-workout.jpg",
 "s8": "images/supplements/dragon-creatine.jpg",
 "s13": "images/supplements/citrulline-malate.jpg",
 "s30": "images/supplements/extreme-whey.jpg",
 "s20": "images/supplements/nutra-mass-hpp-medicine.jpg",
 "s10": "images/supplements/unlimited-mass-gainer.jpg",
 "s31": "images/supplements/isolate.jpg",
 "s29": "images/supplements/extreme-mass-gainer.jpg",
 "s15": "images/supplements/big-ramy-red-rex-big-whey.jpg",
 "s9": "images/supplements/drako-carb-carbohydrate.jpg",
 "s11": "images/supplements/force-creatine-83.jpg",
 "s26": "images/supplements/super-muscle-mass.jpg",
 "s23": "images/supplements/crea-power.jpg",
 "s24": "images/supplements/pure-creatine-monohydrate.jpg",
 "s22": "images/supplements/aen-advanced-carbo-blast.jpg",
 "s25": "images/supplements/premium-pre-hell.jpg",
 "s12": "images/supplements/dy-creatine.jpg",
 "s19": "images/supplements/furious-mass.jpg",
 "s2": "images/supplements/crea-power-blue.jpg",
 "s5": "images/supplements/scoop-creatine.jpg",
 "s21": "images/supplements/gofood-vegan-pea-rice-protein.jpg",
 "s16": "images/supplements/hydroxycut-hardcore-muscletech.jpg",
 "s1": "images/supplements/novogen-100-whey-protein.jpg",
 "s7": "images/supplements/pre-workout.jpg",
 "s17": "images/supplements/force-creatine-166.jpg",
 "s4": "images/supplements/unlimited-whey-complex.jpg",
 "s27": "images/supplements/muscle-show-mass-gainer.jpg",
 "s6": "images/supplements/big-ramy-beef-aminos.jpg",
 "g8": "images/gym/gym-8.jpg",
 "g5": "images/gym/gym-5.jpg",
 "g6": "images/gym/gym-6.jpg",
 "g4": "images/gym/gym-4.jpg",
 "g7": "images/gym/gym-7.jpg",
 "g9": "images/gym/gym-9.jpg",
 "g1": "images/gym/gym-1.jpg",
 "g3": "images/gym/gym-3.jpg",
 "g2": "images/gym/gym-2.jpg",
 "logo": "images/logo.jpg",
 "coach": "images/coach.jpg"
};
const $=s=>document.querySelector(s),O='201040931001',D='201092654068';
let lg='ar';try{lg=localStorage.getItem('l')||'ar'}catch(e){}
const T={ar:{n1:'الباقات',n2:'برايفت ترينج',n3:'أنظمة التمرين',n4:'حاسبة السعرات',n5:'المكملات',n6:'تواصل معنا',n7:'معلومات تفيدك',n8:'صور الجيم',n9:'رأيك يهمنا',
h1:'ابني جسمك في Forma Gym',h2:'حديد • فيتنس • وزومبا للسيدات',book:'احجز على واتساب',plS:'الأسعار على واتساب، اختار الباقة وهتكلم الأونر مباشرة.',
sess:' حصة في الشهر',unl:'مفتوح طول الشهر',inc:['كابتن بيتابع معاك','خطة تمرين','خطة غذائية'],ask:'اشترك',
ptS:'تدريب فردي مع كابتن حسام، كل حاجة في مكان واحد.',ptl:['حصص فردية','خطة تمرين مخصصة','خطة غذائية','قياس InBody','حضوري أو أونلاين'],ptb:'اسأل عن البرايفت',
spS:'اختار النظام اللي يناسب أيام تمرينك وهدفك.',day:'اليوم ',
caS:'تقدير تقريبي لسعراتك وماكروز يومك. مش بديل لتقييم الكابتن.',ge:'النوع',ma:'ذكر',fe:'أنثى',ag:'السن',he:'الطول (سم)',we:'الوزن (كجم)',ac:'النشاط',a1:'خامل',a2:'خفيف (1-3 أيام)',a3:'متوسط (3-5 أيام)',a4:'عالي (6-7 أيام)',go:'الهدف',g1:'تنشيف',g2:'ثبات',g3:'تضخيم',cc:'احسب',
r1:'معدل الحرق (BMR)',r2:'السعرات اليومية',r3:'بروتين',r4:'كارب',r5:'دهون',r6:'مياه (لتر)',cs:'ابعت نتيجتك لكابتن حسام',cm:'السلام عليكم، حسبت سعراتي: ',
shS:'اضغط على المنتج لتطلبه على واتساب.',all:'الكل',c1:'بروتين',c2:'كرياتين',c3:'ماس جينر',c4:'كارب',c5:'أمينو وبري ورك أوت',sq:'ابحث عن مكمل...',ord:'اطلب على واتساب',om:'السلام عليكم، عايز أطلب: ',
coT:'صاحب Forma Gym ومدربك الأول. بيتابع معاك خطتك خطوة بخطوة، رجالي وحريمي.',
dis:'معلومات عامة وليست بديلاً عن استشارة طبية. استشر الكابتن أو طبيبك قبل أي مكمل.',
fbS:'اكتب رأيك في الجيم وابعته للأونر على واتساب.',fn:'اسمك',ft:'رأيك في الجيم...',snd:'ابعت الرأي',fm:'تقييم جديد لـ Forma Gym: ',
mh:'مواعيد الرجال',wh:'مواعيد السيدات',fri:'بعد صلاة الجمعة – 9 م',cl:'إجازة',mp:'الموقع على Google Maps',call:'اتصل',wm:'السلام عليكم، عايز أستفسر عن Forma Gym',
om_:'رجال: مفتوح',cm_:'رجال: مقفول',ow:'سيدات: مفتوح',cw:'سيدات: مقفول',
D:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],ap:['ص','م'],ex:'ايه ده؟'},
en:{n1:'Plans',n2:'Private training',n3:'Workout splits',n4:'Calorie calculator',n5:'Supplements',n6:'Contact',n7:'Good to know',n8:'Gym photos',n9:'Your feedback',
h1:'Build your body at Forma Gym',h2:'Iron • Fitness • Women’s Zumba',book:'Book on WhatsApp',plS:'Prices on WhatsApp: pick a plan and chat with the owner directly.',
sess:' sessions / month',unl:'Unlimited all month',inc:['A coach follows your progress','Training plan','Nutrition plan'],ask:'Join',
ptS:'One-on-one coaching with Coach Hossam, everything in one place.',ptl:['One-on-one sessions','Custom training plan','Nutrition plan','InBody scan','In person or online'],ptb:'Ask about private training',
spS:'Pick the split that fits your training days and goal.',day:'Day ',
caS:'A rough estimate of your calories and macros. Not a replacement for the coach’s assessment.',ge:'Gender',ma:'Male',fe:'Female',ag:'Age',he:'Height (cm)',we:'Weight (kg)',ac:'Activity',a1:'Sedentary',a2:'Light (1-3 days)',a3:'Moderate (3-5 days)',a4:'High (6-7 days)',go:'Goal',g1:'Cut',g2:'Maintain',g3:'Bulk',cc:'Calculate',
r1:'BMR',r2:'Daily calories',r3:'Protein',r4:'Carbs',r5:'Fat',r6:'Water (L)',cs:'Send results to Coach Hossam',cm:'Hi, my calculator results: ',
shS:'Tap a product to order it on WhatsApp.',all:'All',c1:'Protein',c2:'Creatine',c3:'Mass gainer',c4:'Carbs',c5:'Amino & pre-workout',sq:'Search supplements...',ord:'Order on WhatsApp',om:'Hi, I’d like to order: ',
coT:'Owner of Forma Gym and your head coach. He follows your plan step by step, for men and women.',
dis:'General information, not medical advice. Ask the coach or your doctor before any supplement.',
fbS:'Write your review and send it to the owner on WhatsApp.',fn:'Your name',ft:'Your feedback...',snd:'Send feedback',fm:'New Forma Gym review: ',
mh:'Men’s hours',wh:'Women’s hours',fri:'After Friday prayer – 9 PM',cl:'Closed',mp:'Open in Google Maps',call:'Call',wm:'Hi, I have a question about Forma Gym',
om_:'Men: open now',cm_:'Men: closed',ow:'Women: open now',cw:'Women: closed',
D:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],ap:['AM','PM'],ex:'What is it?'}};
const t=k=>T[lg][k];
const wa=(m,n=O)=>'https://wa.me/'+n+'?text='+encodeURIComponent(m);
const SP=[['Arnold Split',[['صدر + ظهر','Chest + Back'],['كتف + دراعات','Shoulders + Arms'],['رجل + بطن','Legs + Abs']],'ثلاثة أيام تتكرر مرتين: كل عضلة بتتضرب مرتين في الأسبوع. للمتقدمين (6 أيام).','Three days repeated twice: each muscle hit twice a week. Advanced (6 days).'],
['Push / Pull / Legs',[['Push: صدر + كتف + ترايسبس','Push: Chest + Shoulders + Triceps'],['Pull: ظهر + باي + كتف خلفي','Pull: Back + Biceps + Rear delts'],['Legs: رجل كاملة','Legs: Full legs']],'يوم دفع ويوم سحب ويوم رجل. 3 أيام أو 6 لو اتكرروا.','A push day, a pull day and a leg day. 3 days, or 6 if repeated.'],
['Upper / Lower',[['Upper: الجزء العلوي كله','Upper: Whole upper body'],['Lower: الجزء السفلي كله','Lower: Whole lower body'],['Upper','Upper'],['Lower','Lower']],'العلوي (صدر وظهر وكتف ودراعات) واليوم اللي بعده السفلي. 4 أيام، مناسب للمبتدئ والمتوسط.','Upper body (chest, back, shoulders, arms), then lower body. 4 days, great for beginners and intermediates.'],
['Super Split',[['صدر','Chest'],['ظهر','Back'],['كتف','Shoulders'],['دراعات','Arms'],['رجل','Legs']],'يوم لكل عضلة بحجم تمرين عالي. 5 أيام، للمتقدمين.','One muscle per day with high volume. 5 days, for advanced lifters.'],
['Full Body',[['جسم كامل','Full body'],['جسم كامل','Full body'],['جسم كامل','Full body']],'تمرن الجسم كله في كل مرة. 3 أيام، الأنسب للمبتدئين.','Train everything each session. 3 days, best for beginners.']];
const P=[[1,'Novogen 100% Whey Protein','w'],[4,'Unlimited Whey Complex','w'],[15,'Big Ramy Red Rex Big Whey','w'],[18,'Max Power Whey Protein','w'],[30,'Extreme Whey','w'],[31,'Isolate','w'],[21,'GoFood Vegan Pea & Rice Protein','w'],
[2,'Crea Power (Blue)','c'],[23,'Crea Power','c'],[5,'Scoop Creatine','c'],[8,'Dragon Creatine','c'],[11,'Force Creatine 83','c'],[17,'Force Creatine 166','c'],[12,'DY Creatine','c'],[24,'Pure Creatine Monohydrate','c'],
[10,'Unlimited Mass Gainer','m'],[19,'Furious Mass','m'],[20,'Nutra Mass (HPP Medicine)','m'],[26,'Super Muscle Mass','m'],[27,'Muscle Show Mass Gainer','m'],[29,'Extreme Mass Gainer','m'],
[9,'Drako Carb Carbohydrate','k'],[22,'AEN Advanced Carbo Blast','k'],
[6,'Big Ramy Beef Aminos','a'],[13,'Citrulline Malate','a'],[25,'Premium Pre-Hell','a'],[3,'Gorilla Pre-Workout','a'],[7,'Pre-Workout','a'],[14,'Skull Pre-Workout','a'],[16,'Hydroxycut Hardcore & MuscleTech','a']];
const IN=[['البروتين','Protein','يبني العضلات ويصلّحها. الهدف التقريبي من 1.6 إلى 2.2 جم لكل كجم من وزنك يومياً. المكمل بيكمّل الأكل ومش بديله.','Builds and repairs muscle. Aim for roughly 1.6–2.2 g per kg of bodyweight daily. Supplements fill gaps, they don’t replace food.'],
['الكارب','Carbs','وقود الجسم والتمرين. بيتخزن في العضلات كجلايكوجين، ومفيد قبل التمرين وبعده.','Fuel for body and training. Stored in muscle as glycogen, useful before and after workouts.'],
['الكرياتين','Creatine','مونوهيدرات من أكتر المكملات اللي اتدرست: بيزوّد القوة والأداء. الجرعة المعتادة 3 إلى 5 جم يومياً مع مياه كفاية.','Monohydrate is one of the most studied supplements and supports strength and performance. Usual dose is 3–5 g daily with enough water.'],
['وايت ولا أيزوليت؟','Whey vs Isolate','الوايت سريع الهضم وسعره مناسب. الأيزوليت أنقى: لاكتوز وكارب أقل.','Whey digests fast and costs less. Isolate is purer: less lactose and carbs.'],
['الماس جينر','Mass gainer','سعرات عالية (بروتين وكارب) لمن يصعب عليه زيادة الوزن بالأكل العادي.','High calories (protein and carbs) for people who struggle to gain weight from regular food.']];
const H={m:{6:[480,1680],2:[480,1680],0:[960,1680],1:[960,1680],3:[960,1680],4:[480,1560],5:[780,1260]},w:{6:[660,1200],2:[660,1200],4:[660,1200],0:[540,930],1:[540,930],3:[540,930]}};
let sp=0,cat='all',lastC=null;
function fm(m){m%=1440;const h=m/60|0,i=m%60;return(h%12||12)+(i?':'+String(i).padStart(2,'0'):'')+' '+t('ap')[h<12?0:1]}
function isOpen(g,d,n){const a=H[g][d];if(a&&n>=a[0]&&n<a[1])return 1;const p=H[g][(d+6)%7];return p&&p[1]>1440&&n<p[1]-1440?1:0}
function badge(){const p=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),g=k=>p.find(x=>x.type==k).value;
const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),n=(g('hour')%24)*60+ +g('minute'),a=isOpen('m',d,n),b=isOpen('w',d,n);
$('#st').innerHTML=`<span class="pill ${a?'y':'n'}">${t(a?'om_':'cm_')}</span><span class="pill ${b?'y':'n'}">${t(b?'ow':'cw')}</span>`}
function hours(){const o=[6,0,1,2,3,4,5];$('#hm').innerHTML=o.map(d=>`<tr><td>${t('D')[d]}</td><td>${d==5?t('fri'):fm(H.m[d][0])+' – '+fm(H.m[d][1])}</td></tr>`).join('');
$('#hw2').innerHTML=o.map(d=>`<tr><td>${t('D')[d]}</td><td>${H.w[d]?fm(H.w[d][0])+' – '+fm(H.w[d][1]):t('cl')}</td></tr>`).join('')}
function plans(){const n=[12,16,20],L=[...n.map(x=>[x+t('sess'),x+' '+(lg=='ar'?'حصة':'sessions')]),[t('unl'),t('unl')]];
$('#pl').innerHTML=L.map(x=>`<div class="card rv"><div class="k">${x[0]}</div><ul style="padding-inline-start:20px;color:var(--m)">${t('inc').map(i=>`<li>${i}</li>`).join('')}</ul><a class="b" target="_blank" rel="noopener" href="${wa((lg=='ar'?'السلام عليكم، عايز أشترك في باقة ':'Hi, I want to join the plan: ')+x[0])}">${t('ask')}</a></div>`).join('')}
function splits(){$('#spt').innerHTML=SP.map((s,i)=>`<button class="${i==sp?'on':''}" data-s="${i}">${s[0]}</button>`).join('');const s=SP[sp],a=lg=='ar'?0:1;
$('#spb').innerHTML=`<p>${s[2+a]}</p><div class="grid">${s[1].map((d,i)=>`<div class="card" style="background:var(--c2)"><b style="color:var(--r)">${t('day')}${i+1}</b><br>${d[a]}</div>`).join('')}</div>`}
function shop(){$('#sht').innerHTML=[['all','all'],['w','c1'],['c','c2'],['m','c3'],['k','c4'],['a','c5']].map(c=>`<button class="${cat==c[0]?'on':''}" data-c="${c[0]}">${t(c[1])}</button>`).join('');
const q=$('#q').value.toLowerCase();$('#shg').innerHTML=P.filter(p=>(cat=='all'||p[2]==cat)&&p[1].toLowerCase().includes(q)).map(p=>`<div class="card pr rv v"><img loading="lazy" alt="${p[1]}" src="${IMG['s'+p[0]]}"><b dir="ltr">${p[1]}</b><a class="b g" target="_blank" rel="noopener" href="${wa(t('om')+p[1])}">${t('ord')}</a></div>`).join('')}
function info(){const a=lg=='ar'?0:1;$('#inf').innerHTML=IN.map(i=>`<div class="card rv"><h3 style="margin-top:0;color:var(--r)">${i[a]}</h3><p style="color:var(--m)">${i[2+a]}</p></div>`).join('')}
function calc(){const g=$('#ge').value,a=+$('#ag').value,h=+$('#he').value,w=+$('#we').value,ac=+$('#ac').value,go=+$('#go').value;if(!(a&&h&&w))return;
const bmr=10*w+6.25*h-5*a+(g=='m'?5:-161),kc=Math.round(bmr*ac*go),pr=Math.round(w*(go<1?2.2:2)),ft=Math.round(kc*.25/9),cb=Math.max(0,Math.round((kc-pr*4-ft*9)/4)),wt=(w*.035).toFixed(1);lastC={bmr:Math.round(bmr),kc,pr,cb,ft,wt};showC()}
function showC(){const r=lastC;if(!r){$('#co').innerHTML='<p class="s">⬅</p>';return}
const row=(k,v)=>`<tr><td>${t(k)}</td><td><b>${v}</b></td></tr>`;
$('#co').innerHTML=`<div class="k">${r.kc} kcal</div><table>${row('r1',r.bmr+' kcal')+row('r3',r.pr+' g')+row('r4',r.cb+' g')+row('r5',r.ft+' g')+row('r6',r.wt)}</table><p><a class="b g" target="_blank" rel="noopener" href="${wa(t('cm')+`${r.kc} kcal, P ${r.pr}g, C ${r.cb}g, F ${r.ft}g`)}">${t('cs')}</a></p>`}
function ap(){const d=document.documentElement;d.lang=lg;d.dir=lg=='ar'?'rtl':'ltr';$('#lb2').textContent=lg=='ar'?'EN':'عربي';
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('#q').placeholder=t('sq');$('#fn').placeholder=t('fn');$('#ft').placeholder=t('ft');
$('#hw').textContent=t('book');$('#hw').href=wa(t('wm'));$('#ptb').textContent=t('ptb');$('#ptb').href=wa(t('ptb'));$('#cw').textContent=t('book');$('#cw').href=wa(t('wm'));
$('#c1t').textContent='WhatsApp';$('#c1').href=wa(t('wm'));$('#c2t').textContent=t('call')+' 01040931001';$('#c2').href='tel:+201040931001';$('#fw').href=wa(t('wm'));$('#fw').target='_blank';
$('#ptl').innerHTML=t('ptl').map(x=>`<div class="card" style="background:var(--c2)">✔ ${x}</div>`).join('');
plans();splits();shop();info();hours();badge();showC();rv()}
function rv(){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');o.unobserve(x.target)}}),{threshold:.1});document.querySelectorAll('.rv:not(.v)').forEach(e=>o.observe(e))}
$('#lg').src=IMG.logo;$('#hl').src=IMG.logo;$('#ci').src=IMG.coach;$('#hero').style.backgroundImage=`linear-gradient(#000b,#000e),url(${IMG.g7})`;$('#dv').href=wa('Hi Eng Mohamed',D);$('#dv').target='_blank';
$('#gl').innerHTML=[1,2,3,4,5,6,7,8,9].map(i=>`<img loading="lazy" alt="Forma Gym" src="${IMG['g'+i]}">`).join('');
document.addEventListener('click',e=>{const x=e.target;if(x.dataset.s){sp=+x.dataset.s;splits()}if(x.dataset.c){cat=x.dataset.c;shop()}
if(x.closest('#gl')&&x.tagName=='IMG'){$('#lb img').src=x.src;$('#lb').classList.add('on')}else if(x.closest('#lb'))$('#lb').classList.remove('on')});
$('#lb2').onclick=()=>{lg=lg=='ar'?'en':'ar';try{localStorage.setItem('l',lg)}catch(e){}ap();if(lastC)showC()};
$('#q').oninput=shop;$('#cb').onclick=calc;
$('#fsend').onclick=()=>{const n=$('#fn').value.trim(),m=$('#ft').value.trim();if(!m)return;window.open(wa(t('fm')+$('#fs').value+'/5 | '+n+' | '+m),'_blank')};
ap();setInterval(badge,60000);
