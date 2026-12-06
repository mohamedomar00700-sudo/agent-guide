/* =====================================================================
   "العروض الحالية / Current focus offers" (29 Nov 2026)
   The client asked agents to pitch ONLY a short list of services until
   they master them (laser special offers, Cellutrix course,
   Mounjaro course). Everything else stays searchable as before.
   - Adds a "focus" view, shown first and opened by default (no #hash).
   - Adds the focus offers to OFFERS (search, Noor, WhatsApp sender, study).
   - Replaces the first two call scripts (campaign lead, old data) with a
     short hook opening on these services; other services come at the end.
   To change the focus list later: edit FOCUS below (one entry per service).
   Loaded by index.html and en.html BEFORE kb-plus.js.
   ===================================================================== */
(function(){
'use strict';
if(typeof VIEWS==='undefined'||typeof SEC==='undefined'||typeof OFFERS==='undefined') return;
const EN=(typeof LANG!=='undefined'&&LANG==='en');
const L=(a,e)=>EN?e:a;
const e_=s=>(typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const SINCE='2026-11-29';
/* ---------------- dated notices (3 Dec 2026) ----------------
   Shown at the top of every page from `from` to `until` (UAE date), then they hide by themselves.
   To end one early, delete its line. */
const NOTICES=[
 {id:'waleed-leave',from:'2026-12-03',until:'2026-12-17',
  ar:'تنبيه من الكواليتي (3 ديسمبر): د. وليد شمحوط (تغذية) في إجازة، والدكتور المتواجد في المركز دلوقتي د. محمود بس. متحجزش أي ميعاد مع د. وليد. لو العميل طالب د. وليد بالاسم، قوله إنه في إجازة واعرض عليه الحجز مع د. محمود. ولو مش متأكد من مواعيد د. محمود، اسأل التيم ليدر قبل ما تأكد الميعاد.',
  en:'Notice from Quality (3 Dec): Dr. Waleed Shamhot (nutrition) is on leave, and the only doctor at the center now is Dr. Mahmoud. Don\'t book anything with Dr. Waleed. If a customer asks for Dr. Waleed by name, say he is on leave and offer a booking with Dr. Mahmoud. If you are not sure of Dr. Mahmoud\'s hours, check with your team leader before confirming.'},
 {id:'no-union-day',from:'2026-12-06',until:'2026-12-31',
  ar:'تنبيه من الكواليتي (6 ديسمبر): بتعليمات د. عماد، متجيبش سيرة عيد الاتحاد (اليوم الوطني) خالص في المكالمات ولا في رسايل الواتساب. العروض نفسها زي ما هي بنفس الأسعار وكمّل اعرضها عادي، بس قول "عندنا دلوقتي عرض خاص" أو "عروضنا الحالية".',
  en:'Notice from Quality (6 Dec): per Dr. Emad\'s instructions, don\'t mention UAE Union Day (National Day) at all on calls or in WhatsApp messages. The offers and prices stay the same, so keep promoting them, but say "we currently have a special offer" or "our current offers".'},
];
const uaeToday=()=>{ try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); }catch(e){ return new Date().toISOString().slice(0,10); } };
const liveNotices=()=>{ const t=uaeToday(); return NOTICES.filter(n=>t>=n.from&&(!n.until||t<=n.until)); };
const noticeOn=id=>liveNotices().some(n=>n.id===id);
function addNotices(){ const m=document.getElementById('main'); if(!m||m.querySelector('.kf-notice')) return; const on=liveNotices(); if(!on.length) return;
  m.insertAdjacentHTML('afterbegin',on.map(n=>`<div class="kf-notice" role="alert"><span>⚠️</span><p>${e_(L(n.ar,n.en))}</p></div>`).join('')); }

/* ---------------- offers data ---------------- */
// Laser prices from the client's message (29 Nov 2026). 3 sessions, Candela GentleMax Pro Plus, special offers.
const LASER=[
  {id:'eid_laser_3',     who:L('سيدات','Women'),area:L('فل بادي من غير البطن والضهر','Full body without belly & back'),price:555},
  {id:'eid_laser_men_3', who:L('رجال','Men'),  area:L('فل بادي من غير البطن والضهر','Full body without belly & back'),price:700},
  {id:'eid_laser_w_full',who:L('سيدات','Women'),area:L('فل بادي بالبطن والضهر','Full body with belly & back'),price:850},
  {id:'eid_laser_m_full',who:L('رجال','Men'),  area:L('فل بادي بالبطن والضهر','Full body with belly & back'),price:1000}
];
const fmtN=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const laserName=r=>L(`ليزر ${r.who} 3 جلسات ${r.area} (كانديلا) — عرض خاص`,`Laser, ${r.who}: 3 sessions, ${r.area.toLowerCase()} (Candela) — Special Offer`);
const LASER_QA=[
  [L('الجهاز ده إيه؟','Which device is it?'),L('جهاز كانديلا جنتل ماكس برو بلس، النسخة البيضا الأحدث من كانديلا، وفيه نظام تبريد بيخلي الجلسة أريح بكتير.','Candela GentleMax Pro Plus, the newest white version from Candela, with a cooling system that makes the session much more comfortable.')],
  [L('يوجع؟','Does it hurt?'),L('الإحساس بسيط ومحتمل، والجهاز فيه تبريد مع الجلسة بيخليها أريح بكتير. والأخصائية بتظبط الإعدادات حسب بشرتك.','It is a light, bearable feeling, and the device cools the skin during the session, so it is much more comfortable. The specialist sets it for your skin.')],
  [L('3 جلسات كفاية؟','Are 3 sessions enough?'),L('عدد الجلسات بيختلف حسب الشعر والبشرة، والأخصائية بتحدد ده في الاستشارة. والـ 3 جلسات دي بداية ممتازة بسعر العرض.','The number of sessions depends on the hair and skin, and the specialist decides in the consultation. These 3 sessions are a great start at the offer price.')],
  [L('يعني إيه "من غير البطن والضهر"؟','What does "without belly & back" mean?'),L('الجسم كله ما عدا البطن والضهر. ولو حابة تضيفيهم، فيه العرض التاني بالبطن والضهر (سيدات 850، رجال 1,000).','The whole body except the belly and back. To add them, take the other offer with belly & back (women 850, men 1,000).')],
  [L('ينفع أقسّط؟','Can I pay in instalments?'),L('العروض الخاصة متاحة بالتقسيط مع تابي وتمارا.','The current offers can be paid in instalments with Tabby and Tamara.')]
];
const CELL_QA=[
  [L('كام إبرة هحتاج؟','How many injections will I need?'),L('أغلب العملاء بيحتاجوا إبرة واحدة ضمن الكورس، وفي حالات قليلة حسب كمية الدهون ممكن نحتاج إبر تانية. الدكتور هو اللي بيقرر ده بعد الكشف وفحص السيكا.','Most customers need one injection in the course. In a few cases, depending on the amount of fat, more may be needed. The doctor decides after the check-up and the Seca scan.')],
  [L('بتنزّل وزن ولا مقاسات بس؟','Does it reduce weight or only inches?'),L('الإبرة بتذوّب الدهون العنيدة في المنطقة وبتفرق في المقاس. ومع المتابعة الغذائية كل أسبوع لمدة شهر، ممكن الوزن كمان ينزل من 4 لـ 8 كيلو في الشهر، بشرط الالتزام بتعليمات أخصائي التغذية والمتابعة.','The injection dissolves stubborn fat in the area and reduces its size. With weekly nutrition follow-up for a month, weight can also drop 4 to 8 kg a month, if you follow the dietitian and attend the follow-ups.')],
  [L('تنفع للدقن المزدوج (الغبغب)؟','Does it work on a double chin?'),L('أيوه، بتذوّب دهون الدقن المزدوج، وفيها هيالورونيك بيساعد الجلد يفضل مشدود مكان الدهون.','Yes. It dissolves double-chin fat, and its hyaluronic acid helps keep the skin firm where the fat was.')],
  [L('للسيلوليت ولا للدهون؟','Is it for cellulite or for fat?'),L('هي أساساً لتذويب الدهون الموضعية العنيدة. ولو الدهون في الرجلين والأفخاذ عند السيدات، بتساعد كمان في مظهر السيلوليت.','It is mainly for stubborn local fat. When the fat is on the legs and thighs in women, it also helps the look of cellulite.')],
  [L('الـ 500 شامل كل حاجة؟','Does 500 include everything?'),L('أيوه، الـ 500 درهم شاملة الإبرة، وجلسة المساج الليمفاوي، والمتابعة الغذائية كل أسبوع لمدة شهر، و4 فحوصات على جهاز السيكا.','Yes. 500 AED includes the injection, a lymphatic massage session, weekly nutrition follow-up for a month and 4 Seca scans.')],
  [L('المساج الليمفاوي فايدته إيه؟','What does the lymphatic massage do?'),L('الإبرة بتفتت الدهون، والمساج بيساعد الجسم يتخلص من الدهون المفتتة والسوائل، فالفرق في المقاس بيبان أكتر.','The injection breaks down fat, and the massage helps the body clear it and the retained fluid, so the size difference shows more.')],
  [L('بتوجع؟ ولا بتسيب ترهل؟','Does it hurt, or leave sagging?'),L('الدكتور بيستخدم مخدر موضعي وإبرة رفيعة جداً، فالإحساس بسيط. وفيها هيالورونيك ومضادات أكسدة بتساعد الجلد يفضل مشدود.','The doctor uses local anaesthetic and a very fine needle, so it is mild. It contains hyaluronic acid and antioxidants that help keep the skin firm.')],
  [L('أصلية؟ وتنفع للرجالة؟','Is it original? Is it for men too?'),L('إبرة RRS Cellutrix إسبانية أصلية وحاصلة على شهادة الجودة الأوروبية CE، وتنفع للرجالة والسيدات.','RRS Cellutrix is an original Spanish product with the European CE mark, suitable for men and women.')]
];
const MOUN_QA=[
  [L('الصيدلية أرخص، آخده عندكم ليه؟','The pharmacy is cheaper, why take it with you?'),L('الصيدلية بتديكي الإبرة وبس. عندنا الكورس شامل متابعة طبية كل أسبوع لضبط الجرعة، ومتابعة تغذية تحافظ على العضلات، وفحص سيكا كل أسبوع نشوف بيه النزول من الدهون مش من العضلات.','The pharmacy only gives you the pen. Our course includes weekly medical follow-up to adjust the dose, nutrition follow-up to protect muscle, and a weekly Seca scan to check the loss is fat, not muscle.')],
  [L('إيه الفرق بينه وبين الأوزمبك؟','How is it different from Ozempic?'),L('الأوزمبك بيشتغل على هرمون واحد، والمونجارو بيشتغل على هرمونين مع بعض (GLP-1 و GIP). والدكتور هو اللي يحدد الأنسب لحضرتك في الاستشارة.','Ozempic works on one hormone; Mounjaro works on two together (GLP-1 and GIP). The doctor decides what suits you in the consultation.')],
  [L('هنزل كام كيلو؟','How many kilos will I lose?'),L('بيختلف من شخص للتاني. مع الالتزام بتعليمات الدكتور والتغذية، النزول ممكن يكون من 5 لـ 12 كيلو في الشهر، والدكتور بيتابع الأرقام كل أسبوع على جهاز السيكا.','It differs from person to person. Following the doctor and dietitian, the loss can be 5 to 12 kg a month, and the doctor tracks the numbers every week on the Seca device.')],
  [L('2,800 كتير مرة واحدة، فيه تقسيط؟','2,800 at once is a lot, can I pay in instalments?'),L('مقدّرين ده جداً. فيه تقسيط مع تابي وتمارا، فتقدري تبدأي الكورس من غير ما تدفعي المبلغ كله مرة واحدة.','We understand. You can pay in instalments with Tabby and Tamara, so you start the course without paying it all at once.')],
  [L('خايفة من الأعراض الجانبية','I am worried about side effects'),L('طبيعي تقلقي. الدكتور بيبدأ بجرعة بداية علشان الجسم يتعوّد بهدوء، وبيديكي تعليمات واضحة، وبيتابعك كل أسبوع.','It is normal to worry. The doctor starts with a starter dose so the body adjusts gently, gives you clear instructions and follows you up every week.')],
  [L('لو وقفت الإبرة وزني هيرجع؟','Will the weight come back when I stop?'),L('المتابعة بتحافظ على العضلات طول الكورس، وفي آخر الكورس الدكتور وأخصائي التغذية بيعملوا معاكي خطة تثبيت علشان تحافظي على وزنك.','The follow-up protects your muscle during the course, and at the end the doctor and dietitian set a maintenance plan with you to keep your weight.')],
  [L('فحص السيكا فايدته إيه؟','What is the Seca scan for?'),L('الميزان العادي مش بيفرّق بين الدهون والمياه والعضلات. جهاز السيكا الألماني بيقيس ده بدقة كل أسبوع، والدكتور بيعدّل الخطة على أساسه.','A normal scale cannot tell fat from water and muscle. The German Seca device measures them accurately every week, and the doctor adjusts the plan from it.')],
  [L('الإبرة أصلية؟ وبتوجع؟','Is the pen original? Does it hurt?'),L('أصلية من شركة Eli Lilly ومعتمدة في الإمارات. والإبرة رفيعة جداً ومرة واحدة في الأسبوع، والإحساس بسيط.','Original, by Eli Lilly, approved in the UAE. The needle is very fine, once a week, and you barely feel it.')],
  [L('عندي غدة أو ضغط أو مقاومة إنسولين، ينفع؟','I have thyroid, blood pressure or insulin resistance, is it OK?'),L('الدكتور بيراجع حالتك وتاريخك المرضي في أول زيارة، وهو اللي يقرر لو الكورس مناسب لحضرتك.','The doctor reviews your health history at the first visit and decides whether the course suits you.')]
];

const NEW_OFFERS=[
  {id:'eid_laser_w_full',camp:'eid55',need:'laser',tier:'upgrade',cat:'laser',guide:'laser',st:'ok',slide:L('رسالة الكلاينت 29 نوفمبر','Client message, 29 Nov'),
   ar:'ليزر سيدات 3 جلسات فل بادي بالبطن والضهر (كانديلا) — عرض خاص',en:'Laser, women: 3 sessions full body with belly & back (Candela) — Special Offer',
   price:'850',pn:L('3 جلسات · سيدات · الجسم كله بالبطن والضهر','3 sessions · women · full body with belly & back'),
   what:L('3 جلسات ليزر إزالة شعر للجسم كله شامل البطن والضهر، بجهاز كانديلا جنتل ماكس برو بلس.','3 laser hair-removal sessions for the whole body including belly and back, with the Candela GentleMax Pro Plus.'),
   who:L('عميلة عايزة الجسم كله ومعاه البطن والضهر.','A woman who wants the whole body including belly and back.'),
   say:L('دلوقتي عندنا عرض: 3 جلسات ليزر فل بادي بالبطن والضهر بجهاز كانديلا بـ 850 درهم بس قبل الضريبة.','Current offer: 3 full-body laser sessions with belly & back on the Candela for only 850 AED before VAT.'),
   qa:LASER_QA,caution:''},
  {id:'eid_laser_m_full',camp:'eid55',need:'laser',tier:'upgrade',cat:'laser',guide:'laser',st:'ok',slide:L('رسالة الكلاينت 29 نوفمبر','Client message, 29 Nov'),
   ar:'ليزر رجال 3 جلسات فل بادي بالبطن والضهر (كانديلا) — عرض خاص',en:'Laser, men: 3 sessions full body with belly & back (Candela) — Special Offer',
   price:'1,000',pn:L('3 جلسات · رجال · الجسم كله بالبطن والضهر','3 sessions · men · full body with belly & back'),
   what:L('3 جلسات ليزر إزالة شعر للرجال للجسم كله شامل البطن والضهر، بجهاز كانديلا جنتل ماكس برو بلس.','3 laser hair-removal sessions for men, whole body including belly and back, with the Candela GentleMax Pro Plus.'),
   who:L('عميل راجل عايز الجسم كله ومعاه البطن والضهر.','A man who wants the whole body including belly and back.'),
   say:L('دلوقتي عندنا عرض: 3 جلسات ليزر فل بادي للرجالة بالبطن والضهر بجهاز كانديلا بـ 1,000 درهم قبل الضريبة.','Current offer: 3 full-body laser sessions for men with belly & back on the Candela for 1,000 AED before VAT.'),
   qa:LASER_QA,caution:''},
  {id:'focus_cellutrix',camp:'focus',need:'local_fat',tier:'start',cat:'body',guide:'silutrix',st:'ok',slide:L('دليل بيع سيلوتريكس (الكلاينت)','Client Cellutrix sales playbook'),
   ar:'كورس إبرة سيلوتريكس لتذويب الدهون العنيدة (شهر كامل)',en:'Cellutrix fat-dissolving course (one full month)',
   price:'500',pn:L('إبرة سيلوتريكس + جلسة مساج ليمفاوي + متابعة تغذية كل أسبوع لمدة شهر + 4 فحوصات سيكا','Cellutrix injection + lymphatic massage session + weekly nutrition follow-up for a month + 4 Seca scans'),
   what:L('إبرة ميزوثيرابي إسبانية (RRS Cellutrix) لتذويب الدهون الموضعية العنيدة وتصغير مقاس المنطقة وشد الجلد: البطن، الجنب، الدقن المزدوج، الدراعات، الضهر، والأفخاذ.','A Spanish mesotherapy injection (RRS Cellutrix) that dissolves stubborn local fat, reduces the area and firms the skin: belly, flanks, double chin, arms, back and thighs.'),
   who:L('العميل بيقول: "عندي كرش / جنب / غبغب مش راضي ينزل"، "جسمي كله بينزل إلا المنطقة دي".','The customer says: "my belly / flanks / double chin won\'t go", "everything goes down except this area".'),
   say:L('عندنا كورس سيلوتريكس لمدة شهر كامل بـ 500 درهم بس قبل الضريبة: الإبرة لتذويب الدهون العنيدة، وجلسة مساج ليمفاوي، ومتابعة تغذية كل أسبوع لمدة شهر، و4 فحوصات على جهاز السيكا الألماني.','We have a one-month Cellutrix course for only 500 AED before VAT: the injection to dissolve stubborn fat, a lymphatic massage session, weekly nutrition follow-up for a month and 4 scans on the German Seca device.'),
   qa:CELL_QA,caution:L('متقولش السعر لوحده، اربطه دايماً بالـ 4 حاجات اللي في الكورس. ممنوع للحامل والمرضع، وأي سؤال طبي يتحوّل للدكتور. اذكر السيلوليت بس لو العميلة اتكلمت عن الرجلين والأفخاذ.','Never give the price alone; always tie it to the 4 things in the course. Not for pregnant or breastfeeding women; refer any medical question to the doctor. Mention cellulite only if the customer talks about legs and thighs.')},
  {id:'focus_mounjaro',camp:'focus',need:'weight_loss',tier:'start',cat:'weight',guide:'mounjaro',st:'ok',slide:L('دليل بيع مونجارو (الكلاينت)','Client Mounjaro sales playbook'),
   ar:'كورس مونجارو الطبي المتكامل (3 شهور)',en:'Complete medical Mounjaro course (3 months)',
   price:'2,800',pn:L('إبر مونجارو الأصلية تكفي 3 شهور + متابعة طبية كل أسبوع + متابعة تغذية كل أسبوع + فحص سيكا كل أسبوع (12 فحص)','Original Mounjaro pens for 3 months + weekly medical follow-up + weekly nutrition follow-up + weekly Seca scan (12 scans)'),
   what:L('كورس 3 شهور لإنقاص الوزن بإبر مونجارو الأصلية (Eli Lilly)، تحت متابعة الدكتور وأخصائي التغذية كل أسبوع، مع فحص على جهاز السيكا الألماني كل أسبوع.','A 3-month weight-loss course with original Mounjaro pens (Eli Lilly), with the doctor and dietitian every week and a weekly German Seca scan.'),
   who:L('العميل بيقول: "عايز أخس"، "جربت دايت ووزني ثبت"، أو بيسأل عن مونجارو أو أوزمبك.','The customer says: "I want to lose weight", "I dieted and my weight stuck", or asks about Mounjaro or Ozempic.'),
   say:L('عندنا كورس المونجارو الطبي المتكامل لمدة 3 شهور بـ 2,800 درهم قبل الضريبة: الإبر الأصلية اللي تكفي الـ 3 شهور، ومتابعة مع الدكتور كل أسبوع لضبط الجرعة، ومتابعة تغذية كل أسبوع، وفحص على جهاز السيكا الألماني كل أسبوع.','We have the complete medical Mounjaro course for 3 months at 2,800 AED before VAT: original pens for the 3 months, the doctor every week to set the dose, weekly nutrition follow-up and a weekly German Seca scan.'),
   qa:MOUN_QA,caution:L('دوا بروشتة: في الجرعات قول بس الإجابات المعتمدة من الكواليتي (تبويب الأسئلة)، ومتجاوبش أي سؤال طبي تاني، الدكتور هو اللي يقرر. متقولش "مضمون" ولا أرقام نزول من غير "حسب الالتزام والدكتور بيحدد". ممنوع للحامل والمرضع. متقولش السعر لوحده، اربطه بالـ 4 حاجات اللي في الكورس.','Prescription medicine: on doses say only Quality\'s approved answers (Q&A tab), and answer no other medical questions; the doctor decides. Never say "guaranteed" or quote kilos without "if you follow the plan, the doctor decides". Not for pregnancy or breastfeeding. Never give the price alone; tie it to the 4 things in the course.')}
];
// laser: update the two existing Eid laser cards to the client's latest prices (29 Nov)
{ const w=OFFERS.find(o=>o.id==='eid_laser_3'); if(w){ w.ar='ليزر سيدات 3 جلسات فل بادي من غير البطن والضهر (كانديلا) — عرض خاص'; w.en='Laser, women: 3 sessions full body without belly & back (Candela) — Special Offer'; w.price='555';
    w.pn=L('3 جلسات · سيدات · الجسم كله من غير البطن والضهر','3 sessions · women · full body without belly & back');
    w.say=L('دلوقتي عندنا عرض: 3 جلسات ليزر فل بادي من غير البطن والضهر بجهاز كانديلا بـ 555 درهم بس قبل الضريبة.','Current offer: 3 full-body laser sessions without belly & back on the Candela for only 555 AED before VAT.');
    w.what=L('3 جلسات ليزر إزالة شعر للجسم كله ما عدا البطن والضهر، بجهاز كانديلا جنتل ماكس برو بلس.','3 laser hair-removal sessions for the whole body except belly and back, with the Candela GentleMax Pro Plus.');
    w.qa=LASER_QA.concat((w.qa||[]).filter(q=>!LASER_QA.some(x=>x[0]===q[0]))); w.caution=''; }
  const m=OFFERS.find(o=>o.id==='eid_laser_men_3'); if(m){ m.ar='ليزر رجال 3 جلسات فل بادي من غير البطن والضهر (كانديلا) — عرض خاص'; m.en='Laser, men: 3 sessions full body without belly & back (Candela) — Special Offer'; m.price='700'; m.oldPrice='';
    m.pn=L('3 جلسات · رجال · الجسم كله من غير البطن والضهر','3 sessions · men · full body without belly & back');
    m.say=L('دلوقتي عندنا عرض: 3 جلسات ليزر فل بادي للرجالة من غير البطن والضهر بجهاز كانديلا بـ 700 درهم قبل الضريبة.','Current offer: 3 full-body laser sessions for men without belly & back on the Candela for 700 AED before VAT.');
    m.what=L('3 جلسات ليزر إزالة شعر للرجال للجسم كله ما عدا البطن والضهر، بجهاز كانديلا جنتل ماكس برو بلس.','3 laser hair-removal sessions for men, whole body except belly and back, with the Candela GentleMax Pro Plus.');
    m.qa=LASER_QA.slice(); m.caution=L('السعر اتغير من 655 لـ 700 حسب رسالة الكلاينت 29 نوفمبر.','Price changed from 655 to 700 per the client\'s message of 29 Nov.'); }
  if(typeof VARIANTS!=='undefined') VARIANTS.forEach(v=>{ if(v.o==='eid_laser_men_3') v.p=700; });
}
// add the new cards right after the laser cards (or at the top)
{ const at=OFFERS.findIndex(o=>o.id==='eid_laser_men_3'); NEW_OFFERS.forEach(o=>{ o.focus=true; o.nogift=true; });
  const lz=NEW_OFFERS.filter(o=>o.cat==='laser'), rest=NEW_OFFERS.filter(o=>o.cat!=='laser');
  if(at>=0) OFFERS.splice(at+1,0,...lz); else OFFERS.unshift(...lz);
  OFFERS.unshift(...rest);
  ['eid_laser_3','eid_laser_men_3'].forEach(id=>{ const o=OFFERS.find(x=>x.id===id); if(o){ o.focus=true; o.nogift=true; } });
  if(typeof VARIANTS!=='undefined'){
    LASER.forEach(r=>{ if(!VARIANTS.some(v=>v.o===r.id)) VARIANTS.unshift({id:'fv_'+r.id,o:r.id,t:L('[العروض الحالية] ','[Focus] ')+laserName(r),p:r.price}); });
    VARIANTS.unshift({id:'fv_cell',o:'focus_cellutrix',t:L('[العروض الحالية] كورس سيلوتريكس (شهر)','[Focus] Cellutrix course (1 month)'),p:500},
                     {id:'fv_moun',o:'focus_mounjaro',t:L('[العروض الحالية] كورس مونجارو (3 شهور)','[Focus] Mounjaro course (3 months)'),p:2800}); }
  if(typeof WA_NOGIFT!=='undefined') ['eid_laser_3','eid_laser_men_3','eid_laser_w_full','eid_laser_m_full','focus_cellutrix','focus_mounjaro'].forEach(id=>WA_NOGIFT.add(id));
  if(typeof WA_DESC!=='undefined'){
    WA_DESC.focus_cellutrix=['كورس شهر لتذويب الدهون العنيدة: الإبرة + مساج ليمفاوي + متابعة تغذية كل أسبوع + 4 فحوصات سيكا','One-month course for stubborn fat: injection + lymphatic massage + weekly nutrition follow-up + 4 Seca scans'];
    WA_DESC.focus_mounjaro=['3 شهور: الإبر الأصلية + متابعة طبية وغذائية كل أسبوع + فحص سيكا كل أسبوع','3 months: original pens + weekly medical & nutrition follow-up + weekly Seca scan'];
    ['eid_laser_3','eid_laser_men_3','eid_laser_w_full','eid_laser_m_full'].forEach(id=>{ WA_DESC[id]=['بجهاز كانديلا جنتل ماكس برو بلس، وفيه تبريد بيخلي الجلسة أريح','With the Candela GentleMax Pro Plus, with cooling for a more comfortable session']; }); }
  if(typeof WA_LINES!=='undefined'){
    [['eid_laser_3','ليزر سيدات 3 جلسات فل بادي من غير البطن والضهر: 555 درهم','Laser, women: 3 sessions full body without belly & back: 555 AED','555'],
     ['eid_laser_men_3','ليزر رجال 3 جلسات فل بادي من غير البطن والضهر: 700 درهم','Laser, men: 3 sessions full body without belly & back: 700 AED','700'],
     ['eid_laser_w_full','ليزر سيدات 3 جلسات فل بادي بالبطن والضهر: 850 درهم','Laser, women: 3 sessions full body with belly & back: 850 AED','850'],
     ['eid_laser_m_full','ليزر رجال 3 جلسات فل بادي بالبطن والضهر: 1,000 درهم','Laser, men: 3 sessions full body with belly & back: 1,000 AED','1,000']].forEach(([id,a,b,p])=>{ WA_LINES[id]=[a,b,p]; });
    WA_LINES.focus_cellutrix=['كورس إبرة سيلوتريكس لتذويب الدهون (شهر كامل): 500 درهم','Cellutrix fat-dissolving course (one month): 500 AED','500'];
    WA_LINES.focus_mounjaro=['كورس مونجارو الطبي المتكامل (3 شهور): 2,800 درهم','Complete medical Mounjaro course (3 months): 2,800 AED','2,800']; }
  if(typeof SYN!=='undefined') Object.assign(SYN,{'العروض الحاليه':'سيلوتريكس مونجارو ليزر','حالي':'العروض الحاليه','focus':'cellutrix mounjaro laser','سيكا':'سيلوتريكس مونجارو seca','seca':'سيكا سيلوتريكس مونجارو'});
  if(typeof UPDATES!=='undefined') UPDATES.unshift([L('29 نوفمبر 2026','29 Nov 2026'),L('قسم جديد "العروض الحالية": الكلاينت طلب نركز في المكالمات على عروض الليزر وكورس سيلوتريكس وكورس مونجارو بس لحد ما نتقنهم. سعر ليزر الرجالة بقى 700 (من غير البطن والضهر)، واتضاف عرضين بالبطن والضهر (سيدات 850، رجال 1,000). وسكريبت مكالمة الحملة والداتا القديمة اتغير لهوك قصير.','New "Current focus offers" section: the client asked us to pitch only the laser offers, the Cellutrix course and the Mounjaro course until we master them. Men\'s laser is now 700 (without belly & back), plus two offers with belly & back (women 850, men 1,000). The campaign and old-data call scripts now open with a short hook.')]);
}
// existing cards that overlap the focus offers: point agents to the focus card
{ const note=(id,ar,en)=>{ const o=OFFERS.find(x=>x.id===id); if(o) o.caution=L(ar,en)+(o.caution?' '+o.caution:''); };
  ['mounjaro','eid_mounjaro'].forEach(id=>note(id,'⭐ العرض اللي بنركز عليه دلوقتي: كورس مونجارو 3 شهور بـ 2,800 (شوف "العروض الحالية").','⭐ The offer we pitch now: Mounjaro 3-month course at 2,800 (see "Current focus offers").'));
  ['silutrix','silutrixabd','eid_cellutrix_chin','eid_abd_inj'].forEach(id=>note(id,'⭐ العرض اللي بنركز عليه دلوقتي: كورس سيلوتريكس شهر بـ 500 لأي منطقة (شوف "العروض الحالية").','⭐ The offer we pitch now: Cellutrix one-month course at 500 for any area (see "Current focus offers").')); }

/* ---------------- the focus page ---------------- */
const fo=id=>OFFERS.find(o=>o.id===id);
const CARDS=[
 {k:'laser',icon:'⚡',tone:'laser',title:L('ليزر إزالة الشعر — العروض الخاصة','Laser hair removal — special offers'),
  sub:L('3 جلسات بجهاز كانديلا جنتل ماكس برو بلس (النسخة البيضا الأحدث)، وفيه تبريد بيخلي الجلسة أريح بكتير. متاح بالتقسيط مع تابي وتمارا.','3 sessions on the Candela GentleMax Pro Plus (the newest white version), with cooling for a much more comfortable session. Tabby and Tamara instalments available.'),
  hook:L('عندنا دلوقتي عرض على ليزر إزالة الشعر بجهاز كانديلا: 3 جلسات فل بادي بـ 555 درهم بس.','For Special Offer we have a laser hair-removal offer on the Candela: 3 full-body sessions for only 555 AED.'),
  ask:L('حضرتك عملتي ليزر قبل كده، ولا دي هتبقى أول مرة؟ وحابة الجسم كله بالبطن والضهر، ولا من غيرهم؟','Have you done laser before, or would this be your first time? Do you want the whole body with belly and back, or without?'),
  pitch:L('العرض 3 جلسات فل بادي بجهاز كانديلا جنتل ماكس برو بلس، أحدث نسخة، وفيه تبريد بيخلي الجلسة أريح بكتير. من غير البطن والضهر بـ 555 درهم، ولو حابة البطن والضهر معاهم يبقوا 850 درهم، قبل الضريبة، وتقدري تقسّطي مع تابي أو تمارا.','The offer is 3 full-body sessions on the Candela GentleMax Pro Plus, the newest version, with cooling that makes it much more comfortable. Without belly and back it is 555 AED; with belly and back it is 850 AED, before VAT, and you can pay with Tabby or Tamara.'),
  pitchMen:L('للرجالة: 3 جلسات فل بادي من غير البطن والضهر بـ 700 درهم، وبالبطن والضهر بـ 1,000 درهم، قبل الضريبة.','For men: 3 full-body sessions without belly and back for 700 AED, with belly and back for 1,000 AED, before VAT.'),
  ids:['eid_laser_3','eid_laser_men_3','eid_laser_w_full','eid_laser_m_full'],qa:LASER_QA,
  dont:L('متقولش "مضمون" ولا "من غير ألم خالص" ولا "أقوى 3 مرات". متوعدش بعدد جلسات أقل.','Never say "guaranteed", "no pain at all" or "3x stronger". Never promise fewer sessions.')},
 {k:'cell',icon:'🔥',tone:'body',title:L('كورس إبرة سيلوتريكس لتذويب الدهون العنيدة','Cellutrix course for stubborn fat'),
  sub:L('شهر كامل بـ 500 درهم: الإبرة + جلسة مساج ليمفاوي + متابعة تغذية كل أسبوع + 4 فحوصات على جهاز السيكا الألماني. لأي منطقة: البطن، الجنب، الدقن المزدوج، الدراعات، الضهر، الأفخاذ.','One full month for 500 AED: the injection + a lymphatic massage session + weekly nutrition follow-up + 4 scans on the German Seca device. Any area: belly, flanks, double chin, arms, back, thighs.'),
  hook:L('عندنا دلوقتي كورس سيلوتريكس لتذويب الدهون العنيدة لمدة شهر كامل بـ 500 درهم بس، شامل الإبرة والمساج والمتابعة الغذائية.','We now have a one-month Cellutrix course for stubborn fat for only 500 AED, including the injection, massage and nutrition follow-up.'),
  ask:L('ممكن أعرف إيه أكتر منطقة مضايقة حضرتك، البطن ولا الجنب ولا الدقن ولا الدراعات؟ وجربتي قبل كده دايت أو رياضة والمنطقة دي مش راضية تنزل؟','Which area bothers you most: belly, flanks, chin or arms? Have you tried diet or exercise and this area just won\'t go?'),
  pitch:L('الكورس شامل 4 حاجات: إبرة سيلوتريكس الإسبانية الأصلية بتذوّب الدهون العنيدة في المنطقة نفسها وبتشد الجلد، وجلسة مساج ليمفاوي بتساعد الجسم يتخلص من الدهون المفتتة، ومتابعة تغذية كل أسبوع لمدة شهر، ودي ممكن تنزّلك من 4 لـ 8 كيلو في الشهر لو التزمتي بتعليمات الأخصائي، و4 فحوصات على جهاز السيكا الألماني نتابع بيهم النزول بالأرقام. وكل ده بـ 500 درهم بس قبل الضريبة.','The course has 4 parts: the original Spanish Cellutrix injection that dissolves stubborn fat in that exact area and firms the skin, a lymphatic massage session that helps the body clear the fat, weekly nutrition follow-up for a month, which can take off 4 to 8 kg a month if you follow the dietitian, and 4 German Seca scans to track it in numbers. All for only 500 AED before VAT.'),
  extra:L('لو قالت إنها جربت دايت أو رياضة والمنطقة ثابتة: "ده طبيعي جداً، لأن الدهون الموضعية العنيدة بتكون متكتلة وصعب الجسم يحرقها لوحده، وده بالظبط اللي إبرة سيلوتريكس بتعمله، بتذوّبها في مكانها." ولو العميلة قالت الرجلين أو الأفخاذ: "وكمان بتساعد في مظهر السيلوليت في المنطقة دي وبتشد الجلد."','If she tried diet or exercise and the area won\'t move: "That\'s very normal; stubborn local fat is clustered and hard for the body to burn alone, and that\'s exactly what Cellutrix does: it dissolves it in place." If she mentions legs or thighs: "It also helps the look of cellulite there and firms the skin."'),
  ids:['focus_cellutrix'],qa:CELL_QA,
  dont:L('متقولش السعر لوحده، اربطه دايماً بالـ 4 حاجات. متقولش "من أول أسبوع" ولا "مضمون". لو سأل كام إبرة: "أغلب العملاء إبرة واحدة، والدكتور يحدد بعد فحص السيكا".','Never give the price alone; tie it to the 4 parts. Never say "from the first week" or "guaranteed". If asked how many injections: "most need one; the doctor decides after the Seca scan".')},
 {k:'moun',icon:'⚖️',tone:'weight',title:L('كورس مونجارو الطبي المتكامل (3 شهور)','Complete medical Mounjaro course (3 months)'),
  sub:L('2,800 درهم للـ 3 شهور (حوالي 933 في الشهر): إبر مونجارو الأصلية تكفي الكورس + متابعة طبية كل أسبوع + متابعة تغذية كل أسبوع + فحص سيكا كل أسبوع (12 فحص).','2,800 AED for 3 months (about 933 a month): original Mounjaro pens for the course + weekly medical follow-up + weekly nutrition follow-up + weekly Seca scan (12 scans).'),
  hook:L('عندنا كورس المونجارو الطبي المتكامل: 3 شهور كاملة بالإبر والمتابعة الطبية والغذائية كل أسبوع بـ 2,800 درهم.','We have the complete medical Mounjaro course: 3 full months with the pens and weekly medical and nutrition follow-up for 2,800 AED.'),
  ask:L('ممكن أعرف حضرتك حابة تنزلي كام كيلو تقريباً؟ وجربتي قبل كده دايت أو إبر ووزنك ثبت؟','Roughly how many kilos would you like to lose? Have you tried diets or injections before and your weight got stuck?'),
  pitch:L('الفرق عندنا إنك مش بتاخدي إبرة وتمشي. الكورس شامل: إبر المونجارو الأصلية اللي تكفي الـ 3 شهور، ومتابعة مع الدكتور كل أسبوع يظبط الجرعة ويمنع التعب، ومتابعة تغذية كل أسبوع تحافظ على العضلات وتمنع الترهل، وفحص كل أسبوع على جهاز السيكا الألماني نشوف بيه النزول من الدهون بالأرقام. وكل ده للـ 3 شهور بـ 2,800 درهم قبل الضريبة.','The difference is you don\'t just take a pen and leave. The course includes original Mounjaro pens for the 3 months, the doctor every week to set the dose and avoid tiredness, weekly nutrition follow-up to protect muscle and prevent sagging, and a weekly German Seca scan to see the fat loss in numbers. All for 3 months at 2,800 AED before VAT.'),
  extra:L('لو قالت جربت دايت أو إبر ووزنها ثبت: "ده طبيعي لما الجسم يتعوّد على نظام واحد أو الإبرة تتاخد من غير متابعة، وده بالظبط اللي الكورس بيحله."','If she says diets or pens stopped working: "That is normal when the body gets used to one plan or the pen is taken without follow-up, and that is exactly what the course solves."'),
  ids:['focus_mounjaro'],qa:MOUN_QA,
  dont:L('دوا بروشتة: في الجرعات قول بس الإجابات المعتمدة (💊 في الأسئلة)، ومتقولش إنه مناسب للعميل، الدكتور هو اللي يقرر. متقولش "مضمون" ولا "آمن 100%". أرقام النزول تتقال بس لو العميل سأل، ومعاها "حسب الالتزام، والدكتور بيحدد". ممنوع للحامل والمرضع.','Prescription medicine: on doses say only the approved answers (💊 in Q&A), and never say it suits the customer; the doctor decides. Never say "guaranteed" or "100% safe". Quote weight-loss numbers only if asked, with "if you follow the plan, the doctor decides". Not for pregnancy or breastfeeding.')}
];
/* ---- full playbook content (client playbooks: Mounjaro v2, Cellutrix v3) ---- */
CELL_QA.splice(7,0,[L('فايدة الـ 4 فحوصات سيكا إيه؟','What are the 4 Seca scans for?'),L('جهاز السيكا الألماني من أدق الأجهزة طبياً، بيقيس نسبة الدهون والسوائل المحتبسة كل أسبوع. وعلى أساس الفحوصات الدكتور بيقرر لو محتاج إبرة واحدة ولا إبر زيادة، وبيأكدلنا بالأرقام إن المقاس بيتغير من الدهون نفسها.','The German Seca device is one of the most accurate medically; it measures fat and retained fluid every week. From the scans the doctor decides whether one injection is enough, and confirms in numbers that the size change is real fat loss.')]);
const LEARN={
 laser:{rows:[
   [L('الجهاز','Device'),L('كانديلا جنتل ماكس برو بلس (Candela GentleMax Pro Plus)، النسخة البيضا الأحدث من كانديلا (مش النسخة الرمادي القديمة).','Candela GentleMax Pro Plus, the newest white version (not the older grey one).')],
   [L('العرض','Offer'),L('العرض الحالي: 3 جلسات. سيدات من غير البطن والضهر 555، رجال من غير البطن والضهر 700، سيدات بالبطن والضهر 850، رجال بالبطن والضهر 1,000 درهم.','special offers: 3 sessions. Women without belly & back 555, men without 700, women with belly & back 850, men with 1,000 AED.')],
   [L('مخاوف العميل الـ 3','The customer\'s 3 fears'),L('الفعالية (عايز نتيجة حقيقية)، والألم (أكبر خوف خصوصاً لأول مرة)، والأمان (خوف من الحروق أو التصبغات). رد على الخوف اللي العميل قاله بس.','Effectiveness, pain (the biggest fear, especially first-timers) and safety (burns or pigmentation). Answer only the fear the customer raised.')],
   [L('الراحة','Comfort'),L('الجهاز فيه نظام تبريد بيخلي الجلسة أريح بكتير.','The device has a cooling system that makes the session much more comfortable.')],
   [L('عدد الجلسات','Number of sessions'),L('بيختلف حسب الشعر والبشرة، والأخصائية بتحدد. متوعدش بعدد جلسات أقل.','Depends on hair and skin; the specialist decides. Never promise fewer sessions.')]
  ]},
 cell:{rows:[
   [L('إيه هي؟','What is it?'),L('إبرة ميزوثيرابي طبية من شركة RRS الإسبانية (Skin Tech Pharma Group)، حاصلة على شهادة الجودة الأوروبية CE Class III، معمولة لتذويب الدهون الموضعية العنيدة وتصغير مقاس المنطقة وشد الجلد.','A medical mesotherapy injection by the Spanish company RRS (Skin Tech Pharma Group), CE Class III, made to dissolve stubborn local fat, reduce the area and firm the skin.')],
   [L('بتشتغل إزاي (3 حاجات)','How it works (3 actions)'),L('1) الكافيين والكارنيتين بيفتتوا الدهون العنيدة. 2) بتنشط التصريف الليمفاوي والدورة الدموية، ومع جلسة المساج الليمفاوي الدهون المفتتة والسوائل بتتصرف. 3) الهيالورونيك والسيليكون العضوي بيشدوا الجلد مكان الدهون، وبيحسنوا مظهر السيلوليت في الرجلين والأفخاذ عند السيدات.','1) Caffeine and L-carnitine break down stubborn fat. 2) It boosts lymphatic drainage and circulation; with the lymphatic massage the broken-down fat and fluid are cleared. 3) Hyaluronic acid and organic silicon firm the skin and improve cellulite on women\'s legs and thighs.')],
   [L('طريقة الحقن','How it is given'),L('حقن موضعي في طبقة الدهون على إيد الدكتور، مع مخدر موضعي.','Local injection into the fat layer by the doctor, with local anaesthetic.')],
   [L('المناطق','Areas'),L('البطن (فوق وتحت)، الجنب (الخواصر)، الدقن المزدوج (الغبغب)، الدراعات، دهون الضهر، الأفخاذ والأرداف.','Upper and lower belly, flanks, double chin, arms, back fat, thighs and buttocks.')],
   [L('النتيجة بتبان إمتى؟','When do results show?'),L('التفتيت والتصريف بيبدأوا بعد أول جلسة، والفرق في المقاس وعلى السيكا بيبان خلال الـ 4 أسابيع.','Breakdown and drainage start after the first session; the size difference shows on clothes and the Seca within the 4 weeks.')],
   [L('النتيجة المتوقعة','Expected result'),L('تذويب ملحوظ للدهون العنيدة وتصغير المقاس بالسنتي مع شد الجلد، ونزول وزن من 4 لـ 8 كيلو في الشهر بشرط الالتزام بتعليمات أخصائي التغذية والمتابعة الأسبوعية.','Visible reduction of stubborn fat and inches with firmer skin, plus 4 to 8 kg a month if the customer follows the dietitian and weekly follow-up.')],
   [L('ممنوعة لـ','Not for'),L('الحامل والمرضع، اللي عنده حساسية من أي مكون، أو فيه التهاب جلدي نشط مكان الحقن. والدكتور هو اللي يقرر.','Pregnant or breastfeeding women, anyone allergic to an ingredient, or active skin inflammation at the site. The doctor decides.')],
   [L('القيمة','Value'),L('حسب دليل الكلاينت: قيمة الباكدج الحقيقية أكتر من 1,500 درهم، وبتاخدها بـ 500.','Per the client\'s guide, the package is worth over 1,500 AED, offered at 500.')]
  ],
  cmp:{head:[L('','') ,L('كورس سيلوتريكس','Cellutrix course'),L('دايت ورياضة بس','Diet & exercise only'),L('كريمات أو مساج عادي','Creams or regular massage')],rows:[
   [L('الدهون العنيدة','Stubborn fat'),L('موضعي مباشر على المنطقة','Directly on the area'),L('الجسم كله بينزل والمنطقة العنيدة تفضل','Whole body drops, stubborn area stays'),L('مش بيوصل للخلايا الدهنية','Doesn\'t reach fat cells')],
   [L('المقاس','Inches'),L('فرق واضح بالسنتي في المنطقة','Clear change in the area'),L('بطيء جداً في المناطق العنيدة','Very slow on stubborn areas'),L('مؤقت لساعات','Temporary, hours')],
   [L('الوزن والجلد','Weight & skin'),L('4–8 كيلو في الشهر مع التغذية + شد الجلد','4–8 kg/month with nutrition + firmer skin'),L('ممكن يحصل ترهل','May cause sagging'),L('مش بيحرق دهون','Doesn\'t burn fat')],
   [L('المتابعة','Follow-up'),L('إبرة + مساج ليمفاوي + تغذية + 4 سيكا','Injection + massage + nutrition + 4 Seca'),L('مجهود فردي من غير قياس','Alone, no measurement'),L('من غير متابعة غذائية','No nutrition follow-up')]]}},
 moun:{rows:[
   [L('إيه هو؟','What is it?'),L('أحدث دوا لإنقاص الوزن وعلاج السمنة من شركة Eli Lilly الأمريكية، معتمد من FDA والجهات الصحية في الإمارات. المادة الفعالة: تيرزيباتيد (Tirzepatide).','The newest weight-loss and obesity medicine by Eli Lilly (USA), approved by the FDA and UAE health authorities. Active ingredient: tirzepatide.')],
   [L('بيشتغل إزاي (هرمونين)','How it works (two hormones)'),L('GLP-1: بيدي إحساس بالشبع، بيهدّي التفكير المستمر في الأكل، وبيبطّأ تفريغ المعدة فالشخص يشبع من كمية صغيرة. GIP: بيحسن حساسية الإنسولين وتعامل الجسم مع الدهون والسكريات، وبيقلل الغثيان مقارنة بالأجيال القديمة.','GLP-1: fullness, calms constant food thoughts, slows stomach emptying so small portions satisfy. GIP: better insulin sensitivity and fat/sugar handling, less nausea than older options.')],
   [L('طريقة الاستخدام','How it is used'),L('حقنة واحدة في الأسبوع تحت الجلد (البطن أو الفخذ أو أعلى الدراع) في نفس اليوم كل أسبوع. الإبرة رفيعة جداً.','One injection a week under the skin (belly, thigh or upper arm), same day each week. Very fine needle.')],
   [L('الجرعات (للمعلومة بس)','Doses (for your knowledge only)'),L('بيبدأ بجرعة بداية 2.5 ملغ أول شهر، وبعدين الدكتور بيزوّد تدريجياً (5 ثم 7.5 ...) حسب استجابة الجسم وفحص السيكا. لو العميل سأل عن الجرعات: قول بس الإجابات المعتمدة من الكواليتي (💊 في الأسئلة)، والدكتور هو اللي بيحدد الجرعة.','Starts at 2.5 mg for the first month, then the doctor increases gradually (5, 7.5 …) by response and Seca. If the customer asks about doses: say only Quality\'s approved answers (💊 in Q&A); the doctor sets the dose.')],
   [L('المفعول بيبدأ إمتى؟','When does it start?'),L('سد الشهية بيبدأ عادةً خلال 24 لـ 72 ساعة من أول جرعة، والنزول بيبان على الميزان والسيكا من أول أسابيع.','Appetite usually drops within 24–72 hours of the first dose; the loss shows on the scale and Seca in the first weeks.')],
   [L('النزول المتوقع','Expected loss'),L('حسب دليل الكلاينت: من 5 لـ 12 كيلو في الشهر (من 15 لـ 35 كيلو في الـ 3 شهور) مع الالتزام بتعليمات الدكتور والتغذية، وبيختلف من شخص للتاني.','Per the client\'s guide: 5–12 kg a month (15–35 kg over 3 months) when following the doctor and dietitian; it varies by person.')],
   [L('ممنوع لـ','Not for'),L('الحامل والمرضع، واللي عنده أو في عيلته تاريخ مع سرطان الغدة الدرقية النخاعي (MTC) أو متلازمة MEN 2، أو التهاب البنكرياس الحاد. الدكتور بيراجع الحالة في أول زيارة.','Pregnancy, breastfeeding, personal or family history of medullary thyroid cancer (MTC) or MEN 2, or acute pancreatitis. The doctor reviews this at the first visit.')],
   [L('السعر بالشهر','Monthly cost'),L('2,800 للـ 3 شهور = حوالي 933 درهم في الشهر.','2,800 for 3 months ≈ 933 AED a month.')],
   [L('نقاط القوة','Selling points'),L('1) سعر شامل: إبر 3 شهور + إشراف طبي + تغذية + 12 فحص سيكا. 2) ضبط الجرعة مع الدكتور بيقلل الغثيان والتعب وثبات الوزن. 3) السيكا بيوضح كل أسبوع النزول من الدهون ولا من العضلات، فالخطة بتتعدل والجسم يفضل مشدود. 4) بيشتغل على هرمونين، فبيفرق مع اللي جربوا الأوزمبك أو الدايت ووزنهم ثبت.','1) All-in price: 3 months of pens + medical supervision + nutrition + 12 Seca scans. 2) Doctor-set doses reduce nausea, tiredness and plateaus. 3) Weekly Seca shows fat vs muscle loss so the plan is adjusted and the body stays firm. 4) Two hormones, so it helps people who plateaued on Ozempic or diets.')]
  ],
  cmp:{head:['',L('مونجارو','Mounjaro'),L('ويجوفي','Wegovy'),L('أوزمبك','Ozempic')],rows:[
   [L('المستقبلات','Receptors'),'2 (GLP-1 + GIP)',L('1 (GLP-1 بس)','1 (GLP-1 only)'),L('1 (GLP-1 بس)','1 (GLP-1 only)')],
   [L('الترخيص الأساسي','Main licence'),L('السمنة والسكري','Obesity & diabetes'),L('السمنة وإنقاص الوزن','Obesity & weight loss'),L('السكري النوع التاني','Type 2 diabetes')],
   [L('متوسط النزول','Average loss'),L('20% لـ 25%+ من الوزن','20–25%+ of body weight'),L('حوالي 15%','About 15%'),L('10% لـ 12%','10–12%')],
   [L('كسر ثبات الوزن','Breaking plateaus'),L('ممتاز حتى لمن جربوا غيره','Very good, even after others'),L('متوسط','Moderate'),L('محدود','Limited')]]}}
};
/* ---- Seca body composition analyzer (from Mohamed, 30 Nov 2026) + laser "no results" pointer ---- */
const SECA_INFO=L('جهاز Seca الألماني (Medical Body Composition Analyzer) بيستخدم تقنية BIA (Bioelectrical Impedance Analysis)، وبيحلل مكونات الجسم: 1) وزن الجسم وكتلة الدهون (Body Fat Mass). 2) الكتلة العضلية والكتلة الخالية من الدهون (Fat-Free Mass). 3) نسبة المياه في الجسم وتوزيع السوائل. 4) مؤشر كتلة الجسم (BMI). 5) معدل استهلاك الطاقة أثناء الراحة (REE). 6) مؤشرات تساعد في تقييم الحالة الغذائية ومتابعة التغيرات مع الوقت.',
  'The German Seca Medical Body Composition Analyzer uses BIA (Bioelectrical Impedance Analysis) to analyse body composition: 1) body weight and Body Fat Mass. 2) muscle mass and Fat-Free Mass. 3) body water and fluid distribution. 4) Body Mass Index (BMI). 5) Resting Energy Expenditure (REE). 6) indicators that help assess nutritional status and track changes over time.');
const SECA_QA=[L('جهاز السيكا ده بيقيس إيه بالظبط؟','What exactly does the Seca device measure?'),L('ده جهاز Seca الألماني لتحليل مكونات الجسم بتقنية BIA، مش ميزان عادي. بيقيس وزن حضرتك وكتلة الدهون، والكتلة العضلية، ونسبة المياه في الجسم وتوزيعها، ومؤشر كتلة الجسم، ومعدل حرق الطاقة وإنتي مرتاحة. وده بيساعد الدكتور وأخصائي التغذية يتابعوا التغيرات في جسمك مع الوقت.','It is the German Seca body composition analyzer, using BIA; it is not a regular scale. It measures your weight and body fat mass, muscle mass, body water and how it is distributed, BMI, and the energy you burn at rest. This helps the doctor and the nutritionist track the changes in your body over time.')];
LEARN.cell.rows.push([L('جهاز السيكا بيقيس إيه؟','What does the Seca measure?'),SECA_INFO]);
LEARN.moun.rows.push([L('جهاز السيكا بيقيس إيه؟','What does the Seca measure?'),SECA_INFO]);
CELL_QA.push(SECA_QA); MOUN_QA.push(SECA_QA);
LASER_QA.push([L('عملت ليزر ومشفتش نتيجة','I did laser and saw no results'),L('اعتذر واسأل قبل ما تشرح: إمتى آخر جلسة؟ أول جلسات ولا عملتي قبل كده؟ الشعر وقع بعد الجلسة؟ حصل احمرار أو حرق؟ وبعدها اعرض مراجعة مع المختصة. لو فيه حرق أو تهيج: متحجزش جلسة جديدة، وصعّد الشكوى فوراً. التفاصيل كاملة في الاعتراضات: "الليزر مجابش نتيجة".','Apologise and ask before you explain: when was the last session? First course or had sessions before? Did the hair fall after the session? Any redness or burn? Then offer a review with the specialist. If there is a burn or irritation: do not book a new session, escalate the complaint right away. Full details in Objections: "Laser gave no results".')]);
if(typeof UPDATES!=='undefined') UPDATES.unshift([L('30 نوفمبر 2026','30 Nov 2026'),L('اتضاف اعتراض جديد "الليزر مجابش نتيجة": أسئلة استكشافية من الكواليتي (زينب) ورد لكل إجابة، ولو فيه حرق أو تهيج منحجزش جلسة جديدة ونصعّد فوراً. واتضاف شرح جهاز السيكا الألماني (بيقيس إيه) في كورس سيلوتريكس وكورس مونجارو.','New objection "Laser gave no results": Quality\'s (Zeinab) discovery questions and a reply for each answer; with a burn or irritation, no new session and escalate right away. Added what the German Seca device measures to the Cellutrix and Mounjaro courses.')]);
/* ---- Mounjaro dose Q&A: Quality's approved agent answers (Zeinab, via Mostafa's email, 30 Nov 2026). Keep the wording. ---- */
const MOUN_DOSE_QA=[
 [L('💊 إيه هي عيارات مونجارو المتاحة؟','💊 Which Mounjaro strengths are available?'),L('2.5، 5، 7.5، 10، 12.5، و15 mg.','2.5, 5, 7.5, 10, 12.5 and 15 mg.')],
 [L('💊 يعني إيه عيار 2.5 أو 5؟','💊 What does strength 2.5 or 5 mean?'),L('ده تركيز المادة الفعالة Tirzepatide بالمليجرام في الجرعة الواحدة.','It is the amount of the active ingredient, Tirzepatide, in milligrams per dose.')],
 [L('💊 إيه أقل عيار في مونجارو؟','💊 What is the lowest Mounjaro strength?'),L('2.5 mg.','2.5 mg.')],
 [L('💊 إيه أعلى عيار في مونجارو؟','💊 What is the highest Mounjaro strength?'),L('15 mg أسبوعيًا.','15 mg weekly.')],
 [L('💊 ليه بنبدأ بعيار 2.5؟','💊 Why do we start at 2.5?'),L('لتعويد الجسم على العلاج وتقليل احتمالية الأعراض الجانبية في البداية.','To get the body used to the treatment and lower the chance of side effects at the start.')],
 [L('💊 هل عيار 2.5 بيخسس؟','💊 Does 2.5 cause weight loss?'),L('هو جرعة بداية وهدفها الأساسي تهيئة الجسم للعلاج، والاستجابة لفقدان الوزن بتختلف من شخص للتاني.','It is a starting dose; its main aim is to prepare the body for treatment, and weight-loss response differs from person to person.')],
 [L('💊 هل كل ما العيار يزيد نزول الوزن يزيد؟','💊 Does a higher strength always mean more weight loss?'),L('مش بالضرورة بنفس النسبة؛ الاستجابة بتختلف حسب طبيعة الجسم والالتزام بالعلاج.','Not necessarily at the same rate; the response depends on the body and on sticking to the treatment.')],
 [L('💊 هل ممكن أبدأ بعيار 5 بدل 2.5؟','💊 Can I start at 5 instead of 2.5?'),L('تحديد جرعة البداية لازم يكون بواسطة الطبيب وفقًا للحالة الطبية.','The starting dose must be set by the doctor according to the medical condition.')],
 [L('💊 هل ممكن أزود العيار لو وزني ثابت؟','💊 Can I raise the dose if my weight is stuck?'),L('لا يُنصح بتغيير الجرعة من تلقاء نفسك، ويجب مراجعة الطبيب.','Changing the dose on your own is not advised; you must see the doctor.')],
 [L('💊 كل قد إيه الجرعة بتزيد؟','💊 How often does the dose go up?'),L('يمكن للطبيب زيادة الجرعة بمقدار 2.5 mg بعد 4 أسابيع على الأقل على الجرعة الحالية، حسب الاستجابة والتحمل.','The doctor may raise the dose by 2.5 mg after at least 4 weeks on the current dose, depending on response and tolerance.')],
 [L('💊 هل مونجارو بيتاخد يوميًا؟','💊 Is Mounjaro taken daily?'),L('لا، يُستخدم مرة واحدة أسبوعيًا.','No, it is used once a week.')],
 [L('💊 هل أقدر أستخدم عيار 15 من البداية؟','💊 Can I use 15 from the start?'),L('لا، لا يُستخدم كجرعة بداية؛ يجب اتباع جدول الجرعات الذي يحدده الطبيب.','No, it is not used as a starting dose; follow the dosing schedule the doctor sets.')],
 [L('💊 هل أقدر أقسم جرعة قلم 15 على جرعات أصغر؟','💊 Can I split a 15 pen into smaller doses?'),L('لا تقسّم الجرعات أو تتلاعب بالقلم.','Do not split doses or tamper with the pen.')],
 [L('💊 هل مونجارو مناسب لكل الناس؟','💊 Is Mounjaro suitable for everyone?'),L('لا، لازم تقييم طبي للتأكد من ملاءمته للحالة الصحية والتاريخ المرضي.','No, a medical assessment is needed to make sure it suits the person\'s health and medical history.')]
];
MOUN_QA.push(...MOUN_DOSE_QA);
if(typeof UPDATES!=='undefined') UPDATES.unshift([L('30 نوفمبر 2026','30 Nov 2026'),L('اتضاف في كورس مونجارو 14 سؤال عن العيارات والجرعات بالإجابات المعتمدة من الكواليتي (عليها 💊). قولها زي ما هي، والدكتور هو اللي بيحدد الجرعة.','Added 14 Mounjaro strength and dose questions with Quality\'s approved answers (marked 💊) to the Mounjaro course. Say them as written; the doctor sets the dose.')]);
const WA_MSG={
 laser:[L('أهلاً بحضرتك في مركز H&P الطبي – أبوظبي ✨\nعندنا دلوقتي عرض 3 جلسات ليزر فل بادي بجهاز كانديلا جنتل ماكس برو بلس (أحدث نسخة، وفيه تبريد بيخلي الجلسة أريح):\n• سيدات من غير البطن والضهر: 555 درهم\n• رجال من غير البطن والضهر: 700 درهم\n• سيدات بالبطن والضهر: 850 درهم\n• رجال بالبطن والضهر: 1,000 درهم\n💳 متاح التقسيط مع تابي وتمارا\n💡 حضرتك حابة الجسم كله بالبطن والضهر ولا من غيرهم، علشان أرتبلك الميعاد؟','Welcome to H&P Medical Center – Abu Dhabi ✨\nCurrent offer: 3 full-body laser sessions on the Candela GentleMax Pro Plus (newest version, with cooling for a more comfortable session):\n• Women, without belly & back: 555 AED\n• Men, without belly & back: 700 AED\n• Women, with belly & back: 850 AED\n• Men, with belly & back: 1,000 AED\n💳 Tabby and Tamara instalments available\n💡 Would you like the whole body with belly & back or without, so I can book you in?'),
   L('تم تأكيد ميعادك يا فندم في مركز H&P الطبي – أبوظبي 🗓️\n• اليوم والتاريخ: [اليوم]\n• الساعة: [الوقت]\n• الخدمة: عرض خاص – 3 جلسات ليزر [فل بادي من غير / بالبطن والضهر]','Your appointment at H&P Medical Center – Abu Dhabi is confirmed 🗓️\n• Day & date: [day]\n• Time: [time]\n• Service: Special offer – 3 laser sessions [full body without / with belly & back]')],
 cell:[L('أهلاً بحضرتك في مركز H&P الطبي – أبوظبي ✨\nيسعدنا نساعدك تتخلصي من الدهون الموضعية العنيدة وتصغّري المقاس بالسنتي مع كورس إبرة سيلوتريكس المتكامل (شهر كامل).\nالكورس شامل:\n✅ إبرة سيلوتريكس الإسبانية الأصلية لتذويب الدهون العنيدة (البطن، الجنب، الدقن المزدوج، الدراعات، والرجلين) وشد الجلد\n✅ جلسة مساج ليمفاوي لتصريف الدهون المفتتة والسوائل\n✅ متابعة تغذية كل أسبوع لمدة شهر لنزول وزن من 4 لـ 8 كيلو في الشهر (مع الالتزام بتعليمات الأخصائي والمتابعة)\n✅ 4 فحوصات أسبوعية على جهاز السيكا الألماني لقياس الدهون والسوائل والعضلات\n💰 سعر الكورس كامل: 500 درهم بس\n💡 ممكن أعرف إيه أكتر منطقة حابة تصغّري مقاسها، علشان أرتبلك ميعاد التقييم وفحص السيكا مع الدكتور؟','Welcome to H&P Medical Center – Abu Dhabi ✨\nWe can help you get rid of stubborn local fat and lose inches with the complete one-month Cellutrix course.\nIncludes:\n✅ Original Spanish Cellutrix injection for stubborn fat (belly, flanks, double chin, arms, legs) and firmer skin\n✅ A lymphatic massage session to clear the broken-down fat and fluid\n✅ Weekly nutrition follow-up for a month, for 4–8 kg a month (if you follow the dietitian and attend)\n✅ 4 weekly scans on the German Seca device for fat, fluid and muscle\n💰 Full course: only 500 AED\n💡 Which area would you most like to reduce, so I can book your assessment and Seca scan with the doctor?'),
   L('تم تأكيد ميعادك يا فندم في مركز H&P الطبي – أبوظبي 🗓️\n• اليوم والتاريخ: [اليوم]\n• الساعة: [الوقت]\n• الخدمة: التقييم الطبي + أول فحص على جهاز السيكا + بدء كورس سيلوتريكس (الإبرة + المساج الليمفاوي + متابعة تغذية شهر + 4 فحوصات سيكا بـ 500 درهم)','Your appointment at H&P Medical Center – Abu Dhabi is confirmed 🗓️\n• Day & date: [day]\n• Time: [time]\n• Service: medical assessment + first Seca scan + start of the Cellutrix course (injection + lymphatic massage + 1 month nutrition + 4 Seca scans for 500 AED)')],
 moun:[L('أهلاً بحضرتك في مركز H&P الطبي – أبوظبي ✨\nيسعدنا نساعدك توصلي لهدفك وتنزلي من 5 لـ 12 كيلو في الشهر (حسب الالتزام واستجابة الجسم) مع كورس المونجارو الطبي المتكامل (3 شهور).\nالكورس شامل:\n✅ إبر المونجارو الأصلية المعتمدة لمدة 3 شهور\n✅ متابعة طبية كل أسبوع لضبط الجرعة وتجنب الغثيان وثبات الوزن\n✅ متابعة تغذية كل أسبوع لحماية العضلات ومنع ترهل الجلد\n✅ فحص كل أسبوع على جهاز السيكا الألماني لقياس الدهون والسوائل ومعدل الحرق\n💰 سعر الكورس للـ 3 شهور: 2,800 درهم بس\n💡 ممكن أعرف حضرتك حابة تنزلي كام كيلو تقريباً، علشان أرتبلك ميعاد التقييم مع الدكتور؟','Welcome to H&P Medical Center – Abu Dhabi ✨\nWe can help you reach your goal and lose 5–12 kg a month (depending on commitment and your body\'s response) with the complete 3-month medical Mounjaro course.\nIncludes:\n✅ Original approved Mounjaro pens for 3 months\n✅ Weekly medical follow-up to set the dose and avoid nausea and plateaus\n✅ Weekly nutrition follow-up to protect muscle and prevent sagging\n✅ A weekly German Seca scan for fat, fluid and burn rate\n💰 3-month course: only 2,800 AED\n💡 Roughly how many kilos would you like to lose, so I can book your assessment with the doctor?'),
   L('تم تأكيد ميعادك يا فندم في مركز H&P الطبي – أبوظبي 🗓️\n• اليوم والتاريخ: [اليوم]\n• الساعة: [الوقت]\n• الخدمة: التقييم الطبي + فحص تكوين الجسم على جهاز السيكا الألماني + بدء كورس المونجارو (3 شهور)','Your appointment at H&P Medical Center – Abu Dhabi is confirmed 🗓️\n• Day & date: [day]\n• Time: [time]\n• Service: medical assessment + German Seca body-composition scan + start of the Mounjaro course (3 months)')]
};
const RULES5=[
 [L('قاعدة الـ 3 دقايق','The 3-minute rule'),L('رد على أي رسالة واتساب أو مكالمة جديدة في أقل من 3 دقايق.','Reply to any new WhatsApp or call within 3 minutes.')],
 [L('متقولش السعر لوحده','Never give the price alone'),L('اربطه دايماً باللي في الكورس. مونجارو: 3 شهور + إبر أصلية + 12 متابعة طبية وغذائية + 12 فحص سيكا. سيلوتريكس: الإبرة + مساج ليمفاوي + تغذية شهر + 4 سيكا.','Always tie it to what\'s included. Mounjaro: 3 months + original pens + 12 medical & nutrition follow-ups + 12 Seca scans. Cellutrix: injection + lymphatic massage + 1 month nutrition + 4 Seca.')],
 [L('الهدف هو الميعاد','The goal is the appointment'),L('هدف المكالمة والشات إننا نحدد يوم وساعة الزيارة، مش استشارة طبية على التليفون.','The goal of every call and chat is a visit day and time, not a medical consultation by phone.')],
 [L('سيلوتريكس: ركز على الدهون والمقاس','Cellutrix: focus on fat and inches'),L('كلامك عن تذويب الدهون العنيدة وتصغير المقاس. السيلوليت بس لما العميلة تتكلم عن الرجلين. ولو سأل كام إبرة: "أغلب العملاء إبرة واحدة، والدكتور يحدد بعد فحص السيكا".','Talk about stubborn fat and inches. Cellulite only when she mentions legs. If asked how many injections: "most need one; the doctor decides after the Seca scan".')],
 [L('اختيارين دايماً','Always two options'),L('آخر كل مكالمة أو شات اعرض ميعادين: "بكرة الساعة 4 العصر ولا 7 بالليل أنسب لحضرتك؟"','End every call or chat with two times: "Would tomorrow at 4 pm or 7 pm suit you better?"')]
];
/* ---- Reta weight-loss course (client offer card + Quality/Zeinab email, 3 Dec 2026) ----
   Facts from the client only: 4 months; burns internal (visceral) fat, weight loss, energy;
   nutrition follow-up with the doctor + German Seca scan; 3,200 AED; must be done under the doctor's supervision.
   Quality's note says it is stronger than the Mounjaro course: agents present that only with the
   doctor-supervision condition, never as a promise, and never name a drug or active ingredient. */
const RETA_QA=[
 [L('إيه الفرق بينه وبين كورس المونجارو؟','How is it different from the Mounjaro course?'),L('كورس ريتا مدته 4 شهور وبيركز على حرق الدهون الداخلية وإنقاص الوزن وطاقة الجسم، وهو من أقوى كورسات إنقاص الوزن عندنا، بس شرطه الأساسي إن حضرتك تكمليه كله تحت إشراف الدكتور. والدكتور في الاستشارة هو اللي بيحدد الأنسب لحضرتك بين الكورسين حسب حالتك.','The Reta course runs 4 months and focuses on burning internal fat, weight loss and energy. It is one of our strongest weight-loss courses, but the key condition is completing it under the doctor\'s supervision. In the consultation the doctor decides which of the two courses suits you.')],
 [L('يعني إيه الدهون الداخلية؟','What is internal fat?'),L('دي الدهون اللي جوه البطن حوالين الأعضاء، ومش بتبان على الميزان العادي. علشان كده الكورس فيه فحص على جهاز السيكا الألماني اللي بيقيس كتلة الدهون في الجسم، والدكتور بيتابع النزول بالأرقام.','It is the fat inside the belly around the organs, and a normal scale doesn\'t show it. That is why the course includes the German Seca scan, which measures body fat mass, so the doctor follows the drop in numbers.')],
 [L('الكورس عبارة عن إيه؟ إبر ولا أقراص؟','What is the course exactly? Injections or pills?'),L('الكورس بيكفي 4 شهور، وشامل متابعة غذائية مع الدكتور وفحص على جهاز السيكا الألماني. وتفاصيل العلاج وطريقة استخدامه الدكتور بيشرحها لحضرتك في الاستشارة، لأنها بتتحدد حسب حالتك.','The course covers 4 months and includes nutrition follow-up with the doctor and a German Seca scan. The doctor explains the treatment and how it is used in the consultation, because it depends on your case.')],
 [L('هنزل كام كيلو؟','How many kilos will I lose?'),L('بيختلف من شخص للتاني حسب الجسم والالتزام بتعليمات الدكتور والتغذية. الدكتور بيحدد الهدف معاكي في الاستشارة ويتابع النزول بالأرقام على جهاز السيكا.','It differs from person to person, depending on the body and on following the doctor\'s and nutrition instructions. The doctor sets the goal with you in the consultation and follows the drop on the Seca device.')],
 [L('ليه لازم يكون تحت إشراف الدكتور؟','Why must it be under the doctor\'s supervision?'),L('علشان الدكتور بيراجع حالتك وتاريخك المرضي الأول، وبيتابعك طول الكورس ويظبط الخطة حسب استجابة جسمك ونتيجة فحص السيكا. وده شرط أساسي علشان الكورس يدي أحسن نتيجة.','Because the doctor first reviews your health and medical history, then follows you through the course and adjusts the plan to your body\'s response and the Seca results. This is the key condition for the best result.')],
 [L('3,200 كتير','3,200 is a lot'),L('مقدّرين ده جداً. الـ 3,200 درهم للـ 4 شهور كلهم، يعني حوالي 800 درهم في الشهر، وشاملة المتابعة الغذائية مع الدكتور وفحص السيكا. والاستشارة الأولى مع الدكتور مجانية، فتقدري تيجي تتعرفي على الكورس الأول.','We understand. 3,200 AED covers all 4 months, about 800 AED a month, including nutrition follow-up with the doctor and the Seca scan. The first consultation with the doctor is free, so you can come and learn about the course first.')],
 [L('بيدي طاقة إزاي؟','How does it give energy?'),L('الكورس بيساعد الجسم يبقى عنده طاقة وإنتي بتخسي، ومع المتابعة الغذائية الدكتور بيظبطلك الأكل علشان متحسيش بتعب أو إرهاق.','The course helps the body keep its energy while you lose weight, and in the nutrition follow-up the doctor adjusts your eating so you don\'t feel tired.')],
 [L('لو وقفت الكورس وزني هيرجع؟','Will the weight come back after the course?'),L('المتابعة الغذائية مع الدكتور طول الـ 4 شهور بتساعدك تتعودي على نظام أكل صح، وده اللي بيساعدك تحافظي على وزنك بعد الكورس. والدكتور يوضحلك أكتر في الاستشارة.','The 4 months of nutrition follow-up with the doctor help you build healthy eating habits, which helps you keep your weight after the course. The doctor explains more in the consultation.')],
 [L('عندي سكر أو ضغط أو غدة، أو أنا حامل أو مرضعة، ينفع؟','I have diabetes, blood pressure or thyroid, or I am pregnant or breastfeeding. Is it OK?'),L('الدكتور بيراجع حالتك وتاريخك المرضي في أول زيارة، وهو اللي يقرر لو الكورس مناسب لحضرتك. ولو حضرتك حامل أو مرضعة لازم تبلّغي الدكتور.','The doctor reviews your health and history on the first visit and decides if the course suits you. If you are pregnant or breastfeeding, you must tell the doctor.')],
 [L('ينفع أقسّط؟','Can I pay in instalments?'),L('هتأكدلك حالاً من التيم ليدر لو التقسيط متاح على الكورس ده، وأرجعلك.','Let me confirm with my team leader whether instalments are available on this course and get back to you.')],
 SECA_QA
];
const RETA_CAUTION=L('لازم يتعمل تحت إشراف الطبيب (شرط الكلاينت). متقولش اسم أي دوا أو مادة فعالة، ومتقولش "معتمد" ولا "مضمون" ولا أرقام نزول (الكلاينت مدّاش أرقام). "أقوى من المونجارو" متتقالش كوعد، وبس لو العميل قارن، ومعاها شرط إشراف الدكتور. السعر قبل الضريبة زي باقي العروض. التقسيط على الكورس ده لسه مش متأكد: لو اتسألت، أكّد من التيم ليدر.',
  'Must be done under the doctor\'s supervision (client condition). Never name a drug or active ingredient, never say "approved" or "guaranteed", and never give weight-loss numbers (the client gave none). "Stronger than Mounjaro" is never a promise; use it only if the customer compares, and always with the doctor-supervision condition. The price is before VAT like all offers. Instalments on this course are not confirmed yet: if asked, check with your team leader.');
{ const reta={id:'focus_reta',camp:'focus',need:'weight_loss',tier:'upgrade',cat:'weight',st:'ok',slide:L('كارت عرض الكلاينت + إيميل الكواليتي 3 ديسمبر','Client offer card + Quality email, 3 Dec'),
   ar:'كورس ريتا لإنقاص الوزن (4 شهور)',en:'Reta weight-loss course (4 months)',
   price:'3,200',pn:L('كورس يكفي 4 شهور + متابعة غذائية مع الدكتور + فحص جهاز السيكا الألماني + تحت إشراف الطبيب','Course for 4 months + nutrition follow-up with the doctor + German Seca scan + under the doctor\'s supervision'),
   what:L('كورس لإنقاص الوزن لمدة 4 شهور: بيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة. شامل متابعة غذائية مع الدكتور وفحص على جهاز السيكا الألماني، والكورس كله بيتعمل تحت إشراف الطبيب.','A 4-month weight-loss course that helps burn internal fat, lose weight and give the body energy. It includes nutrition follow-up with the doctor and a German Seca scan, and the whole course is done under the doctor\'s supervision.'),
   who:L('العميل بيقول: "عايز أخس"، "كرشي / بطني مش بتنزل"، "حاسس إني تعبان ومفيش طاقة"، أو جرب المونجارو أو إبر تانية وعايز حاجة أقوى.','The customer says: "I want to lose weight", "my belly won\'t go down", "I feel tired with no energy", or tried Mounjaro or other pens and wants something stronger.'),
   say:L('عندنا كورس ريتا لإنقاص الوزن لمدة 4 شهور بـ 3,200 درهم قبل الضريبة: بيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة، وشامل متابعة غذائية مع الدكتور وفحص على جهاز السيكا الألماني، والكورس كله تحت إشراف الطبيب.','We have the Reta weight-loss course for 4 months at 3,200 AED before VAT: it helps burn internal fat, lose weight and gives the body energy, with nutrition follow-up with the doctor and a German Seca scan, all under the doctor\'s supervision.'),
   qa:RETA_QA,caution:RETA_CAUTION,focus:true,nogift:true};
  const at=OFFERS.findIndex(o=>o.id==='focus_mounjaro'); if(at>=0) OFFERS.splice(at+1,0,reta); else OFFERS.unshift(reta);
  if(typeof VARIANTS!=='undefined'){ const i=VARIANTS.findIndex(v=>v.id==='fv_moun'); const v={id:'fv_reta',o:'focus_reta',t:L('[العروض الحالية] كورس ريتا لإنقاص الوزن (4 شهور)','[Focus] Reta weight-loss course (4 months)'),p:3200}; if(i>=0) VARIANTS.splice(i+1,0,v); else VARIANTS.unshift(v); }
  if(typeof WA_NOGIFT!=='undefined') WA_NOGIFT.add('focus_reta');
  if(typeof WA_DESC!=='undefined') WA_DESC.focus_reta=['4 شهور: بيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة + متابعة غذائية مع الدكتور + فحص سيكا، تحت إشراف الطبيب','4 months: helps burn internal fat, lose weight and boost energy + nutrition follow-up with the doctor + Seca scan, under the doctor\'s supervision'];
  if(typeof WA_LINES!=='undefined') WA_LINES.focus_reta=['كورس ريتا لإنقاص الوزن (4 شهور): 3,200 درهم','Reta weight-loss course (4 months): 3,200 AED','3,200'];
  if(typeof SYN!=='undefined') Object.assign(SYN,{'ريتا':'reta ريتا تخسيس','reta':'ريتا','retatrutide':'ريتا','دهون داخليه':'ريتا','الدهون الداخليه':'ريتا','طاقه':'ريتا','العروض الحاليه':'سيلوتريكس مونجارو ريتا ليزر','focus':'cellutrix mounjaro reta laser'});
  if(typeof UPDATES!=='undefined') UPDATES.unshift([L('3 ديسمبر 2026','3 Dec 2026'),L('عرض جديد في "العروض الحالية": كورس ريتا لإنقاص الوزن، 4 شهور بـ 3,200 درهم. بيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة، وشامل متابعة غذائية مع الدكتور وفحص جهاز السيكا الألماني، والكورس كله لازم يكون تحت إشراف الطبيب. متقولش اسم دوا ولا أرقام نزول، وأي سؤال طبي للدكتور.','New focus offer: the Reta weight-loss course, 4 months for 3,200 AED. It helps burn internal fat, lose weight and gives energy, with nutrition follow-up with the doctor and a German Seca scan, and the whole course must be under the doctor\'s supervision. Never name a drug or give weight-loss numbers; medical questions go to the doctor.')]);
  ['mounjaro','eid_mounjaro','focus_mounjaro'].forEach(id=>{ const o=OFFERS.find(x=>x.id===id); if(o) o.caution=(o.caution?o.caution+' ':'')+L('🆕 فيه كمان كورس ريتا لإنقاص الوزن (4 شهور بـ 3,200) تحت إشراف الطبيب، والدكتور هو اللي يحدد الأنسب بين الكورسين.','🆕 There is also the Reta weight-loss course (4 months, 3,200) under the doctor\'s supervision; the doctor decides which course suits.'); });
}
MOUN_QA.splice(2,0,[L('فيه حاجة أقوى من المونجارو؟','Is there anything stronger than Mounjaro?'),L('عندنا كمان كورس ريتا لإنقاص الوزن لمدة 4 شهور بـ 3,200 درهم، ومن أقوى كورسات إنقاص الوزن عندنا، بشرط إنه يتعمل كله تحت إشراف الدكتور. والدكتور في الاستشارة هو اللي يحدد الأنسب لحضرتك بين الكورسين.','We also have the Reta weight-loss course, 4 months for 3,200 AED, one of our strongest weight-loss courses, on condition it is done fully under the doctor\'s supervision. The doctor decides in the consultation which course suits you.')]);
CARDS.splice(CARDS.findIndex(c=>c.k==='moun')+1,0,
 {k:'reta',icon:'🔋',tone:'weight',title:L('كورس ريتا لإنقاص الوزن (4 شهور)','Reta weight-loss course (4 months)'),
  sub:L('3,200 درهم للـ 4 شهور (حوالي 800 في الشهر): كورس يكفي 4 شهور + متابعة غذائية مع الدكتور + فحص جهاز السيكا الألماني. بيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة، والكورس كله تحت إشراف الطبيب.','3,200 AED for 4 months (about 800 a month): a 4-month course + nutrition follow-up with the doctor + German Seca scan. Helps burn internal fat, lose weight and gives the body energy, all under the doctor\'s supervision.'),
  hook:L('عندنا كورس ريتا الجديد لإنقاص الوزن: 4 شهور بيساعدوا على حرق الدهون الداخلية وإنقاص الوزن وبيدوا الجسم طاقة، تحت إشراف الطبيب، بـ 3,200 درهم.','We have the new Reta weight-loss course: 4 months that help burn internal fat, lose weight and give the body energy, under the doctor\'s supervision, for 3,200 AED.'),
  ask:L('ممكن أعرف حضرتك حابة تنزلي كام كيلو تقريباً؟ وأكتر حاجة مضايقاكي البطن ولا الوزن كله؟ وجربتي قبل كده دايت أو إبر؟','Roughly how many kilos would you like to lose? Is it mostly the belly or overall weight? Have you tried diets or injections before?'),
  pitch:L('الكورس مدته 4 شهور، وبيساعد على حرق الدهون الداخلية وإنقاص الوزن وبيدي الجسم طاقة. وشامل متابعة غذائية مع الدكتور، وفحص على جهاز السيكا الألماني نشوف بيه النزول في الدهون بالأرقام. والكورس كله بيتعمل تحت إشراف الطبيب علشان يدي أحسن نتيجة. وكل ده بـ 3,200 درهم للـ 4 شهور قبل الضريبة، يعني حوالي 800 درهم في الشهر.','The course runs 4 months and helps burn internal fat, lose weight and gives the body energy. It includes nutrition follow-up with the doctor and a German Seca scan so we see the fat loss in numbers. The whole course is done under the doctor\'s supervision for the best result. All for 3,200 AED for 4 months before VAT, about 800 AED a month.'),
  extra:L('لو قارنت بالمونجارو أو قالت إنها جربته: "كورس ريتا من أقوى كورسات إنقاص الوزن عندنا، بس شرطه إن حضرتك تكمليه كله تحت إشراف الدكتور. والدكتور في الاستشارة هو اللي يحدد الأنسب لحضرتك بين الكورسين."','If she compares with Mounjaro or says she tried it: "The Reta course is one of our strongest weight-loss courses, but the condition is completing it fully under the doctor\'s supervision. The doctor decides in the consultation which course suits you."'),
  ids:['focus_reta'],qa:RETA_QA,
  dont:L('متقولش "مضمون" ولا "أقوى من المونجارو" كوعد بنتيجة، ومتقارنش غير لو العميل سأل، ودايماً مع شرط إشراف الدكتور. متقولش اسم أي دوا أو مادة فعالة، ولا "معتمد" أو "FDA". متقولش أرقام نزول. متقولش إنه مناسب للعميل، الدكتور هو اللي يقرر. التقسيط: أكّد من التيم ليدر.','Never say "guaranteed" or promise it is "stronger than Mounjaro"; compare only if the customer asks, always with the doctor-supervision condition. Never name a drug or active ingredient, or say "approved" or "FDA". No weight-loss numbers. Never say it suits the customer; the doctor decides. Instalments: check with your team leader.')});
LEARN.reta={rows:[
  [L('إيه هو؟','What is it?'),L('كورس ريتا لإنقاص الوزن، مدته 4 شهور، وبيتعمل كله تحت إشراف الطبيب (ده شرط الكلاينت).','The Reta weight-loss course: 4 months, done entirely under the doctor\'s supervision (client condition).')],
  [L('بيعمل إيه (3 حاجات)','What it does (3 things)'),L('1) بيساعد على حرق الدهون الداخلية. 2) بيساعد على إنقاص الوزن. 3) بيدي الجسم طاقة.','1) Helps burn internal (visceral) fat. 2) Helps weight loss. 3) Gives the body energy.')],
  [L('شامل إيه؟','What is included?'),L('كورس يكفي 4 شهور + متابعة غذائية مع الدكتور + فحص على جهاز السيكا الألماني.','A course for 4 months + nutrition follow-up with the doctor + German Seca scan.')],
  [L('السعر','Price'),L('3,200 درهم قبل الضريبة للكورس كله = حوالي 800 درهم في الشهر.','3,200 AED before VAT for the whole course ≈ 800 AED a month.')],
  [L('مقارنة بالمونجارو (للمعلومة)','Versus Mounjaro (for your knowledge)'),L('حسب الكواليتي (زينب): كورس ريتا أقوى ونتايجه أفضل من كورس المونجارو بكتير، بشرط إتمام الكورس تحت إشراف الطبيب. ده للمعلومة: مع العميل متقولهاش كوعد، والدكتور هو اللي يحدد الأنسب.','Per Quality (Zeinab): the Reta course is much stronger with better results than the Mounjaro course, on condition it is completed under the doctor\'s supervision. For your knowledge only: never promise it to the customer; the doctor decides.')],
  [L('الدهون الداخلية','Internal fat'),L('الدهون اللي جوه البطن حوالين الأعضاء، ومش بتبان على الميزان العادي.','Fat inside the belly around the organs; a normal scale doesn\'t show it.')],
  [L('جهاز السيكا بيقيس إيه؟','What does the Seca measure?'),SECA_INFO],
  [L('لسه مستنيين تأكيد','Still to confirm'),L('اسم العلاج وطريقة استخدامه، عدد فحوصات السيكا والمتابعات، والتقسيط (تابي/تمارا). لحد ما تتأكد: الدكتور بيشرح العلاج، والباقي أكّده من التيم ليدر.','Treatment name and how it is used, number of Seca scans and follow-ups, and instalments (Tabby/Tamara). Until confirmed: the doctor explains the treatment; check the rest with your team leader.')]
 ],
 cmp:{head:['',L('كورس ريتا','Reta course'),L('كورس مونجارو','Mounjaro course')],rows:[
  [L('المدة','Duration'),L('4 شهور','4 months'),L('3 شهور','3 months')],
  [L('السعر','Price'),'3,200','2,800'],
  [L('في الشهر تقريباً','Per month, about'),'800','933'],
  [L('بيركز على','Focus'),L('حرق الدهون الداخلية + إنقاص الوزن + طاقة','Internal fat + weight loss + energy'),L('إنقاص الوزن والشهية','Weight loss and appetite')],
  [L('شامل','Includes'),L('متابعة غذائية مع الدكتور + فحص سيكا','Nutrition follow-up with the doctor + Seca scan'),L('الإبر + متابعة طبية وغذائية كل أسبوع + سيكا كل أسبوع','Pens + weekly medical & nutrition follow-up + weekly Seca')],
  [L('الشرط','Condition'),L('لازم تحت إشراف الطبيب','Must be under the doctor\'s supervision'),L('دوا بروشتة، الدكتور يحدد الجرعة','Prescription medicine; the doctor sets the dose')]]}};
WA_MSG.reta=[L('أهلاً بحضرتك في مركز H&P الطبي – أبوظبي ✨\nيسعدنا نساعدك توصلي لهدفك مع كورس ريتا لإنقاص الوزن (4 شهور).\nالكورس:\n✅ بيساعد على حرق الدهون الداخلية\n✅ بيساعد على إنقاص الوزن\n✅ بيدي الجسم طاقة\nوشامل:\n✅ متابعة غذائية مع الدكتور\n✅ فحص على جهاز السيكا الألماني\n👨‍⚕️ الكورس كله تحت إشراف الطبيب\n💰 سعر الكورس للـ 4 شهور: 3,200 درهم\n💡 ممكن أعرف حضرتك حابة تنزلي كام كيلو تقريباً، علشان أرتبلك ميعاد الاستشارة المجانية مع الدكتور؟',
  'Welcome to H&P Medical Center – Abu Dhabi ✨\nWe can help you reach your goal with the Reta weight-loss course (4 months).\nThe course:\n✅ Helps burn internal fat\n✅ Helps weight loss\n✅ Gives the body energy\nIncludes:\n✅ Nutrition follow-up with the doctor\n✅ A German Seca scan\n👨‍⚕️ The whole course is under the doctor\'s supervision\n💰 4-month course: 3,200 AED\n💡 Roughly how many kilos would you like to lose, so I can book your free consultation with the doctor?'),
 L('تم تأكيد ميعادك يا فندم في مركز H&P الطبي – أبوظبي 🗓️\n• اليوم والتاريخ: [اليوم]\n• الساعة: [الوقت]\n• الخدمة: الاستشارة مع الدكتور + فحص على جهاز السيكا الألماني + كورس ريتا لإنقاص الوزن (4 شهور)','Your appointment at H&P Medical Center – Abu Dhabi is confirmed 🗓️\n• Day & date: [day]\n• Time: [time]\n• Service: consultation with the doctor + German Seca scan + Reta weight-loss course (4 months)')];
RULES5[1][1]+=L(' ريتا: 4 شهور + متابعة غذائية مع الدكتور + فحص سيكا، تحت إشراف الطبيب.',' Reta: 4 months + nutrition follow-up with the doctor + Seca scan, under the doctor\'s supervision.');
function learnHtml(c){ const d=LEARN[c.k]; if(!d) return '';
  return `<div class="kf-learn"><dl>${d.rows.map(([t,x])=>`<dt>${e_(t)}</dt><dd>${e_(x)}</dd>`).join('')}</dl>${d.cmp?`<div class="kf-scroll"><table class="kf-tbl kf-cmp"><thead><tr>${d.cmp.head.map(h=>`<th>${e_(h)}</th>`).join('')}</tr></thead><tbody>${d.cmp.rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${e_(x)}</td>`:`<th>${e_(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</div>`; }
function waHtml(c){ const m=WA_MSG[c.k]; if(!m) return '';
  return `<div class="kf-wa">${[[L('رسالة الترحيب (أول رد خلال 3 دقايق)','Welcome message (first reply within 3 minutes)'),m[0]],[L('رسالة تأكيد الميعاد (بعد ما يوافق)','Booking confirmation (after they agree)'),m[1]]].map(([t,x])=>`<div class="kf-q"><div class="kf-ll"><span>${t}</span>${cp(x)}</div><pre>${e_(x)}</pre></div>`).join('')}</div>`; }
let OPEN=(function(){ try{ return JSON.parse(localStorage.getItem('kf-open')||'null')||{}; }catch(e){ return {}; } })();
function waText(c){ const os=c.ids.map(fo).filter(Boolean);
  const lines=os.map(o=>'• '+(EN?(o.en||o.ar):o.ar).replace(/ — .*$/,'')+': '+o.price+' '+L('درهم','AED'));
  return L('أهلاً بحضرتك من مركز H&P الطبي ✨','Hello from H&P Medical Center ✨')+'\n'+c.title+'\n'+lines.join('\n')+(c.k!=='laser'?'\n'+L('شامل: ','Includes: ')+os[0].pn:'')+'\n'+L('الاستشارة الأولى مع الدكتور مجانية. تحبي أحجزلك ميعاد؟','The first consultation with the doctor is free. Shall I book you an appointment?'); }
function cp(t,lbl){ return `<button class="copy" data-a="copy" data-t="${e_(t)}">${lbl||L('نسخ','Copy')}</button>`; }
function line(lbl,t,cls){ return `<div class="kf-line ${cls||''}"><div class="kf-ll"><span>${lbl}</span>${cp(t)}</div><p>${e_(t)}</p></div>`; }
/* ---- compact layout: one service at a time, sub-tabs, and instant search (29 Nov, Mohamed: too much scrolling) ---- */
const sget=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:v; }catch(e){ return d; } };
const sset=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
let FSVC=sget('kf-svc','laser'), FTAB=sget('kf-tab','say'), FQ='';
const nz=s=>(typeof norm==='function'?norm(s):String(s||'').toLowerCase());
const stem=w=>w.length>3?w.replace(/^(بت|بي|ال|ي|ت|ب)/,''):w; // يوجع / بتوجع -> وجع
const has_=(n,w)=>n.includes(w)||n.includes(stem(w));
const SUBS=[['say','🗣',L('قول إيه','What to say')],['qa','❓',L('أسئلة العميل','Customer questions')],['learn','📘',L('اعرف الخدمة','Know the service')],['wa','💬',L('واتساب','WhatsApp')],['dont','⛔',L('ممنوعات','Don\'ts')]];
const GEN={k:'gen',icon:'🏅',title:L('قواعد عامة','General rules')};
function priceBrief(c){ return c.k==='laser'?L('555 · 700 · 850 · 1,000','555 · 700 · 850 · 1,000'):c.k==='cell'?'500':c.k==='moun'?'2,800':c.k==='reta'?'3,200':''; }
function pricesHtml(c){ const os=c.ids.map(fo).filter(Boolean);
  return c.k==='laser'
    ? `<table class="kf-tbl kf-ptbl"><thead><tr><th>${L('3 جلسات','3 sessions')}</th><th>${L('سيدات','Women')}</th><th>${L('رجال','Men')}</th></tr></thead><tbody>
        <tr><td>${L('من غير البطن والضهر','Without belly & back')}</td><td><b>555</b></td><td><b>700</b></td></tr>
        <tr><td>${L('بالبطن والضهر','With belly & back')}</td><td><b>850</b></td><td><b>1,000</b></td></tr></tbody></table>`
    : `<div class="kf-price"><b>${e_(os[0]?os[0].price:'')}</b> ${L('درهم','AED')}</div><div class="kf-incs">${String(os[0]?os[0].pn:'').split(' + ').map(x=>`<span>${e_(x)}</span>`).join('')}</div>`; }
function sayHtml(c){ return `<div class="kf-right">${line(L('1. الهوك (أول جملة بعد ما تعرّف نفسك)','1. Hook (first line after you introduce yourself)'),c.hook,'is-hook')}${line(L('2. سؤال الاحتياج','2. Need question'),c.ask)}${line(L('3. اعرض العرض واربطه بالاحتياج','3. Pitch, tied to the need'),c.pitch)}${c.pitchMen?line(L('لو العميل راجل','If the customer is a man'),c.pitchMen):''}${c.extra?line(L('جملة إضافية','Extra line'),c.extra):''}</div>`; }
function qaHtml(c){ return `<div class="kf-qa kf-acc">${c.qa.map(([q,a],i)=>`<details class="kf-q"${i===0?' open':''}><summary>${e_(q)}</summary><div class="kf-a"><p>${e_(a)}</p>${cp(a)}</div></details>`).join('')}</div>`; }
function genHtml(){ return `<div class="kf-gen"><div class="panel kf-rules"><b>🏅 ${L('قواعد ذهبية كل يوم (من دليل الكلاينت)','Daily golden rules (client guide)')}</b><ol>${RULES5.map(([t,x])=>`<li><b>${e_(t)}:</b> ${e_(x)}</li>`).join('')}</ol></div>
   <div class="panel kf-other"><b>💬 ${L('بعد ما العميل يحجز أو يقتنع: عرّفه بباقي خدماتنا في جملة','After the customer books or is convinced: mention our other services in one line')}</b>
    ${line(L('قول','Say'),OTHER_SAY)}
    <div class="kf-mut">${L('متشرحش الخدمات التانية ولا تقول أسعارها غير لو العميل سأل. ولو سأل، دوّر عليها في بوصلة زي ما بتعمل.','Don\'t explain the other services or quote their prices unless the customer asks. If they do, look them up in Bousla as usual.')}</div></div>
   <div class="panel"><b>📞 ${L('خطوات المكالمة','Call steps')}</b><div class="kf-steps kf-steps-l">${STEPS.map(s=>`<span>${s}</span>`).join('')}</div><button class="ib" data-a="go" data-v="flow-0">${L('افتح السكريبت كامل','Open the full script')}</button></div></div>`; }
const OTHER_SAY=L('وحبيت أعرّف حضرتك إن المركز عنده كمان خدمات للبشرة والبوتوكس والفيلر ونحت القوام، ولو حابة تعرفي عنها أكتر، الدكتور يوضحلك في الاستشارة، أو أبعتلك التفاصيل على الواتساب.','I\'d also like you to know the center offers skin care, Botox, fillers and body contouring. If you\'d like to know more, the doctor can explain at the consultation, or I can send you the details on WhatsApp.');
const STEPS=[L('1️⃣ عرّف نفسك والمركز في جملة','1️⃣ Introduce yourself and the center in one line'),L('2️⃣ الهوك: العرض في جملة','2️⃣ Hook: the offer in one line'),L('3️⃣ سؤال الاحتياج','3️⃣ Need question'),L('4️⃣ العرض + الاستشارة المجانية + اختيارين','4️⃣ Pitch + free consultation + two times'),L('5️⃣ بعد الحجز: باقي خدماتنا في جملة','5️⃣ After booking: other services in one line')];
/* search index: every answer, line, fact and message, tagged with its service and tab */
let IDX=null;
function buildIdx(){ IDX=[]; const add=(c,tab,t,x)=>IDX.push({c,tab,t,x,n:nz(t+' '+x)});
  CARDS.forEach(c=>{ add(c,'say',L('الهوك','Hook'),c.hook); add(c,'say',L('سؤال الاحتياج','Need question'),c.ask); add(c,'say',L('اعرض العرض','Pitch'),c.pitch);
    if(c.pitchMen) add(c,'say',L('لو العميل راجل','If a man'),c.pitchMen); if(c.extra) add(c,'say',L('جملة إضافية','Extra line'),c.extra);
    add(c,'say',L('السعر','Price'),c.sub); c.qa.forEach(([q,a])=>add(c,'qa',q,a));
    (LEARN[c.k]?LEARN[c.k].rows:[]).forEach(([t,x])=>add(c,'learn',t,x)); add(c,'dont',L('ممنوعات','Don\'ts'),c.dont);
    (WA_MSG[c.k]||[]).forEach((m,i)=>add(c,'wa',i?L('رسالة تأكيد الميعاد','Booking confirmation'):L('رسالة الترحيب','Welcome message'),m)); });
  RULES5.forEach(([t,x])=>add(GEN,'gen',t,x)); add(GEN,'gen',L('باقي خدماتنا','Our other services'),OTHER_SAY); }
const HINTS=[L('يوجع','pain'),L('تقسيط','instalments'),L('سيكا','Seca'),L('حامل','pregnant'),L('كام إبرة','how many'),L('أوزمبك','Ozempic'),L('رجال','men'),L('الغبغب','double chin')];
function mark(t,q){ const s=e_(t); if(!q) return s; const words=q.split(/\s+/).filter(w=>w.length>1).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')); if(!words.length) return s; try{ return s.replace(new RegExp('('+words.join('|')+')','gi'),'<mark>$1</mark>'); }catch(e){ return s; } }
function resultsHtml(q){ if(!IDX) buildIdx(); const words=nz(q).split(/\s+/).filter(Boolean); if(!words.length) return '';
  const syn=typeof SYN!=='undefined'?SYN:{};
  const hit=it=>words.every(w=>has_(it.n,w)||(syn[w]&&nz(syn[w]).split(/\s+/).some(s=>s&&it.n.includes(s))));
  const r=IDX.filter(hit).slice(0,30);
  // 6 Dec 2026 (KB misses: "ريستال" typed here): not a focus service -> show the matches from all of Bousla right here,
  // and only call it a miss (.kf-none, logged) when the whole guide has nothing either.
  if(!r.length){ let all=[]; try{ all=typeof search==='function'?search(q).slice(0,6):[]; }catch(e){}
    if(all.length) return `<div class="kf-other"><div class="kf-res-n">${L('مش من العروض الحالية، بس لقيته في بوصلة:','Not a focus offer, but found in Bousla:')}</div>${all.map(e=>`<button class="kf-ohit" data-kf="go" data-g="${e_(e.go)}"><small>${e_(e.sec)}</small><b>${mark(e.title,q)}</b><span>${e_(String(e.sub||'').slice(0,110))}</span></button>`).join('')}<button class="kp-chip" data-kf="askall" data-v="${e_(q)}">${L('كل النتايج في بوصلة','All results in Bousla')}</button></div>`; }
  if(!r.length) return `<div class="kf-none">${L('مفيش نتيجة في العروض الحالية. جرّب كلمة تانية، أو','Nothing in the focus offers. Try another word, or')} <button class="kp-chip" data-kf="askall" data-v="${e_(q)}">${L('دوّر في بوصلة كلها','search all of Bousla')}</button></div>`;
  return `<div class="kf-res-n">${L(r.length+' نتيجة','Results: '+r.length)}</div>`+r.map(it=>`<div class="kf-hit"><div class="kf-ll"><span><span class="kf-tag t-${it.c.tone||'gen'}">${it.c.icon} ${e_(it.c.title.replace(/ — .*$/,'').replace(/ \(.*\)$/,''))}</span> ${e_(it.t)}</span><span class="kf-hacts">${cp(it.x)}<button class="ib" data-kf="open" data-s="${it.c.k}" data-t="${it.tab}">${L('افتح','Open')}</button></span></div><p>${mark(it.x,q)}</p></div>`).join(''); }
function cardHtml(c){
  const os=c.ids.map(fo).filter(Boolean); const tab=SUBS.some(s=>s[0]===FTAB)?FTAB:'say';
  const body=tab==='say'?sayHtml(c):tab==='qa'?qaHtml(c):tab==='learn'?learnHtml(c):tab==='wa'?waHtml(c):`<div class="kf-dont">⛔ ${e_(c.dont)}</div>`;
  return `<article class="kf-card t-${c.tone}" id="kf-${c.k}">
   <div class="kf-top"><div class="kf-pr">${pricesHtml(c)}<div class="kf-mut">${L('بالدرهم، قبل الضريبة','AED, before VAT')}</div></div>
    <div class="kf-sum"><p>${e_(c.sub)}</p><div class="kf-acts">${cp(waText(c),'📲 '+L('انسخ رسالة واتساب قصيرة','Copy short WhatsApp'))}${os.map(o=>`<button class="ib" data-a="go" data-v="o-${e_(o.id)}">${L('كارت العرض','Offer card')} ${e_(o.price)}</button>`).join('')}</div></div></div>
   <div class="kf-sub" role="tablist">${SUBS.map(([k,i,t])=>`<button role="tab" data-kf="tab" data-v="${k}" class="${k===tab?'on':''}" aria-selected="${k===tab}">${i} ${t}${k==='qa'?` <em>${c.qa.length}</em>`:''}</button>`).join('')}</div>
   <div class="kf-pane">${body}</div></article>`; }
function focusHtml(){
  const svc=CARDS.some(c=>c.k===FSVC)||FSVC==='gen'?FSVC:'laser';
  return `<section id="focus" class="kf">
   <div class="kf-head"><div><div class="eyebrow">⭐ ${L('العروض الحالية','Current focus offers')} <span class="kf-mut">· ${L('اتحدّث 3 ديسمبر 2026','Updated 3 Dec 2026')}</span></div>
     <h2>${L('بنكلم العملاء في الخدمات دي بس دلوقتي','Only these services on calls now')}</h2>
     <p class="kf-mut">${L('أي خدمة تانية العميل يسأل عنها، دوّر عليها في بوصلة عادي.','Anything else the customer asks about: search Bousla as usual.')}</p></div>
    <label class="kf-search">🔎<input id="kf-q" type="search" autocomplete="off" value="${e_(FQ)}" placeholder="${L('اسأل أو دوّر: يوجع؟ تقسيط؟ كام إبرة؟ حامل؟','Ask or search: pain? instalments? how many? pregnant?')}" aria-label="${L('دوّر في العروض الحالية','Search the focus offers')}"></label>
    <div class="kf-hints">${HINTS.map(h=>`<button class="kp-chip" data-kf="hint" data-v="${e_(h)}">${e_(h)}</button>`).join('')}</div></div>
   <div id="kf-res" class="kf-res"${FQ?'':' hidden'}>${FQ?resultsHtml(FQ):''}</div>
   <div id="kf-main"${FQ?' hidden':''}>
    <div class="kf-svcs" role="tablist">${CARDS.map(c=>`<button role="tab" data-kf="svc" data-v="${c.k}" class="t-${c.tone} ${c.k===svc?'on':''}" aria-selected="${c.k===svc}"><span>${c.icon}</span><b>${e_(c.title.replace(/ — .*$/,'').replace(/ \(.*\)$/,'').replace(/^كورس /,'').replace(/^Complete medical /,''))}</b><small>${priceBrief(c)} ${L('درهم','AED')}</small></button>`).join('')}<button role="tab" data-kf="svc" data-v="gen" class="t-gen ${svc==='gen'?'on':''}" aria-selected="${svc==='gen'}"><span>🏅</span><b>${L('قواعد وخطوات','Rules & steps')}</b><small>${L('لكل المكالمات','For every call')}</small></button></div>
    ${svc==='gen'?genHtml():cardHtml(CARDS.find(c=>c.k===svc))}
   </div></section>`; }
SEC.focus=focusHtml;
function showRes(){ const r=document.getElementById('kf-res'), m=document.getElementById('kf-main'); if(!r||!m) return; r.hidden=!FQ; m.hidden=!!FQ; r.innerHTML=FQ?resultsHtml(FQ):''; }
document.addEventListener('input',ev=>{ if(ev.target&&ev.target.id==='kf-q'){ FQ=ev.target.value.trim(); showRes(); } });
document.addEventListener('keydown',ev=>{ if(ev.target&&ev.target.id==='kf-q'&&ev.key==='Escape'){ ev.target.value=''; FQ=''; showRes(); } });

if(!VIEWS.some(v=>v[0]==='focus')) VIEWS.unshift(['focus',L('⭐ العروض الحالية','⭐ Current focus offers'),['focus']]);
// landing page: open "focus" when the link has no #section
if(!(location.hash||'').slice(1)) VIEW='focus';
// banner on the home and offers pages
const banner=()=>`<a class="kf-banner" href="#focus" data-kf="view" data-v="focus"><span>⭐</span><b>${L('العروض الحالية: عرض الليزر + سيلوتريكس 500 + مونجارو 2,800 + 🆕 ريتا 3,200','Current focus: laser offer + Cellutrix 500 + Mounjaro 2,800 + 🆕 Reta 3,200')}</b><em>${L('افتح','Open')} ${EN?'→':'←'}</em></a>`;
['home','offers'].forEach(k=>{ if(SEC[k]){ const f=SEC[k]; SEC[k]=function(){ return banner()+f.apply(this,arguments); }; } });

document.addEventListener('click',ev=>{ const b=ev.target.closest('[data-kf]'); if(!b) return; const k=b.dataset.kf;
  if(k==='svc'){ ev.preventDefault(); FSVC=b.dataset.v; sset('kf-svc',FSVC); renderMain(); }
  else if(k==='tab'){ ev.preventDefault(); FTAB=b.dataset.v; sset('kf-tab',FTAB); renderMain(); }
  else if(k==='open'){ ev.preventDefault(); FSVC=b.dataset.s; if(b.dataset.t!=='gen'){ FTAB=b.dataset.t; sset('kf-tab',FTAB); } sset('kf-svc',FSVC); FQ=''; renderMain(); const el=document.getElementById('kf-main'); if(el) el.scrollIntoView({block:'start'}); }
  else if(k==='hint'){ ev.preventDefault(); FQ=b.dataset.v; const i=document.getElementById('kf-q'); if(i){ i.value=FQ; i.focus(); } showRes(); }
  else if(k==='askall'){ ev.preventDefault(); const i=document.getElementById('q')||document.querySelector('.sbox input'); if(i){ i.value=b.dataset.v; i.focus(); i.dispatchEvent(new Event('input',{bubbles:true})); } }
  else if(k==='go'){ ev.preventDefault(); if(typeof go==='function') go(b.dataset.g); }
  else if(k==='view'){ ev.preventDefault(); ev.stopPropagation(); setView(b.dataset.v); }
},true);

/* ---------------- call scripts: short hook on the focus services ---------------- */
if(typeof FLOWS!=='undefined'&&FLOWS.length>=2){
  let DOCS=L('اعرض الاستشارة المجانية واقفل باختيارين. قول اسم الدكتور حسب الخدمة: الليزر والسيلوتريكس مع د. ياسمين درويش، أخصائية الجلدية والتجميل وخبرتها أكتر من 10 سنين. المونجارو والتغذية مع د. وليد شمحوط، أخصائي التغذية العلاجية.','Offer the free consultation and close with two choices. Name the doctor by service: laser and Cellutrix with Dr. Yasmine Darwish, dermatology and aesthetics specialist with 10+ years; Mounjaro and nutrition with Dr. Waleed Shamhot, clinical nutrition specialist.');
  if(noticeOn('waleed-leave')) DOCS=DOCS.replace('د. وليد شمحوط، أخصائي التغذية العلاجية','د. محمود (د. وليد شمحوط في إجازة دلوقتي)').replace('Dr. Waleed Shamhot, clinical nutrition specialist','Dr. Mahmoud (Dr. Waleed Shamhot is on leave now)');
  const DOCSAY=L('أول خطوة إن حضرتك تشرفينا في المركز، والاستشارة الأولى مع الدكتور مجانية، وهو اللي بيحدد الأنسب لحضرتك. يناسبك بكرة الساعة 5 العصر، ولا 8 بالليل؟ (في الفجيرة: "الاستشارة بـ 200 درهم، وبتتخصم من سعر الباكدج أو الخدمة لو حجزتي بعدها.")','The first step is to visit us; the first consultation with the doctor is free, and the doctor decides what suits you best. Would tomorrow at 5 pm or 8 pm suit you? (Fujairah: "The consultation is 200 AED, deducted from the package or service if you book after it.")');
  const C=CARDS.reduce((m,c)=>(m[c.k]=c,m),{});
  const pitchSteps=[
    [L('لو ليزر: اعرض العرض واربطه باللي قالته (أول مرة، أو عايزة البطن والضهر). للرجالة قول أسعار الرجالة.','If laser: pitch and tie it to what she said (first time, or wants belly and back). For men, give the men\'s prices.'),C.laser.pitch],
    [L('لو سيلوتريكس: اربط الكورس بالمنطقة اللي قالتها. متقولش الـ 500 لوحدها، قول الـ 4 حاجات اللي في الكورس.','If Cellutrix: tie the course to the area she named. Never say 500 alone; list the 4 parts of the course.'),C.cell.pitch],
    [L('لو مونجارو: اربط الكورس بالهدف اللي قالته. الجرعات بالإجابات المعتمدة بس، وأرقام النزول بس لو سألت ومعاها "حسب الالتزام".','If Mounjaro: tie the course to her goal. Doses: approved answers only; quote weight-loss numbers only if asked, with "if you follow the plan".'),C.moun.pitch],
    [L('لو ريتا: اربط الكورس بالهدف اللي قالته (وزن، بطن، طاقة). قول إنه تحت إشراف الطبيب، ومتقولش اسم دوا ولا أرقام نزول.','If Reta: tie the course to her goal (weight, belly, energy). Say it is under the doctor\'s supervision; never name a drug or give weight-loss numbers.'),C.reta.pitch]
  ];
  const tail=f=>{ const i=f.steps.findIndex(s=>/^(لو مترددة|If (she is )?hesitat)/i.test(s[0])); return i>=0?f.steps.slice(i):[]; };
  const fix=steps=>{ // after booking: cross-sell only inside the focus list, then mention the other services in one line
    const out=[]; steps.forEach(s=>{
      if(/Cross-sell/i.test(s[0])){ out.push([L('بعد التأكيد: اعرض خدمة تانية من العروض الحالية بس (مثلاً ليزر مع سيلوتريكس، أو مونجارو مع سيلوتريكس للمنطقة العنيدة). الدكتور هو اللي يحدد.','After confirming: offer one more service from the focus list only (e.g. laser with Cellutrix, or Mounjaro with Cellutrix for a stubborn area). The doctor decides.'),L('وعلى فكرة يا فندم، عندنا كمان عرض على [خدمة من العروض الحالية] بـ [السعر] درهم قبل الضريبة، وممكن تعمليها في نفس الزيارة. تحبي أضيفهالك؟','By the way, we also have an offer on [focus service] at [price] AED before VAT, and you can do it on the same visit. Shall I add it?')]);
        out.push([L('بعد التأكيد: عرّف العميل إن عندنا خدمات تانية في جملة واحدة. متشرحش ولا تقول أسعار غير لو سأل، ولو سأل دوّر في بوصلة عادي.','After confirming: tell the customer in one line that we have other services. Don\'t explain them or quote prices unless asked; if asked, look them up in Bousla as usual.'),L('وحبيت أعرّف حضرتك إن المركز عنده كمان خدمات للبشرة والبوتوكس والفيلر ونحت القوام، ولو حابة تعرفي عنها أكتر، الدكتور يوضحلك في الاستشارة، أو أبعتلك التفاصيل على الواتساب.','I\'d also like you to know the center offers skin care, Botox, fillers and body contouring. If you\'d like to know more, the doctor can explain at the consultation, or I can send you the details on WhatsApp.')]); }
      else out.push(s); }); return out; };
  const greet=L('صباح الخير / مساء الخير، معايا أستاذة [الاسم]؟ أهلاً بحضرتك، معاكي [اسمك] من مركز H&P الطبي في أبوظبي.','Good morning / Good evening, am I speaking with Ms [name]? Hello, this is [your name] from H&P Medical Center in Abu Dhabi.');
  const camp={t:L('ليد جديدة من حملة (العروض الحالية)','New campaign lead (focus offers)'),steps:[
    [L('عرّف نفسك والمركز في جملة واحدة، واتأكد إنك بتكلم الشخص الصح. متعرّفش بكل خدمات المركز، ومتسألش "الوقت مناسب؟" (طلب الكلاينت).','Introduce yourself and the center in one line and check you have the right person. Don\'t list the center\'s services, and never ask "is this a good time?" (client\'s request).'),greet],
    [L('لو سأل عن الليزر: الهوك + سؤال الاحتياج في نفس الجملة.','If they asked about laser: hook + need question together.'),L('حضرتك كنتي سألتي معانا عن الليزر، و','You asked us about laser, and ')+C.laser.hook.replace(/^بمناسبة/,'بمناسبة').replace(/^For/,'for')+' '+C.laser.ask],
    [L('لو سأل عن سيلوتريكس أو تذويب الدهون: الهوك + سؤال الاحتياج.','If they asked about Cellutrix or fat dissolving: hook + need question.'),L('حضرتك كنتي سألتي معانا عن إبرة سيلوتريكس، و','You asked us about the Cellutrix injection, and ')+C.cell.hook.replace(/^عندنا/,'عندنا').replace(/^We/,'we')+' '+C.cell.ask.replace(/ وجربتي.*$/,'').replace(/ Have you tried.*$/,'')],
    [L('لو سأل عن مونجارو أو إنقاص الوزن: الهوك + سؤال الاحتياج.','If they asked about Mounjaro or weight loss: hook + need question.'),L('حضرتك كنتي سألتي معانا عن المونجارو، و','You asked us about Mounjaro, and ')+C.moun.hook.replace(/^We/,'we')+' '+C.moun.ask.replace(/ وجربتي.*$/,'').replace(/ Have you tried.*$/,'')],
    [L('لو سأل عن ريتا، أو عايز حاجة أقوى من المونجارو: الهوك + سؤال الاحتياج. ولو قارن بين الكورسين: الدكتور هو اللي يحدد الأنسب.','If they asked about Reta or want something stronger than Mounjaro: hook + need question. If they compare the two: the doctor decides.'),L('حضرتك كنتي سألتي معانا عن إنقاص الوزن، و','You asked us about weight loss, and ')+C.reta.hook.replace(/^We/,'we')+' '+C.reta.ask],
    [L('لو سأل عن خدمة مش في العروض الحالية: ساعده عادي من بوصلة (البحث أو "العروض والأسعار")، وبعدها اعرض عليه عرض من العروض الحالية لو يناسبه.','If they asked about a service outside the focus list: help as usual from Bousla (search or "Offers & prices"), then offer a focus offer if it fits.'),''],
    ...pitchSteps,
    [DOCS,DOCSAY],
    ...fix(tail(FLOWS[0]))
  ]};
  const old={t:L('داتا قديمة (العروض الحالية)','Old data (focus offers)'),steps:[
    [L('عرّف نفسك والمركز في جملة واحدة، واتأكد إنك بتكلم الشخص الصح. متسألش "الوقت مناسب؟".','Introduce yourself and the center in one line and check you have the right person. Never ask "is this a good time?".'),greet],
    [L('الهوك: متقولش "حضرتك سألتي عن كذا"، ومتعرّفش بكل خدمات المركز. اذكر العروض الحالية بس واسأل سؤال اختيار.','Hook: don\'t say "you asked about…" and don\'t list all services. Name the focus offers only and ask a choice question.'),L('بكلم حضرتك علشان عندنا دلوقتي عروض خاصة على ليزر إزالة الشعر، وإبرة تذويب الدهون العنيدة، وكورسات إنقاص الوزن (مونجارو وريتا). حضرتك مهتمة بأنهي واحد فيهم أكتر؟','I\'m calling because we have special offers now on laser hair removal, a stubborn-fat injection and weight-loss courses (Mounjaro and Reta). Which one interests you most?')],
    [L('لو قالت "أنا كنت بتعامل معاكم قبل كده": اسألها عن تجربتها. لو اشتكت، وقّف البيع وابعت إيميل شكوى.','If she says she was a customer before: ask about her experience. If she complains, stop selling and send a complaint email.'),L('ممكن أعرف حضرتك كنتي عاملة إيه، وكانت التجربة عاملة إيه؟','May I ask what you had done with us, and how was the experience?')],
    [L('لو اختارت الليزر: قول العرض واسأل سؤال الاحتياج.','If she picks laser: give the offer and ask the need question.'),C.laser.hook+' '+C.laser.ask],
    [L('لو اختارت تذويب الدهون: قول العرض واسأل عن المنطقة.','If she picks fat dissolving: give the offer and ask about the area.'),C.cell.hook+' '+C.cell.ask],
    [L('لو اختارت إنقاص الوزن: قول العرض واسأل عن الهدف.','If she picks weight loss: give the offer and ask about the goal.'),C.moun.hook+' '+C.moun.ask],
    [L('لو اختارت إنقاص الوزن وعايزة حاجة أقوى، أو جربت المونجارو قبل كده: اعرض كورس ريتا، والدكتور يحدد الأنسب.','If she picks weight loss and wants something stronger, or tried Mounjaro before: offer the Reta course; the doctor decides.'),C.reta.hook+' '+C.reta.ask],
    [L('لو مش مهتمة بأي واحد منهم: اسأل عن اللي يهمها ودوّر في بوصلة عادي.','If none of them interests her: ask what she is interested in and look it up in Bousla as usual.'),L('ولا يهمك يا فندم. ممكن أعرف إيه أكتر حاجة حضرتك حابة تهتمي بيها دلوقتي؟','No problem at all. What would you most like to take care of at the moment?')],
    ...pitchSteps,
    [DOCS,DOCSAY],
    ...fix(tail(FLOWS[1]))
  ]};
  FLOWS[0]=camp; FLOWS[1]=old;
  if(typeof CALLCK!=='undefined'){ if(CALLCK.NEW) CALLCK.NEW.t=L('ليد جديدة من حملة (العروض الحالية)','New campaign lead (focus offers)'); if(CALLCK.OLDDATA) CALLCK.OLDDATA.t=L('داتا قديمة (العروض الحالية)','Old data (focus offers)'); }
}


/* ---------------- in-page filter on long sections (29 Nov) ----------------
   Type a word and only the matching items stay: objections, services guide, offers,
   call-script steps, Gulf dictionary, terms, pronunciation. */
const FLT={prices:'tbody tr',disp:'tbody tr',doctors:'tbody tr',center:'tbody tr',todo:'li',updates:'.audit-card, li, tbody tr',objections:'.obj',products:'article.prod',offers:'article.offer',flows:'li.ks-st',gulf:'.gl > .g',terms:'.gl > .g',pron:'.gl > .g'};
const FLTQ={};
function applyFilter(sec){ const id=sec.id, sel=FLT[id]; const q=nz(FLTQ[id]||''); const items=[...sec.querySelectorAll(sel)]; let n=0;
  items.forEach(it=>{ const ok=!q||q.split(/\s+/).every(w=>has_(nz(it.textContent),w)); it.classList.toggle('kf-hide',!ok); if(ok) n++; });
  const c=sec.querySelector('.kf-filter small'); if(c) c.textContent=q?L(n+' من '+items.length,n+' of '+items.length):L(items.length+' عنصر',items.length+' items'); }
function addFilters(){ Object.keys(FLT).forEach(id=>{ const sec=document.getElementById(id); if(!sec||sec.tagName!=='SECTION'||sec.querySelector('.kf-filter')) return;
    const items=sec.querySelectorAll(FLT[id]); if(items.length<6) return; const sh=sec.querySelector('.sh')||sec.firstElementChild; if(!sh) return;
    const lab=document.createElement('label'); lab.className='kf-filter'; lab.innerHTML=`🔎<input type="search" data-kff="${id}" autocomplete="off" placeholder="${L('فلتر في الصفحة دي… اكتب كلمة','Filter this page… type a word')}" aria-label="${L('فلتر','Filter')}" value="${e_(FLTQ[id]||'')}"><small></small>`;
    sh.appendChild(lab); applyFilter(sec); }); }
const wrapRM=()=>{ const _rm=renderMain; renderMain=function(){ try{ normWA(); }catch(e){} _rm.apply(this,arguments); try{ fixWA(); }catch(e){} try{ addNotices(); }catch(e){} navAll(); try{ addFilters(); }catch(e){} }; try{ addNotices(); }catch(e){} navAll(); try{ addFilters(); }catch(e){} wrapGo(); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',wrapRM); else setTimeout(wrapRM,0);
document.addEventListener('input',ev=>{ const id=ev.target&&ev.target.dataset&&ev.target.dataset.kff; if(!id) return; FLTQ[id]=ev.target.value.trim(); const sec=document.getElementById(id); if(id==='products') applyProd(); if(sec) applyFilter(sec); });


/* ---------------- faster navigation everywhere (29 Nov) ----------------
   1) Pages with several sections show one section at a time, with tabs on top.
   2) The services guide shows one service at a time (the chips switch it; typing in the filter shows all matches).
   3) Focus offers get a ⭐ badge in the offers list. */
if(typeof offerHtml==='function'){ const _oh=offerHtml; window.offerHtml=offerHtml=function(o){ let h=_oh.apply(this,arguments); if(o&&o.focus){ const star=`<span class="chip c-focus">⭐ ${L('العروض الحالية','Focus offer')}</span>`; h=o.camp==='focus'?h.replace(/<span class="chip c-cat">🎁 Big Gift Week<\/span>/,star):h.replace(/(<span class="chip c-eid">)/,star+'$1'); } return h; }; }
const SECN=EN?{home:'Home',rules:'Price rules',updates:'Updates',offers:'Offers',prices:'Price table',products:'Services guide',prep:'Before laser',branches:'Branches',doctors:'Doctors',center:'The center',flows:'Call script',objections:'Objections',gulf:'Gulf dictionary',terms:'Terms',pron:'Pronunciation'}
  :{home:'الرئيسية',rules:'قواعد الأسعار',updates:'التحديثات',offers:'العروض',prices:'جدول الأسعار',products:'دليل الخدمات',prep:'قبل جلسة الليزر',branches:'الفروع',doctors:'الدكاترة',center:'المركز',flows:'سكريبت المكالمة',objections:'الاعتراضات',gulf:'قاموس الخليجي',terms:'المصطلحات',pron:'نطق الأسماء'};
const SECI={home:'🏠',rules:'📏',updates:'🆕',offers:'🏷',prices:'💲',products:'📖',prep:'⚡',branches:'📍',doctors:'🩺',center:'🏥',flows:'📞',objections:'🛡',gulf:'🗣',terms:'📚',pron:'🔊'};
const secKey=()=>'kn-sec-'+VIEW;
function secLabel(s){ if(SECN[s.id]) return SECN[s.id]; const h=s.querySelector('h2'); return h?h.textContent.trim().slice(0,28):s.id; }
function applySecTabs(){ const m=document.querySelector('main'); if(!m) return; const old=m.querySelector('.kn-tabs'); if(old) old.remove();
  const secs=[...m.querySelectorAll(':scope > section[id]')].filter(s=>s.id!=='focus'&&s.offsetParent!==null||s.classList.contains('kn-off'));
  if(secs.length<2){ secs.forEach(s=>s.classList.remove('kn-off')); return; }
  let cur=sget(secKey(),''); if(!secs.some(s=>s.id===cur)) cur=secs[0].id;
  secs.forEach(s=>s.classList.toggle('kn-off',s.id!==cur));
  const bar=document.createElement('div'); bar.className='kn-tabs'; bar.setAttribute('role','tablist');
  bar.innerHTML=secs.map(s=>`<button role="tab" data-kn="sec" data-v="${s.id}" class="${s.id===cur?'on':''}" aria-selected="${s.id===cur}">${SECI[s.id]||'•'} ${e_(secLabel(s))}</button>`).join('');
  secs[0].parentNode.insertBefore(bar,secs[0]); }
function setSec(id){ sset(secKey(),id); applySecTabs(); try{ addFilters(); }catch(e){} }
let PROD=sget('kn-prod','');
function applyProd(){ const sec=document.getElementById('products'); if(!sec) return; const arts=[...sec.querySelectorAll('article.prod')]; if(!arts.length) return;
  const q=(FLTQ.products||'').trim(); if(!arts.some(a=>a.id==='p-'+PROD)) PROD=(arts[0].id||'').replace(/^p-/,'');
  arts.forEach(a=>a.classList.toggle('kn-off',!q&&a.id!=='p-'+PROD));
  sec.querySelectorAll('.filters button[data-a="go"]').forEach(b=>b.classList.toggle('on',!q&&b.dataset.v==='p-'+PROD)); }
// read/restore the remembered place (used by kb-nav.js for Back)
window.KN_NAV={get:()=>({prod:PROD,fsvc:FSVC,ftab:FTAB}),set:o=>{ if(!o) return; if(o.prod!=null){ PROD=o.prod; sset('kn-prod',PROD); } if(o.fsvc!=null){ FSVC=o.fsvc; sset('kf-svc',FSVC); } if(o.ftab!=null){ FTAB=o.ftab; sset('kf-tab',FTAB); } FQ=''; }};
const navAll=()=>{ try{ applySecTabs(); }catch(e){} try{ applyProd(); }catch(e){} };
document.addEventListener('click',ev=>{ const b=ev.target.closest('[data-kn="sec"]'); if(!b) return; ev.preventDefault(); setSec(b.dataset.v); window.scrollTo({top:0}); },true);
// go(): open the right tab / service before scrolling to the target
const wrapGo=()=>{ const _go=go; go=function(t){ try{ const vw=typeof viewOf==='function'?viewOf(t):null; if(vw&&vw!==VIEW){ VIEW=vw; renderMain(); }
      if(/^p-/.test(t||'')){ PROD=t.slice(2); sset('kn-prod',PROD); FLTQ.products=''; const i=document.querySelector('[data-kff="products"]'); if(i) i.value=''; }
      const el=document.getElementById(t); const s=el&&el.closest('main > section[id]'); if(s&&s.classList.contains('kn-off')) sset(secKey(),s.id); navAll(); try{ addFilters(); }catch(e){} }catch(e){}
    return _go.apply(this,arguments); }; };


/* ---------------- one current offer per service (30 Nov) ----------------
   Agents were confused by several offers at different prices for the same service.
   SUPER maps every older offer to the one that replaces it (focus first, then Special Offer).
   - Send to customer: older offers are hidden; picking one anywhere sends the current one.
   - Offer lists: older cards go to the end with a clear "not the current offer" line. */
const SUPER={mounjaro:'focus_mounjaro',eid_mounjaro:'focus_mounjaro',
  silutrix:'focus_cellutrix',silutrixabd:'focus_cellutrix',eid_cellutrix_chin:'focus_cellutrix',eid_abd_inj:'focus_cellutrix',
  laser1:'eid_laser_3',laser2:'eid_laser_w_full',
  nabota:'eid_nabota_w',dysport:'eid_dysport_w',sculptra:'eid_sculptra',rrsbox:'eid_rrs_box',restylane:'eid_restylane_lip',restyface:'eid_restylane_face',
  hydra:'eid_hydrafacial',oxy:'eid_oxygeneo',ultrasculpt:'eid_ultrasculpt',fatcourse:'eid_lasersculpt',cellulite:'eid_cellulite',gcell:'eid_gcell',lymph:'eid_madero',
  ud_beauty:'eid_beauty_pkg',ud_euro:'eid_euro_lift',ud_neck:'eid_neck_proto',ud_hands:'eid_hand_proto',ud_polynova:'eid_polynova_eye',ud_massage:'eid_massage_pkg'};
const curId=id=>{ let i=id, n=0; while(SUPER[i]&&n<5){ const nx=SUPER[i]; if(!OFFERS.some(o=>o.id===nx)) break; i=nx; n++; } return i; };
const isOld=id=>curId(id)!==id;
const isBgw=o=>o&&o.camp==='bgw'&&!o.focus&&!/^ud_/.test(o.id);
function normWA(){ if(typeof WA==='undefined'||!Array.isArray(WA.offers)) return; const n=[...new Set(WA.offers.map(curId))]; if(n.join()!==WA.offers.join()) WA.offers=n; }
const pname=o=>(EN?(o.en||o.ar):o.ar).replace(/ — .*$/,'');
function fixWA(){ const box=[...document.querySelectorAll('main .wa-cat')]; if(!box.length) return; const first=box[0], par=first.parentNode;
  if(par.querySelector('.kc-wa-focus')) return;
  const btn=id=>par.querySelector(`button[data-a="wao"][data-v="${id}"]`);
  // hide older offers
  par.querySelectorAll('button[data-a="wao"]').forEach(b=>{ if(isOld(b.dataset.v)) b.remove(); });
  // focus group on top
  const fids=OFFERS.filter(o=>o.focus&&!isOld(o.id)).map(o=>o.id);
  const g=document.createElement('div'); g.className='wa-cat kc-wa-focus'; g.innerHTML=`<span>⭐ ${L('العروض الحالية (ابدأ منها)','Current focus offers (start here)')}</span><div class="wa-chips"></div>`;
  fids.forEach(id=>{ const b=btn(id); if(b) g.querySelector('.wa-chips').appendChild(b); });
  par.insertBefore(g,first);
  // Big Gift Week offers with no newer replacement: folded away and marked
  const old=document.createElement('details'); old.className='wa-cat kc-wa-old'; old.innerHTML=`<summary>🗂 ${L('عروض قديمة (Big Gift Week): اتأكد من التيم ليدر قبل ما تبعتها','Older offers (Big Gift Week): check with your team leader before sending')}</summary><div class="wa-chips"></div>`;
  par.querySelectorAll('.wa-cat:not(.kc-wa-focus):not(.kc-wa-old) button[data-a="wao"]').forEach(b=>{ const o=OFFERS.find(x=>x.id===b.dataset.v); if(isBgw(o)){ b.classList.add('kc-old'); old.querySelector('.wa-chips').appendChild(b); } });
  if(old.querySelector('button.on')) old.open=true;
  // drop empty category rows
  par.querySelectorAll('.wa-cat:not(.kc-wa-focus):not(.kc-wa-old)').forEach(c=>{ if(!c.querySelector('button')) c.remove(); });
  if(old.querySelector('button')) { const last=[...par.querySelectorAll('.wa-cat')].pop(); last.after(old); }
  par.querySelectorAll('button[data-a="wao"]').forEach(b=>{ const o=OFFERS.find(x=>x.id===b.dataset.v); if(o&&o.st==='ok'&&/\d/.test(o.price||'')&&!b.querySelector('.kc-p')) b.insertAdjacentHTML('beforeend',` <em class="kc-p">${e_(o.price)}</em>`); }); }
// offer cards: mark older ones and send them to the end of the list
if(typeof offerHtml==='function'){ const _oh2=offerHtml; window.offerHtml=offerHtml=function(o){ let h=_oh2.apply(this,arguments); if(o&&isOld(o.id)){ const c=OFFERS.find(x=>x.id===curId(o.id)); if(c){ const note=`<div class="kc-oldnote">⚠️ ${L('ده مش العرض الحالي. العرض الحالي:','Not the current offer. Current offer:')} <button class="kc-link" data-a="go" data-v="o-${e_(c.id)}">${e_(pname(c))}: ${e_(c.price)} ${L('درهم','AED')}</button></div>`; h=h.replace(/(<article[^>]*>)/,'$1'+note).replace(/<article class="offer/,'<article class="offer kc-is-old'); } } else if(o&&isBgw(o)){ h=h.replace(/(<article[^>]*>)/,`$1<div class="kc-oldnote kc-soft">🗂 ${L('عرض قديم (Big Gift Week). اتأكد من التيم ليدر إنه لسه شغال قبل ما تعرضه.','Older offer (Big Gift Week). Check with your team leader that it still runs before offering it.')}</div>`); } return h; }; }
if(SEC.offers){ const _so=SEC.offers; SEC.offers=function(){ const keep=OFFERS.slice(); const rank=o=>o.focus?0:isOld(o.id)?3:isBgw(o)?2:1; const sorted=keep.map((o,i)=>[o,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]); OFFERS.length=0; OFFERS.push(...sorted); try{ return _so.apply(this,arguments); } finally{ OFFERS.length=0; OFFERS.push(...keep); } }; }
// WhatsApp line from Service 360 / compare (kb-plus waFor) also uses the current offer
window.kcCurrent=curId;

/* ---------------- styles ---------------- */
const css=`
.kf-notice{display:flex;gap:10px;align-items:flex-start;margin:0 0 14px;padding:12px 16px;border-radius:14px;background:var(--rose-soft);border:2px solid #d9534f;color:var(--ink);font-weight:600;line-height:1.7}.kf-notice span{font-size:20px}.kf-notice p{margin:0}
.kf-banner{display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:12px 16px;border-radius:14px;text-decoration:none;color:var(--ink);background:linear-gradient(90deg,var(--amber-soft),var(--rose-soft));border:1px solid var(--line);font-size:15px}
.kf-banner b{flex:1;min-width:0}.kf-banner em{font-style:normal;color:var(--rose);font-weight:700;white-space:nowrap}
.kf{display:grid;gap:16px}
.kf-hero{background:linear-gradient(135deg,var(--head),var(--head2));color:var(--head-ink);border-radius:16px;padding:20px 22px;display:grid;gap:10px}
.kf-hero h2{margin:0;font-family:var(--d);font-size:clamp(20px,2.4vw,26px);line-height:1.35;color:var(--head-ink)}
.kf-hero p{margin:0;opacity:.9;max-width:78ch}.kf-hero .eyebrow{color:#F3C969;font-weight:700}
.kf-hero .kf-mut{color:var(--head-ink);opacity:.7}
.kf-steps{display:flex;flex-wrap:wrap;gap:6px}.kf-steps span{background:rgba(255,255,255,.1);border-radius:999px;padding:5px 11px;font-size:13px}
.kf-jump{display:flex;flex-wrap:wrap;gap:6px}
.kf-jump .kp-chip,.kf-jump button{background:rgba(255,255,255,.14);color:var(--head-ink);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:6px 12px;font:inherit;font-size:13.5px;cursor:pointer;min-height:36px}
.kf-card{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:16px 18px;display:grid;gap:12px;border-inline-start:5px solid var(--kf-c,var(--rose));scroll-margin-top:calc(var(--hh) + 12px)}
.kf-card.t-laser{--kf-c:var(--blue);--kf-s:var(--blue-soft)}.kf-card.t-body{--kf-c:var(--rose);--kf-s:var(--rose-soft)}.kf-card.t-weight{--kf-c:var(--sage);--kf-s:var(--sage-soft)}
.kf-card header{display:flex;gap:12px;align-items:flex-start}
.kf-ic{font-size:24px;width:46px;height:46px;flex:none;border-radius:12px;display:grid;place-items:center;background:var(--kf-s,var(--soft))}
.kf-card h3{margin:0 0 2px;font-family:var(--d);font-size:18px;line-height:1.4}.kf-card header p{margin:0;color:var(--muted);font-size:14px}
.kf-body{display:grid;gap:14px;grid-template-columns:minmax(220px,300px) minmax(0,1fr)}
@media (max-width:760px){.kf-body{grid-template-columns:1fr}}
.kf-left{display:grid;gap:8px;align-content:start}
.kf-price{font-size:15px}.kf-price b{font-size:34px;font-family:var(--m);color:var(--kf-c);line-height:1}
.kf-inc{margin:0;padding-inline-start:18px;display:grid;gap:3px;font-size:14px}
.kf-tbl{width:100%;border-collapse:collapse;font-size:14px}.kf-tbl th,.kf-tbl td{border:1px solid var(--line);padding:7px 8px;text-align:center}.kf-tbl td:first-child{text-align:start}
.kf-tbl th{background:var(--kf-s,var(--soft))}.kf-tbl b{font-family:var(--m);font-size:17px;color:var(--kf-c)}
.kf-mut{color:var(--muted);font-size:12.5px}
.kf-right{display:grid;gap:8px}
.kf-line{background:var(--sage-soft);border-radius:12px;padding:8px 12px}.kf-line.is-hook{background:var(--kf-s,var(--sage-soft));outline:2px solid var(--kf-c)}
.kf-line p{margin:2px 0 0;font-size:15px;line-height:1.75}
.kf-ll{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--muted)}
.kf-dont{background:var(--red-soft);color:var(--ink);border-radius:10px;padding:8px 12px;font-size:13.5px}
.kf-acts{display:flex;flex-wrap:wrap;gap:6px}
.kf-qa{display:grid;gap:8px}.kf-q{border:1px solid var(--line);border-radius:12px;padding:8px 12px}.kf-q b{display:block;margin-bottom:2px}
.kf-a{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}.kf-a p{margin:0;font-size:14.5px}
.kf-other .kf-line{margin-top:6px}

.kf-head{background:linear-gradient(135deg,var(--head),var(--head2));color:var(--head-ink);border-radius:16px;padding:14px 18px;display:grid;gap:8px}
.kf-head h2{margin:0;font-family:var(--d);font-size:clamp(18px,2vw,22px);color:var(--head-ink)}.kf-head p{margin:0}.kf-head .kf-mut{color:var(--head-ink);opacity:.75}.kf-head .eyebrow{color:#F3C969;font-weight:700}
.kf-search{display:flex;align-items:center;gap:8px;background:var(--paper);color:var(--ink);border-radius:12px;padding:4px 12px;font-size:16px}
.kf-search input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font:inherit;font-size:16px;padding:9px 0;outline:none}
.kf-hints{display:flex;flex-wrap:wrap;gap:6px}.kf-hints .kp-chip{background:rgba(255,255,255,.14);color:var(--head-ink);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 11px;font:inherit;font-size:13px;cursor:pointer;min-height:32px}
.kf-svcs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
@media (max-width:1100px){.kf-svcs{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:760px){.kf-svcs{grid-template-columns:repeat(2,minmax(0,1fr))}}
.kf-svcs button{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:8px;align-items:center;text-align:start;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:10px 12px;font:inherit;color:var(--ink);cursor:pointer;min-height:56px;border-bottom:3px solid transparent}
.kf-svcs button span{grid-row:span 2;font-size:22px}.kf-svcs button b{font-size:14.5px;line-height:1.3}.kf-svcs button small{color:var(--muted);font-family:var(--m);font-size:12.5px}
.kf-svcs button.on{border-color:var(--kf-c,var(--ink));border-bottom-color:var(--kf-c,var(--ink));background:var(--kf-s,var(--soft));box-shadow:var(--kp-sh)}
.kf-svcs .t-laser{--kf-c:var(--blue);--kf-s:var(--blue-soft)}.kf-svcs .t-body{--kf-c:var(--rose);--kf-s:var(--rose-soft)}.kf-svcs .t-weight{--kf-c:var(--sage);--kf-s:var(--sage-soft)}.kf-svcs .t-gen{--kf-c:var(--amber);--kf-s:var(--amber-soft)}
#kf-main{display:grid;gap:12px}
.kf-top{display:grid;grid-template-columns:minmax(200px,280px) minmax(0,1fr);gap:14px;align-items:start}
@media (max-width:760px){.kf-top{grid-template-columns:1fr}}
.kf-sum p{margin:0 0 8px;color:var(--muted);font-size:14px}
.kf-incs{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.kf-incs span{background:var(--kf-s,var(--soft));border-radius:8px;padding:2px 8px;font-size:12.5px}
.kf-sub{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid var(--line);scrollbar-width:thin}
.kf-sub button{flex:none;background:none;border:0;border-bottom:3px solid transparent;padding:8px 12px;font:inherit;font-size:14.5px;color:var(--muted);cursor:pointer;white-space:nowrap}
.kf-sub button.on{color:var(--ink);font-weight:700;border-bottom-color:var(--kf-c)}.kf-sub em{font-style:normal;font-family:var(--m);font-size:11.5px;background:var(--soft);border-radius:999px;padding:0 6px}
.kf-acc details{border:1px solid var(--line);border-radius:12px;padding:0}.kf-acc summary{cursor:pointer;padding:10px 12px;font-weight:700;list-style-position:inside}.kf-acc .kf-a{padding:0 12px 10px}
.kf-res{display:grid;gap:8px}.kf-res-n{color:var(--muted);font-size:13px}
.kf-hit{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:8px 12px}.kf-hit p{margin:4px 0 0;font-size:14.5px;white-space:pre-wrap}.kf-hit mark{background:var(--amber-soft);color:inherit;border-radius:3px}
.kf-hacts{display:flex;gap:6px}.kf-tag{border-radius:999px;padding:1px 8px;background:var(--soft);color:var(--ink);font-weight:700;margin-inline-end:4px}
.kf-other{display:grid;gap:6px}.kf-ohit{display:grid;gap:2px;text-align:start;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:10px 12px;cursor:pointer;font:inherit;color:inherit}.kf-ohit:hover{border-color:var(--accent,#0a7)}.kf-ohit small{color:var(--muted)}.kf-ohit span{color:var(--muted);font-size:13px}.kf-other .kp-chip{justify-self:start}
.kf-none{background:var(--paper);border:1px dashed var(--line);border-radius:12px;padding:14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.kf-gen{display:grid;gap:12px}.kf-steps-l{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.kf-steps-l span{background:var(--soft);border-radius:999px;padding:4px 10px;font-size:13px}
.kf,.kf>*,#kf-main,#kf-main>*,.kf-res,.kf-head,.kf-head>*,.kf-card,.kf-pane{min-width:0;max-width:100%}
.kf-hit .kf-ll{flex-wrap:wrap}.kf-hit .kf-ll>span:first-child{min-width:0;overflow-wrap:anywhere}
.kf-svcs .t-gen small{font-family:inherit}

.kn-tabs{position:sticky;top:calc(var(--hh,0px) + 4px);z-index:5;display:flex;gap:6px;overflow-x:auto;padding:6px;margin:0 0 12px;background:var(--paper);border:1px solid var(--line);border-radius:14px;box-shadow:var(--kp-sh);scrollbar-width:thin}
.kn-tabs button{flex:none;border:0;background:none;border-radius:10px;padding:8px 14px;font:inherit;font-size:14.5px;color:var(--muted);cursor:pointer;white-space:nowrap;min-height:40px}
.kn-tabs button.on{background:var(--ink);color:var(--paper);font-weight:700}
.kn-off{display:none!important}
.chip.c-focus{background:var(--amber-soft);color:var(--amber);font-weight:700}
#products .filters button.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}

.kc-wa-focus{background:var(--amber-soft);border-radius:12px;padding:8px 10px}.kc-wa-focus>span{font-weight:700;color:var(--ink)}
.kc-wa-old{border:1px dashed var(--line);border-radius:12px;padding:6px 10px}.kc-wa-old summary{cursor:pointer;color:var(--muted);font-size:13.5px}
button.kc-old{opacity:.75}
.kc-p{font-style:normal;font-family:var(--m);font-size:12px;background:var(--soft);border-radius:999px;padding:0 6px;margin-inline-start:4px}
.kc-oldnote{background:var(--red-soft);border-radius:10px;padding:6px 10px;margin:0 0 8px;font-size:13.5px}.kc-oldnote.kc-soft{background:var(--soft);color:var(--muted)}
article.offer.kc-is-old{opacity:.8}
.kc-link{background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--blue);text-decoration:underline;cursor:pointer}
/* in-page filter for long sections */
.kf-filter{display:flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--paper);border-radius:12px;padding:2px 12px;margin:8px 0 0;max-width:520px}
.kf-filter input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font:inherit;padding:8px 0;outline:none}.kf-filter small{color:var(--muted);white-space:nowrap}
.kf-hide{display:none!important}
.kf-learn dl{display:grid;grid-template-columns:minmax(120px,190px) 1fr;gap:6px 12px;margin:0}.kf-learn dt{font-weight:700;color:var(--kf-c)}.kf-learn dd{margin:0;font-size:14.5px}
@media (max-width:640px){.kf-learn dl{grid-template-columns:1fr}.kf-learn dd{margin-bottom:6px}}
.kf-scroll{overflow-x:auto;margin-top:10px}.kf-cmp{min-width:520px}.kf-cmp td,.kf-cmp th{font-size:13.5px}
.kf-wa{display:grid;gap:8px}.kf-wa pre{white-space:pre-wrap;font:inherit;font-size:14px;margin:4px 0 0}
.kf-rules ol{margin:4px 0 0;padding-inline-start:20px;display:grid;gap:4px;font-size:14.5px}
`
;
const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();
