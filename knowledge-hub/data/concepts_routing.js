/**
 * Network Layer Concept Library — Chapter 4 (Data Plane + Control Plane: 15 Deep 10-Section Concepts)
 * Features the user's requested Gold-Standard Exemplar Chain:
 *   Routing → Intra-AS Routing → Link-State & Dijkstra → OSPF → Forwarding Table
 * plus EVERY core Data Plane & Control Plane concept across the 121 official slides!
 */

export const CONCEPTS_ROUTING = [
  // ==================== EXEMPLAR 1: ROUTING ====================
  {
    id: 'routing',
    title: 'Routing (Control Plane)',
    arTitle: 'التوجيه وتخطيط المسارات (مستوى التحكم)',
    chapter: 'Ch.4',
    slideRef: 'Ch.1 (1-27) & Ch.4 (4-3 → 4-10, 5-72 → 5-74)',
    scope: 'syllabus',
    diagramId: 'network-arch',
    shortSummary: 'تحديد أفضل وأرخص مسار كامل للحزم من المصدر إلى الوجهة عبر الشبكة كلها وبناء جداول التمرير.',
    definition: '<span class="en" dir="ltr">Routing</span> هي وظيفة شاملة على مستوى الشبكة كلها (<span class="en" dir="ltr">Network-wide / Control Plane</span>) تحدد المسار الكامل (<span class="en" dir="ltr">End-to-End Source-to-Destination Path</span>) الذي تسلكه الحزم، ونتيجتها المباشرة هي حساب وبناء **جداول التمرير (`Forwarding Tables`)** داخل الراوترات.',
    simpleExplanation: 'قبل ما الحزمة تتحرك أصلاً، الراوترات محتاجة «تخطط الخريطة» وتعرف إيه أرخص وأسرع طريق من أي مدينة لأي مدينة في الشبكة! التخطيط الشامل ده هو الـ **`Routing`**. والـ `Routing` مبيحركش الحزمة بنفسه جوه الراوتر — هو بس **بيحسب الطريق الصح ويكتبه في جدول** (`Forwarding Table`) عشان الراوتر يبص فيه بسرعة بعد كده!',
    whyNeeded: 'الشبكة فيها مئات الطرق البديلة ووصلات بتتعطل وتتغير تكلفتها باستمرار؛ بدون <span class="en" dir="ltr">Routing</span> هتلف الحزم في دوائر مغلقة أو تمشي في طرق طويلة وبطيئة.',
    analogy: '<strong>تشبيه Google Maps قبل السفر:</strong> إنك تفتح خريطة مصر كلها وتحسب أرخص وأقصر طريق من طنطا لأسوان — ده الـ **`Routing`**! أما لما توصل لصينية واحدة وتلف يمين حسب الخريطة، فده الـ **`Forwarding`**!',
    howItWorks: [
      'تُمثَّل الشبكة كرسم بياني (<span class="en" dir="ltr">Graph</span>) $G = (N, E)$ حيث $N$ هي الراوترات و $E$ هي الروابط بتكلفة $c(x, y)$.',
      'تُشغَّل خوارزمية توجيه لإيجاد أقل مسار تكلفة (<span class="en" dir="ltr">Least-cost path</span>): إما مركزية/شاملة بالخريطة الكاملة (**`Link-State / Dijkstra`**)، أو لا مركزية بسؤال الجيران (**`Distance-Vector / Bellman-Ford`**).',
      'تُطبَّق الـ Control Plane بطريقتين (سلايد `4-8` إلى `4-10`): إما تقليدياً داخل كل راوتر (**`Per-Router Control Plane`**)، أو عبر عقل مركزي برمجي (**`SDN Remote Controller`**).',
      'المخرَج النهائي للـ <span class="en" dir="ltr">Routing</span> هو تثبيت **<span class="en" dir="ltr">Forwarding Table</span>** في كل راوتر ليستخدمه الـ <span class="en" dir="ltr">Data Plane</span>.'
    ],
    technicalExample: 'داخل نظام مستقل (<span class="en" dir="ltr">AS</span>)، تشغّل الراوترات بروتوكول **`OSPF`** (الذي يعتمد على خوارزمية **`Dijkstra`**) لتحديد أقصر طريق لكل شبكة فرعية، ثم تحوّل شجرة أقصر مسار إلى جدول تمرير محلي (`Forwarding Table`).',
    relatedConcepts: ['forwarding', 'forwarding-table', 'link-state-dijkstra', 'distance-vector-bellman-ford', 'intra-as-routing', 'inter-as-routing'],
    commonConfusions: [
      '<strong>أشهر فخ في الميدتيرم والفاينل:</strong> جملة `Determining source-destination paths` هي تعريف **`Routing`** وليس `Forwarding`!',
      '<strong>الزمن ومكان التنفيذ:</strong> الـ `Routing` يعمل بالـ **مللي ثانية (`milliseconds`)** في السوفتوير (`Control Plane`)، بينما `Forwarding` يعمل بالـ **نانوثانية (`nanoseconds`)** في الهاردوير (`Data Plane`).'
    ],
    whatToRemember: [
      '<span class="en" dir="ltr">Routing</span> = شامل (`Global / Network-wide`) = يحدد المسارات = يبني <span class="en" dir="ltr">Forwarding Table</span>.',
      'يمثل الشبكة كـ Graph $G=(N,E)$ ويهدف لإيجاد «أفضل/أرخص مسار» (`Good / Least-cost path`).',
      'طريقتا تنفيذ Control Plane: <span class="en" dir="ltr">Per-Router</span> مقابل <span class="en" dir="ltr">SDN Remote Controller</span>.'
    ]
  },

  // ==================== EXEMPLAR 2: FORWARDING ====================
  {
    id: 'forwarding',
    title: 'Forwarding (Data Plane)',
    arTitle: 'التمرير المحلي داخل الراوتر (مستوى البيانات)',
    chapter: 'Ch.4',
    slideRef: 'Ch.1 (1-27) & Ch.4 (4-3 → 4-6)',
    scope: 'syllabus',
    diagramId: 'forwarding-table',
    shortSummary: 'القرار اللحظي داخل راوتر واحد لنقل الحزمة من بوابة الدخول إلى بوابة الخروج المناسبة في النانوثانية.',
    definition: '<span class="en" dir="ltr">Forwarding</span> هي وظيفة محلية داخل الراوتر الواحد (<span class="en" dir="ltr">Local, Per-Router / Data Plane</span>) تقوم بنقل الحزمة القادمة من رابط دخول محدد إلى رابط الخروج المناسب بناءً على قراءة عنوان الوجهة في الـ <span class="en" dir="ltr">Forwarding Table</span>.',
    simpleExplanation: 'لما حزمة توصل لباب الراوتر، الراوتر معندوش وقت يخطط خريطة الإنترنت كلها — ده بيجيله ملايين الحزم في الثانية! فبيبص بسرعة البرق (في النانوثانية!) على عنوان الوجهة (`Destination IP`) ويقارنه بالجدول الجاهز عنده (`Forwarding Table`)، ويزُق الحزمة فوراً على بوابة الخروج الصح! العملية السريعة دي اسمها **`Forwarding`**.',
    whyNeeded: 'الراوتر يحتاج تمرير ملايين الحزم كل ثانية بدون تأخير — فصل القرار السريع المحلي (`Forwarding`) عن التخطيط البطيء الشامل (`Routing`) هو اللي بيخلي الإنترنت سريع جداً!',
    analogy: '<strong>تشبيه عسكري المرور في صينية واحدة:</strong> العسكري مش بيخططلك رحلتك كلها؛ هو بيبص على لوحة عربيتك ويشاورلك فوراً: «إسكندرية؟ اطلع من المخرج رقم 2!» — ده بالظبط الـ **`Forwarding`**!',
    howItWorks: [
      'تصل حزمة <span class="en" dir="ltr">IP</span> إلى بوابة الدخول (<span class="en" dir="ltr">Input Port</span>) في الراوتر.',
      'يقرأ الراوتر عنوان الوجهة (<span class="en" dir="ltr">Destination IP</span>) — أو حقول أخرى في <span class="en" dir="ltr">Generalized Forwarding / SDN</span>.',
      'يبحث عن العنوان داخل نسخة <span class="en" dir="ltr">Forwarding Table</span> باستخدام قاعدة **`Longest Prefix Matching`** (في ذاكرة `TCAM`).',
      'ينقل الحزمة عبر <span class="en" dir="ltr">Switch Fabric</span> إلى بوابة الخروج (<span class="en" dir="ltr">Output Port</span>) المحددة.'
    ],
    technicalExample: 'حزمة قادمة للراوتر بعنوان وجهة `11001000 00010111 00011000 10101010` يطابقها الراوتر في جدوله بقاعدة أطول بادئة، فيجد أنها تتبع `Link Interface 1`، فينقلها فوراً للمخرج `1` خلال نانوثوانٍ!',
    relatedConcepts: ['routing', 'forwarding-table', 'longest-prefix-matching', 'router-architecture-hol'],
    commonConfusions: [
      '<strong>تبديل التعريفين:</strong> `Forwarding` = محلي (`Input → Output`) بالنانوثانية؛ `Routing` = شامل (`Source → Destination`) بالمللي ثانية.',
      '<strong>على أي عنوان يعتمد تمرير IP؟</strong> يعتمد في التمرير التقليدي على **عنوان الوجهة (`Destination IP`)** فقط!'
    ],
    whatToRemember: [
      '<span class="en" dir="ltr">Forwarding</span> = <span class="en" dir="ltr">Data Plane</span> = محلي داخل الراوتر = يُنفّذ في الهاردوير بالنانوثانية.',
      'يعتمد على <span class="en" dir="ltr">Forwarding Table</span> الذي بناه الـ <span class="en" dir="ltr">Control Plane (Routing)</span>.'
    ]
  },

  // ==================== EXEMPLAR 3: FORWARDING TABLE ====================
  {
    id: 'forwarding-table',
    title: 'Forwarding Table',
    arTitle: 'جدول التمرير (حلقة الوصل بين Routing و Forwarding)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-4, 4-19 → 4-24, 5-79',
    scope: 'syllabus',
    diagramId: 'forwarding-table',
    shortSummary: 'الجدول المخزّن في كل راوتر والذي يربط بين بادئة عنوان الوجهة (Prefix) ورقم بوابة الخروج (Outgoing Interface).',
    definition: '<span class="en" dir="ltr">Forwarding Table</span> هو جدول بحث محلي داخل كل راوتر يربط بين نطاقات عناوين الوجهات (<span class="en" dir="ltr">Destination Address Prefixes</span>) وبين بوابة الخروج المناسبة (<span class="en" dir="ltr">Outgoing Link Interface</span>) — وهو الجسر المباشر الذي يحوّل ناتج خوارزميات التوجيه إلى قرار تمرير لحظي.',
    simpleExplanation: 'تخيّل بعد ما <span class="en" dir="ltr">Dijkstra</span> و <span class="en" dir="ltr">OSPF</span> خلصوا حساباتهم ولقوا أقصر طريق لكل المدن، بيطبعوا للراوتر **«ورقة ملخصة من عمودين بس»**: العمود الأول «رايح فين؟ (`Destination`)» والعمود التاني «اطلع من أنهي باب؟ (`Outgoing Link`)»! الورقة دي هي الـ **`Forwarding Table`**. ومبنكتبش فيها المسار كله — بنكتب **أول قفزة (`Next Hop`)** بس!',
    whyNeeded: 'لو الراوتر خزّن كل عنوان IP في العالم لوحده (4 مليار صف!) هتنفجر ذاكرته؛ ولو شغّل Dijkstra عند كل حزمة هيتجمد الإنترنت! فـ <span class="en" dir="ltr">Forwarding Table</span> يجمّع العناوين في بادئات (<span class="en" dir="ltr">Prefixes</span>) ويدي القرار في نبضة ساعة واحدة.',
    analogy: 'زي **لوحة الإرشادات في المطار**: مش مكتوب عليها خط سير الطيارة بالكامل — مكتوب بس «رحلة لندن ← بوابة 4»، «رحلة دبي ← بوابة 7»!',
    howItWorks: [
      'يُبنى الجدول من ناتج الـ <span class="en" dir="ltr">Control Plane</span> (مثلاً من شجرة أقصر مسار التي حسبتها خوارزمية **`Dijkstra`** في سلايد `5-79`!).',
      'لكل وجهة $v$، ننظر لأول رابط يخرج من الراوتر الحالي $u$ على أقصر مسار نحو $v$ (مثل `(u, x)` لو المسار `u → x → y → z`).',
      'تُنسخ نسخة من الجدول إلى كل بوابة دخول (<span class="en" dir="ltr">Input Port</span>) ليتم البحث محلياً بدون انتظار المعالج الرئيسي.',
      'عند وصول حزمة، يطابق الراوتر عنوان الوجهة باستخدام قاعدة **`Longest Prefix Matching`** داخل ذاكرة **`TCAM`**.'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">5-79</span> بعد تشغيل <span class="en" dir="ltr">Dijkstra</span> عند العقدة `u`: الوجهة `v` ← رابط `(u, v)`؛ بينما الوجهات `x, y, w, z` كلها تمر أولاً عبر `x` ← فتكون بوابتها في جدول `u` هي الرابط `(u, x)`!',
    relatedConcepts: ['routing', 'forwarding', 'link-state-dijkstra', 'longest-prefix-matching', 'router-architecture-hol'],
    commonConfusions: [
      '<strong>هل جدول التمرير يخزن المسار الكامل (u→x→y→z)؟</strong> لا! يخزن فقط **أول خطوة/بوابة خروج (`Link / Next Hop`)**، والراوتر التالي عنده جدوله الخاص ليكمل الرحلة!',
      '<strong>الفرق بين Routing Table و Forwarding Table:</strong> الـ Control Plane يحسب المسارات والتكاليف ثم يُنتج منها الـ <span class="en" dir="ltr">Forwarding Table</span> السريع المستخدم في الـ Data Plane.'
    ],
    whatToRemember: [
      'هو ناتج خوارزمية التوجيه (<span class="en" dir="ltr">Dijkstra / Bellman-Ford / BGP</span>) ومدخل عملية التمرير (<span class="en" dir="ltr">Forwarding</span>).',
      'يخزن **البوابة التالية فقط (`Outgoing Link / Next Hop`)** لكل وجهة أو بادئة.',
      'تُخزَّن نسخة منه في كل <span class="en" dir="ltr">Input Port</span> وتُبحث عبر `TCAM` بقاعدة `Longest Prefix Matching`.'
    ]
  },

  // ==================== EXEMPLAR 4: LINK-STATE & DIJKSTRA ====================
  {
    id: 'link-state-dijkstra',
    title: 'Link-State Routing & Dijkstra\'s Algorithm',
    arTitle: 'توجيه حالة الروابط وخوارزمية ديكسترا (Dijkstra)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-76 → 5-81, 5-103',
    scope: 'syllabus',
    diagramId: 'dijkstra-sim',
    shortSummary: 'خوارزمية شاملة يمتلك فيها كل راوتر خريطة الشبكة كاملة ويحسب أقصر مسار لكل عقدة بتكرار اختيار الأصغر وتحديث الجيران.',
    definition: '<span class="en" dir="ltr">Link-State (LS)</span> هي خوارزمية توجيه شاملة (<span class="en" dir="ltr">Global</span>) يبث فيها كل راوتر تكاليف وصلاته لجميع الراوترات (<span class="en" dir="ltr">Link-State Broadcast</span>)، فيصبح لدى كل راوتر خريطة كاملة للشبكة ثم يشغّل **خوارزمية <span class="en" dir="ltr">Dijkstra</span>** لحساب أقصر مسار من نفسه إلى كل العقد الأخرى.',
    simpleExplanation: 'تخيّل معاك **خريطة مصر كلها** وعارف تكلفة كل شارع! عايز تحسب أرخص طريق من بيتك (`Source`) لكل مدينة تانية. خوارزمية **`Dijkstra`** بتعمل لعبة سهلة جداً بتتكرر لحد ما تخلص كل المدن: (1) ابدأ من بيتك واكتب مسافة جيرانك المباشرين والباقي `∞`، (2) **اختار أصغر رقم في الصف وثبّته** في مجموعة `N\'`، (3) بص على جيران المدينة اللي ثبتّها واسأل: **«لو روحتلهم من خلالها، هيبقى أرخص من اللي كان مكتوب؟»** لو أرخص حدّثه! وكرر!',
    whyNeeded: 'تضمن إيجاد **أقصر/أرخص مسار بدقة 100%** وبسرعة تقارب عالية بدون الوقوع في مشكلة الـ `Count-to-Infinity` التي يعاني منها Distance Vector — وهي الأساس الرياضي لبروتوكول **`OSPF`** والمسألة المضمونة رقم 4 في المقالي!',
    analogy: 'زي **دائرة مية بتتوسع من نقطة البداية**: كل مرة بتضم أقرب مدينة لسه موصلتلهاش وتثبتها للأبد، ومنها تكتشف طرق مختصرة لمدن أبعد!',
    howItWorks: [
      '<strong>Step 0 (التهيئة):</strong> ضع عقدة البداية في $N\' = \\{u\\}$. لكل جار مباشر $v$ اكتب $D(v) = c(u,v)$ و $p(v) = u$، ولغير الجيران اكتب $\\infty$.',
      '<strong>الاختيار:</strong> اختر العقدة $w \\notin N\'$ صاحبة **أصغر قيمة $D(w)$** وأضفها إلى $N\'$ (عند التعادل نختار أيهما عشوائياً — <span class="en" dir="ltr">Arbitrary tie-breaking</span>).',
      '<strong>التحديث (Relaxation):</strong> لكل جار $v$ للعقدة $w$ ليس في $N\'$ بعد، طبّق المعادلة: $$D(v) = \\min\\bigl(D(v),\\; D(w) + c(w, v)\\bigr)$$ وإذا قلّت القيمة غيّر السابق إلى $p(v) = w$.',
      '<strong>الاستخراج:</strong> كرر حتى تضم $N\'$ كل العقد، ثم ارجع بالعكس عبر $p(v)$ لاستخراج أقصر مسار وبناء **`Forwarding Table`**!'
    ],
    technicalExample: 'في مسألة الفاينل (`A, B, C, D` بأوزان `A-B=1, A-C=4, B-C=2, B-D=5, C-D=1`): في Step 0 نثبّت `B(1,A)` ← نحدّث `C` إلى `1+2=3(B)` و `D` إلى `1+5=6(B)` ← نثبّت `C(3,B)` ← نحدّث `D` إلى `3+1=4(C)`! فيكون أقصر مسار `A → B → C → D` بتكلفة **4**! (جرّبها خطوة بخطوة في المحاكي التفاعلي أدناه!).',
    relatedConcepts: ['routing', 'forwarding-table', 'intra-as-routing', 'distance-vector-bellman-ford'],
    commonConfusions: [
      '<strong>نسيان جمع $D(w)$ عند التحديث:</strong> التكلفة الجديدة هي $D(w) + c(w,v)$ (المسافة التراكمية من البداية حتى $w$ + الوصلة الجديدة)، وليست $c(w,v)$ وحدها!',
      '<strong>متى تحدث تذبذبات (`Oscillations`) في Link-State؟</strong> فقط إذا اعتمدت تكلفة اللينك على حجم الترافيك اللحظي (الزحمة المتغيرة).'
    ],
    whatToRemember: [
      'التعقيد الزمني: $O(n^2)$ بالتنفيذ العادي، أو $O(n \\log n)$ باستخدام <span class="en" dir="ltr">Heap</span>.',
      'تعقيد الرسائل (`Message Complexity`): $O(n^2)$ (أو $O(nE)$) لأن كل راوتر يبث حالة وصلاته للجميع.',
      'يستخدمها بروتوكول **`OSPF`** (و **`IS-IS`**) داخل نفس الـ `AS`.'
    ]
  },

  // ==================== EXEMPLAR 5: INTRA-AS ROUTING ====================
  {
    id: 'intra-as-routing',
    title: 'Intra-AS Routing (IGP)',
    arTitle: 'التوجيه داخل النظام المستقل الواحد',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-105 → 5-111',
    scope: 'syllabus',
    diagramId: 'ospf-areas',
    shortSummary: 'توجيه الحزم بين الراوترات التي تنتمي لنفس الشركة أو الجامعة (نفس الـ AS) بالتركيز على الأداء والسرعة.',
    definition: '<span class="en" dir="ltr">Intra-AS Routing</span> (ويُعرف أيضاً بـ <span class="en" dir="ltr">IGP — Interior Gateway Protocol</span>) هو التوجيه بين الراوترات داخل **نفس النظام المستقل (`Autonomous System`)**، حيث تُشغِّل جميع راوترات الـ AS نفس بروتوكول التوجيه ويكون الهدف الأساسي هو **الأداء (`Performance`)** وإيجاد أرخص/أسرع مسار.',
    simpleExplanation: 'تخيّل شبكة **شركة WE** كلها أو **جامعة طنطا** كلها — كل الراوترات اللي جواها تبع إدارة واحدة، فمفيش بينهم خلافات ولا سياسات مالية؛ كل اللي يهمهم إن البيانات تمشي **في أسرع وأقصر طريق** جوه الشبكة! التوجيه «الداخلي» ده اسمه **`Intra-AS Routing`**، وأشهر بروتوكولاته الأربعة في المنهج هما: **`OSPF`، `RIP`، `EIGRP`، `IS-IS`**.',
    whyNeeded: 'كل مؤسسة تحتاج حرية اختيار خوارزمية التوجيه الأنسب لحجمها وسرعتها الداخلية بدون ما تتدخل الشركات التانية، مع التركيز على أقل تأخير وأعلى أداء.',
    analogy: 'زي **الطرق الداخلية جوه مطار أو مدينة جامعية واحدة**: إدارة واحدة بتصمم الشوارع عشان الناس توصل بين المباني في أسرع وقت ممكن (التركيز على **الأداء**).',
    howItWorks: [
      'تتفق جميع الراوترات داخل نفس الـ `AS` على تشغيل **نفس** بروتوكول الـ Intra-AS (بينما يمكن لـ AS آخر اختيار بروتوكول مختلف تماماً!).',
      'تتبادل الراوترات معلومات المسارات (إما عبر `Link-State` مثل **`OSPF`** و **`IS-IS`**، أو عبر `Distance-Vector` مثل **`RIP`** و **`EIGRP`**).',
      'في الشبكات الداخلية الضخمة، يدعم **`Hierarchical OSPF`** تقسيم الـ AS لمستويين: مناطق محلية (`Local Areas`) وعمود فقري (`Backbone Area`) تربط بينها راوترات **`Area Border Routers (ABRs)`** لتخفيف الزحمة!'
    ],
    technicalExample: 'من سؤال الفاينل (Q2.VI): أشهر بروتوكولات الـ Intra-AS هي: (1) **`RIP`** (Distance-Vector كل 30 ثانية)، (2) **`OSPF`** (Link-State / Dijkstra مباشرة فوق IP)، (3) **`EIGRP`** (من Cisco)، و(4) **`IS-IS`**.',
    relatedConcepts: ['routing', 'autonomous-system', 'link-state-dijkstra', 'distance-vector-bellman-ford', 'inter-as-routing'],
    commonConfusions: [
      '<strong>الخلط بين Intra-AS و Inter-AS:</strong> **`Intra`** = **داخل** نفس الـ AS (التركيز على **الأداء** — OSPF/RIP)؛ أما **`Inter`** = **بين** AS مختلفة (التركيز على **السياسة** — BGP)!',
      '<strong>هل يجب على كل الـ ASes في العالم استخدام نفس بروتوكول Intra-AS؟</strong> لا! كل AS حر في اختيار بروتوكوله الداخلي، لكن **بينهم** لازم كلهم يتكلموا **`BGP`**.'
    ],
    whatToRemember: [
      'البروتوكولات الأربعة في السلايد (`5-109`): <span class="en" dir="ltr">RIP, EIGRP, OSPF, IS-IS</span>.',
      'المعيار الأساسي في Intra-AS هو **الأداء (`Performance`)** وليس السياسة.',
      'راجع صفحة بروتوكول <span class="en" dir="ltr">OSPF</span> في الموسوعة لتفاصيل الـ Hierarchical Areas والمصادقة الأمنية.'
    ]
  },

  // ==================== LONGEST PREFIX MATCHING ====================
  {
    id: 'longest-prefix-matching',
    title: 'Longest Prefix Matching & TCAM',
    arTitle: 'مطابقة أطول بادئة وذاكرة TCAM',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-20 → 4-24',
    scope: 'syllabus',
    diagramId: 'forwarding-table',
    shortSummary: 'القاعدة التي يختار بها الراوتر الصف الأدق في جدول التمرير عند تطابق العنوان مع أكثر من صف.',
    definition: '<span class="en" dir="ltr">Longest Prefix Matching (LPM)</span> هي قاعدة بحث في جدول التمرير تنص على أنه عند تطابق عنوان وجهة الحزمة (<span class="en" dir="ltr">Destination IP</span>) مع أكثر من مدخل في الجدول، يختار الراوتر المدخل الذي يطابق **أكبر عدد من البتات المتتالية من أقصى اليسار**.',
    simpleExplanation: 'تخيّل قدامك عنوان: «مصر — القاهرة — مدينة نصر». وعندك في الجدول 3 صفوف: صف بيقول «أي حد رايح مصر ← باب 3»، وصف بيقول «أي حد رايح مصر/القاهرة ← باب 2»، وصف بيقول «أي حد رايح مصر/القاهرة/مدينة نصر ← باب 1». العنوان بيطابق التلاتة! بس بالمنطق هتختار أنهي واحد؟ **الأدق والأطول تطابقاً** (باب 1)! دي بالظبط قاعدة **`Longest Prefix Matching`**!',
    whyNeeded: 'مع عنونة **`CIDR`** والتجميع الهرمي للعناوين، غالباً ما توجد قاعدة عامة لشركة كبيرة (مثل `/20`) وداخلها قاعدة خاصة لفرع محدد (مثل `/24`) — وبدون LPM ستذهب حزم الفرع للرابط الخطأ!',
    analogy: 'زي **كود التليفون**: `0020` (مصر كلها) vs `002040` (طنطا تحديداً) — الرقم اللي بيبدأ بـ `002040` بيطابق الاتنين بس بيتوجّه لطنطا لأنها **أطول بادئة مطابقة**!',
    howItWorks: [
      'اقرأ عنوان <span class="en" dir="ltr">Destination IP</span> بالثنائي (32 بت) من اليسار إلى اليمين.',
      'قارنه بكل صفوف جدول التمرير، وتجاهل البتات التي بعد النجمة `*` (لأنها تعني `Don\'t Care`).',
      'استبعد أي صف يختلف في بت واحد قبل النجمة `*`.',
      'من بين الصفوف المطابقة، اختر الصف صاحب **أكبر عدد من البتات المطابقة** (وإذا لم يطابق أي صف، يذهب لصف `Otherwise / Default`).',
      'في الهاردوير، تُنفّذ هذه العملية في **نبضة ساعة واحدة (`One clock cycle`)** باستخدام ذاكرة متخصصة اسمها **`TCAM (Ternary Content Addressable Memory)`**!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">4-21</span>: العنوان `11001000 00010111 00011000 10101010` يطابق الصف الأول (21 بت) والصف الثاني (24 بت `11001000 00010111 00011000*`) ← نختار الصف الثاني لأن 24 > 21!',
    relatedConcepts: ['forwarding', 'forwarding-table', 'ipv4-subnetting-cidr', 'router-architecture-hol'],
    commonConfusions: [
      '<strong>الاختيار حسب أول صف يطابق من الأعلى:</strong> خطأ! يجب فحص كل الصفوف واختيار **الأطول** تطابقاً وليس الأول في الترتيب.',
      '<strong>التوقف عند النجمة `*`:</strong> النجمة لا تُحسب ضمن عدد البتات المطابقة — نعد فقط البتات الصريحة قبلها!'
    ],
    whatToRemember: [
      'دائماً نختار الصف صاحب **أكبر عدد بتات مطابقة من اليسار**.',
      'الذاكرة التي تنفذ LPM في نبضة ساعة واحدة بغض النظر عن حجم الجدول هي **`TCAM`**.'
    ]
  },

  // ==================== ROUTER ARCHITECTURE & HOL BLOCKING ====================
  {
    id: 'router-architecture-hol',
    title: 'Router Architecture, Switch Fabrics, HOL Blocking & Scheduling',
    arTitle: 'معمارية الراوتر و HOL Blocking وسياسات الجدولة',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-14 → 4-40',
    scope: 'syllabus',
    diagramId: 'network-arch',
    shortSummary: 'رحلة الحزمة داخل الراوتر (Input Port → Switch Fabric → Output Port)، سبب HOL Blocking، وسياسات الجدولة الأربع.',
    definition: 'يتكون الراوتر داخلياً من 3 أجزاء في الـ Data Plane: **بوابات الدخول (`Input Ports`)**، **نسيج التبديل (`Switch Fabric`)**، و**بوابات الخروج (`Output Ports`)**، بالإضافة إلى معالج التوجيه (`Routing Processor`) في الـ Control Plane.',
    simpleExplanation: 'الراوتر عامل زي **محطة قطار ضخمة**: فيه بوابات دخول (`Input Ports`) تفحص التذاكر، وقضبان داخلية (`Switch Fabric`) تنقل القطارات بين الأرصفة، وبوابات خروج (`Output Ports`) تنظم خروج القطارات! لو القطارات جاية أسرع من القضبان بيحصل طابور عند الدخول (`Input Port Queueing`)، وساعتها أول قطار في الطابور لو مخرجه زحمة **بيحبس القطار اللي وراه حتى لو مخرجه فاضي** — الكارثة دي اسمها **`HOL Blocking`**!',
    whyNeeded: 'فهم داخل الراوتر يشرح لك **أين يحدث الطابور والفقد بالضبط** ولماذا تختلف سرعة الراوترات، وكيف تعطي الشبكة أولوية لمكالمات الفيديو أو تضمن العدالة بين المستخدمين.',
    analogy: '<strong>تشبيه HOL Blocking:</strong> واقف بعربيتك في حارة واحدة؛ العربية اللي قدامك عايزة تلف شمال والشمال واقف زحمة ← إنت عايز تمشي طوالي والطريق قدامك فاضي تماماً، بس محبوس وراها!',
    howItWorks: [
      '<strong>1. Input Ports:</strong> استقبال فيزيائي ← فك إطار Link ← البحث بـ `Longest Prefix Matching` ← وإذا كانت الحزم أسرع من الـ Fabric يحدث **`Input Port Queueing`** و **`HOL Blocking`**.',
      '<strong>2. Switch Fabric (3 أنواع كلاسيكية):</strong> (1) عبر الذاكرة **`Memory`** (الأبطأ، يمر بالـ CPU)، (2) عبر ناقل مشترك **`Bus`** (حزمة واحدة في المرة)، (3) شبكة متقاطعة **`Crossbar / Interconnection`** (الأسرع، نقل متوازٍ لعدة حزم!).',
      '<strong>3. Output Ports:</strong> عند الزحمة تدير البافر بـ **`Tail drop`** أو **`Priority drop`** أو إشعار **`ECN / RED`**. وتختار الحزمة التالية بـ 4 سياسات جدولة: **`FIFO/FCFS`**، **`Priority`**، **`Round Robin`**، و **`Weighted Fair Queuing (WFQ)`** (حصة موزونة مضمونة لكل فئة!).',
      '<strong>4. حيادية الإنترنت (`Network Neutrality` — سلايد `4-40`):</strong> قواعد FCC الثلاثة: `No blocking`، `No throttling`، `No paid prioritization`.'
    ],
    technicalExample: 'جاءت 3 أسئلة متتالية في الفاينل على هذا الجزء: (1) الحزم أسرع من الـ Fabric ← `Input port queuing`، (2) أول حزمة تحبس من خلفها ← `HOL blocking`، (3) أي مما يلي **ليس** سياسة جدولة؟ ← `ECN scheduling` (لأن `ECN` مجرد إشعار ازدحام وليس جدولة!).',
    relatedConcepts: ['forwarding', 'forwarding-table', 'longest-prefix-matching', 'delay-throughput'],
    commonConfusions: [
      '<strong>الخلط بين ECN وسياسات الجدولة:</strong> سياسات الجدولة 4 فقط (`FIFO, Priority, Round Robin, WFQ`)؛ أما `ECN` و `RED` فهما لـ **إدارة البافر / الإشعار بالازدحام**!',
      '<strong>أين يحدث HOL Blocking في الراوتر؟</strong> في طابور **بوابة الدخول (`Input Port Queueing`)**!'
    ],
    whatToRemember: [
      'أنواع الـ Switch Fabric الثلاثة: <span class="en" dir="ltr">Memory, Bus, Crossbar (Interconnection)</span>.',
      'سياسات الجدولة الأربعة: <span class="en" dir="ltr">FIFO, Priority, Round Robin, WFQ</span>.',
      'قواعد <span class="en" dir="ltr">FCC Network Neutrality</span> الثلاثة: <span class="en" dir="ltr">No blocking, No throttling, No paid prioritization</span>.'
    ]
  },

  // ==================== IPv4, SUBNETTING & CIDR ====================
  {
    id: 'ipv4-subnetting-cidr',
    title: 'IPv4, Subnets & CIDR Addressing',
    arTitle: 'عنونة IPv4 وتقسيم الشبكات (Subnets & CIDR)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-42 → 4-50, 4-57',
    scope: 'syllabus',
    diagramId: 'forwarding-table',
    shortSummary: 'هيكل هيدر IPv4 (20 بايت)، ولماذا نقسم الشبكة لـ Subnets، وكيف نقرأ صيغة CIDR (/x) ونحسب عدد الأجهزة.',
    definition: 'عنوان <span class="en" dir="ltr">IPv4</span> هو معرّف طوله **32 بت** يرتبط بكل واجهة (<span class="en" dir="ltr">Interface</span>) لجهاز أو راوتر، ويُقسّم وفق صيغة **<span class="en" dir="ltr">CIDR (a.b.c.d/x)</span>** إلى جزء شبكة (`x` بت من اليسار) وجزء جهاز (`32 - x` بت من اليمين). أما الـ <span class="en" dir="ltr">Subnet</span> فهو مجموعة واجهات تتواصل مباشرة بدون راوتر بينها.',
    simpleExplanation: 'عنوان الـ `IPv4` عامل زي رقم التليفون الأرضي (`040-3331234`): أول حتة هي «كود المحافظة» (`Subnet`) وباقي الرقم هو «بيتك لوحدك» (`Host`). في الكمبيوتر العنوان 4 أرقام × 8 بت = 32 بت. ولما نكتب `/24` معناها أول 24 بت (أول 3 أرقام) هما اسم الشبكة، والـ 8 بت الباقيين للأجهزة — فتشيل $2^8 - 2 = 254$ جهاز!',
    whyNeeded: 'بدلاً من رمي ملايين الأجهزة في شبكة واحدة فوضوية، يتيح الـ `Subnetting` تقسيم الشبكة الكبيرة إلى شبكات فرعية منظمة يسهل إدارتها، بينما تمنع `CIDR` هدر العناوين وتتيح تجميع المسارات (<span class="en" dir="ltr">Route Aggregation</span>).',
    analogy: '<strong>تشبيه الجامعة والكليات:</strong> بدل ما نجمع 10,000 طالب في مدرج واحد، بنقسمهم لكليات وأقسام (`Subnets`)، وكل كلية ليها كود مشترك (`Prefix /x`)!',
    howItWorks: [
      '<strong>هيدر IPv4 (20 بايت أساسي):</strong> يحتوي على `TTL` (ينقص 1 عند كل راوتر)، `Upper-layer Protocol` (`TCP=6, UDP=17`)، `Header Checksum`، حقول `Fragmentation` (التجميع عند المستقبل النهائي فقط!)، و `Source/Dest IP` — **ولا يحتوي أبداً على `Port Number`!**',
      '<strong>قاعدة عزل الجُزُر لاكتشاف الـ Subnets (سلايد 4-48):</strong> افصل كل واجهات الراوترات ذهنياً ← كل «جزيرة» متصلة ببعضها بدون راوتر في النص هي **`Subnet`** مستقلة!',
      '<strong>حساب الـ Subnet Mask وعدد الأجهزة لـ `/x`:</strong> ضع `x` وحايد من اليسار والباقي أصفار (مثلاً `/24` ← `255.255.255.0`)؛ وعدد الأجهزة المتاحة $= 2^{(32 - x)} - 2$.',
      '<strong>توزيع الـ ISP (سلايد 4-57):</strong> شركة لديها `/20` ($2^{12} = 4096$ عنواناً) تقسمها إلى 8 كتل `/23` ($2^9 = 512$ عنواناً لكل مؤسسة) وتعلن للإنترنت كله سطراً واحداً فقط (`/20`)!'
    ],
    technicalExample: 'الشبكة `223.1.1.0/24` (`Class C`): الـ Mask هو `255.255.255.0`، أول 24 بت (`223.1.1`) ثابتة لكل أجهزتها (`223.1.1.1`, `.2`, `.3`, `.4`)، وتتسع لـ $2^8 - 2 = 254$ جهازاً.',
    relatedConcepts: ['longest-prefix-matching', 'dhcp-dora', 'nat-translation', 'ipv6-tunneling'],
    commonConfusions: [
      '<strong>هل عنوان IP يُعطى للجهاز أم للواجهة (`Interface`)؟</strong> للواجهة! لذلك الراوتر الذي له 3 فتحات يملك **3 عناوين IP مختلفة** (واحد لكل Subnet)!',
      '<strong>أين يتم تجميع أجزاء IPv4 (`Reassembly`)؟</strong> عند **المستقبل النهائي فقط (`Final destination host`)** وليس عند الراوترات!'
    ],
    whatToRemember: [
      'هيدر `IPv4` الأساسي = **20 بايت** (+ 20 بايت TCP = 40B Overhead)، **ولا يحتوي على `Port Number`**.',
      'في `/x`: عدد بتات الشبكة = $x$ · عدد الأجهزة = $2^{32-x} - 2$ (`/24` ← `255.255.255.0` ← 254 جهازاً).',
      'توجيه IP يعتمد دائماً على **عنوان الوجهة (`Destination IP`)**.'
    ]
  },

  // ==================== DHCP ====================
  {
    id: 'dhcp-dora',
    title: 'DHCP (Dynamic Host Configuration Protocol)',
    arTitle: 'بروتوكول التوزيع التلقائي للعناوين DHCP',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-51 → 4-56',
    scope: 'syllabus',
    diagramId: 'dhcp-dora',
    shortSummary: 'بروتوكول «Plug-and-Play» الذي يمنح جهازك عنوان IP + Mask + Gateway + DNS تلقائياً عبر 4 رسائل (DORA).',
    definition: '<span class="en" dir="ltr">DHCP</span> هو بروتوكول عميل/سيرفر يعمل فوق <span class="en" dir="ltr">UDP</span> (منافذ 67 للسيرفر و68 للعميل) يسمح لأي جهاز جديد ينضم للشبكة بالحصول تلقائياً على عنوان <span class="en" dir="ltr">IP</span> مؤقت وإعدادات الشبكة الأساسية بدون ضبط يدوي.',
    simpleExplanation: 'كل ما تدخل كافيه أو جامعة وتفتح الواي فاي، إنت عمرك ما كتبت رقم IP بإيدك! إزاي موبايلك اشتغل في ثانية؟ عشان موبايلك نادى بصوت عالي (`Discover`): «في سيرفر DHCP هنا؟» ← السيرفر ردّ (`Offer`): «خد الـ IP ده!» ← موبايلك قاله (`Request`): «احجزهولي!» ← السيرفر قاله (`ACK`): «مبروك بتاعك!» — احفظهم بكلمة **«دورا» `D-O-R-A`**!',
    whyNeeded: 'يوفر على مديري الشبكات ضبط آلاف الأجهزة يدوياً، ويسمح بإعادة استخدام عناوين الـ IP للأجهزة المتنقلة (موبايلات ولابتوبات تدخل وتخرج من الشبكة باستمرار).',
    analogy: '<strong>تشبيه استقبال الفندق:</strong> أول ما توصل الريسبشن بتسأل في أوضة فاضية (`Discover`) ← يعرضلك أوضة 204 (`Offer`) ← تقوله تمام احجزها (`Request`) ← يديك المفتاح ومعاه خريطة الفندق وباسوورد الواي فاي (`ACK` + Mask + Gateway + DNS)!',
    howItWorks: [
      '<strong>1) DHCP Discover:</strong> العميل ليس لديه IP بعد، فيرسل من `0.0.0.0:68` إلى `255.255.255.255:67` (<span class="en" dir="ltr">Broadcast</span>).',
      '<strong>2) DHCP Offer:</strong> يرد السيرفر بعرض عنوان IP مقترح (`yiaddr`) ومدة الإيجار (`Lifetime`).',
      '<strong>3) DHCP Request:</strong> يختار العميل العرض ويطلب تثبيته رسمياً *(يمكن اختصار أول خطوتين إذا كان الجهاز يجدّد IP سابقاً!)*.',
      '<strong>4) DHCP ACK:</strong> يؤكد السيرفر الحجز ويسلّم **4 معلومات**: (1) عنوان الـ IP، (2) الـ `Subnet Mask`، (3) عنوان أول راوتر (`First-hop Router / Default Gateway`)، (4) عنوان سيرفر الـ `DNS`.'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">4-54</span>: جهاز جديد ينضم لشبكة فيها سيرفر DHCP على `223.1.2.5` فيستلم `yiaddr = 223.1.2.4` لمدة إيجار `3600 sec` عبر رسائل `D-O-R-A` فوق `UDP` (بورت 68 للعميل و 67 للسيرفر).',
    relatedConcepts: ['ipv4-subnetting-cidr', 'dns-system', 'nat-translation', 'udp-checksum'],
    commonConfusions: [
      '<strong>هل يعطي DHCP عنوان IP فقط؟</strong> لا! يعطي أيضاً `Subnet Mask` و `First-hop Router` و `DNS Server` (سؤال MCQ شهير!).',
      '<strong>الترتيب الصحيح للرسائل الأربع:</strong> `Discover → Offer → Request → ACK` (احفظ كلمة **DORA**!).'
    ],
    whatToRemember: [
      'الرسائل الأربع بالترتيب: <span class="en" dir="ltr">Discover, Offer, Request, ACK (DORA)</span>.',
      'يعمل فوق **<span class="en" dir="ltr">UDP</span>** بمنافذ: السيرفر **67** والعميل **68**.',
      'يرجع 4 أشياء: `IP` + `Subnet Mask` + `First-hop Router` + `DNS Server`.'
    ]
  },

  // ==================== NAT ====================
  {
    id: 'nat-translation',
    title: 'NAT (Network Address Translation)',
    arTitle: 'ترجمة عناوين الشبكة NAT',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-59 → 4-63',
    scope: 'syllabus',
    diagramId: 'nat-translation',
    shortSummary: 'كيف تشارك كل أجهزة البيت أو الشركة عنوان Public IP واحد عبر جدول ترجمة يبدّل (IP, Port).',
    definition: '<span class="en" dir="ltr">NAT</span> هي آلية في راوتر الحافة تسمح لجميع أجهزة الشبكة المحلية (التي تحمل عناوين خاصة <span class="en" dir="ltr">Private IPs</span>) بمشاركة **عنوان IP عام واحد فقط (`Single Public IP`)** على الإنترنت عبر ترجمة أزواج `(IP, Port)` داخل <span class="en" dir="ltr">NAT Translation Table</span>.',
    simpleExplanation: 'في بيتك 6 موبايلات ولابتوبين، لكن شركة النت بتدّي راوترك عنوان إنترنت عام واحد بس! فالراوتر بيدي لكل جهاز جوه البيت عنوان داخلي خاص (`10.0.0.1` أو `192.168.1.5`). لما تفتح موقع، الراوتر يغيّر «اسمك» لاسمه العام ويديك رقم بوابة مميز (`Port 5001`) ويسجّلهم في دفتر (`NAT Table`). ولما الرد يرجع على بوابة `5001`، يبص في الدفتر ويرجّعه لجهازك إنت بالظبط!',
    whyNeeded: 'أبطأ من نفاد عناوين `IPv4` عالمياً، ووفّر 4 مزايا (سلايد `4-60`): (1) تحتاج عنوان IP واحد فقط من الـ ISP، (2) يمكنك تغيير عناوين أجهزتك الداخلية بدون إخبار العالم، (3) يمكنك تغيير شركة الإنترنت بدون تغيير العناوين الداخلية، (4) أمان إضافي لأن الأجهزة الداخلية مخفية عن العالم الخارجي.',
    analogy: '<strong>تشبيه سنترال الشركة:</strong> الشركة كلها ليها رقم تليفون خارجي واحد (`Public IP`)، وجوه الشركة 50 مكتب ليهم تحويلات داخلية (`Private IPs`) — موظف السنترال (`NAT Router`) بيحوّل كل مكالمة راجعة للمكتب الصح!',
    howItWorks: [
      '<strong>1) طالع من الجهاز للراوتر:</strong> `Src = (Private IP, Port)` · `Dest = (Web IP, 80)`.',
      '<strong>2) الراوتر يترجم ويسجّل في `NAT Table`:</strong> يبدّل المصدر إلى `Src = (Public WAN IP, New NAT Port)` ويحفظ السطر في الجدول.',
      '<strong>3) الرد يرجع من السيرفر للراوتر:</strong> `Src = (Web IP, 80)` · `Dest = (Public WAN IP, NAT Port)`.',
      '<strong>4) الراوتر يبحث في الجدول ويرجّعه للجهاز:</strong> يبدّل الوجهة إلى `Dest = (Private IP, Original Port)`!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">4-62</span>: الجهاز `10.0.0.1:3345` يرسل إلى `128.119.40.186:80` ← راوتر NAT (`138.76.29.7`) يبدّل المصدر إلى `138.76.29.7:5001` ويسجل `(138.76.29.7, 5001) ↔ (10.0.0.1, 3345)` في الجدول.',
    relatedConcepts: ['ipv4-subnetting-cidr', 'dhcp-dora', 'ipv6-tunneling', 'sockets-addressing'],
    commonConfusions: [
      '<strong>لماذا NAT مثير للجدل (سلايد 4-63)؟</strong> لأن الراوترات المفروض تتوقف عند الطبقة الثالثة (`IP`)، بينما `NAT` يتلاعب بأرقام الـ `Ports` الخاصة بالطبقة الرابعة (`Transport`)!',
      '<strong>هل NAT من خدمات DNS؟</strong> لا أبداً! هذا فخ شهير جاء في الفاينل!'
    ],
    whatToRemember: [
      'الهدف الأساسي (سؤال فاينل): السماح لعدة أجهزة داخلية بمشاركة **عنوان `Public IP` واحد**.',
      'نطاقات الـ `Private IPv4` المحجوزة: `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.',
      'في الذهاب يبدّل الراوتر **المصدر (`Src`)**، وفي الرجوع يبدّل **الوجهة (`Dest`)**.'
    ]
  },

  // ==================== IPv6 & TUNNELING ====================
  {
    id: 'ipv6-tunneling',
    title: 'IPv6 & Tunneling',
    arTitle: 'الجيل السادس IPv6 والأنفاق (Tunneling)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-64 → 4-70',
    scope: 'syllabus',
    diagramId: 'network-arch',
    shortSummary: 'عناوين 128 بت وهيدر ثابت 40 بايت (بدون Checksum ولا Fragmentation)، وكيف تعبر حزم IPv6 فوق راوترات IPv4 عبر Tunneling.',
    definition: '<span class="en" dir="ltr">IPv6</span> هو الجيل الجديد من بروتوكول الإنترنت بعناوين طولها **128 بت** وهيدر ثابت سريع طوله **40 بايت**؛ أما <span class="en" dir="ltr">Tunneling</span> فهي تقنية تغليف حزمة <span class="en" dir="ltr">IPv6</span> كاملة كـ <span class="en" dir="ltr">Payload</span> داخل حزمة <span class="en" dir="ltr">IPv4</span> لتمر عبر راوترات قديمة.',
    simpleExplanation: 'عناوين `IPv4` (32 بت = 4 مليار) خلصت مع انتشار الموبايلات والأجهزة الذكية! فصمموا **`IPv6`** بـ **128 بت** (عدد فلكي يكفي الكوكب كله!) وبسّطوا الهيدر بتاعه لـ **40 بايت ثابتة** عشان الراوترات تبقى أسرع. بس المشكلة إن نص راوترات العالم لسه شغالة `IPv4`! فالحل العبقري هو **`Tunneling`**: نحط حزمة `IPv6` جوه ظرف `IPv4` عشان الراوترات القديمة تعدّيها، وأول ما تطلع الناحية التانية نفك الظرف!',
    whyNeeded: 'دافعان رئيسيان (سلايد `4-64`): (1) **نفاد عناوين IPv4 (32-bit exhaustion)**، (2) **تسريع المعالجة والتمرير في الراوترات** بهيدر ثابت أبسط.',
    analogy: '<strong>تشبيه Tunneling:</strong> عندك عربية كهرباء حديثة (`IPv6`) عايزة تعدّي نفق مبيسمحش غير بمرور القطارات القديمة (`IPv4`) ← فبتحمّل العربية كلها على ظهر القطر لحد ما تخرج من النفق وتكمل طريقها!',
    howItWorks: [
      '<strong>ما الذي أُزيل في IPv6 مقارنة بـ IPv4 (سلايد `4-65` — سؤال امتحان متكرر!)؟</strong> (1) **لا يوجد `Checksum`** (موجود بالفعل في طبقة النقل والربط!)، (2) **لا يوجد `Fragmentation`** في الراوترات (يتم عند المصدر فقط)، (3) **لا توجد `Options`** داخل الهيدر الثابت ذي الـ 40 بايت.',
      '<strong>حقول IPv6:</strong> تم استبدال `TTL` بـ `Hop Limit`، وأضيف `Flow Label` و `Priority` و `Next Header`.',
      '<strong>عملية Tunneling (سلايد `4-69`):</strong> عند راوتر ثنائي المكدس `B (IPv6/v4)`، يغلف حزمة `IPv6 (A→F)` داخل هيدر `IPv4 (B→E)`؛ تمر عبر راوترات `IPv4` فقط (`C, D`)؛ وعند `E (IPv6/v4)` ينزع هيدر `IPv4` ويكمل إرسال `IPv6` إلى `F`!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">4-69</span>: بين الراوترين `B` و `E` في النفق، يرى الراوتر `C` حزمة `IPv4` عادية (`Src=B, Dst=E`) وحقل `Protocol` يشير إلى أن الـ Payload هو `IPv6`!',
    relatedConcepts: ['ipv4-subnetting-cidr', 'nat-translation', 'protocol-layering'],
    commonConfusions: [
      '<strong>الاعتقاد أن IPv6 يحتفظ بـ Header Checksum:</strong> خطأ! أُزيل الـ Checksum تماماً من هيدر `IPv6` لتقليل وقت المعالجة عند كل راوتر.',
      '<strong>الاعتقاد أن الانتقال لـ IPv6 يتم بـ "Flag Day" واحد لكل العالم:</strong> مستحيل! لذلك يُستخدم الـ `Tunneling` للتعايش التدريجي.'
    ],
    whatToRemember: [
      'عنوان `IPv6` = **128 بت** · طول الهيدر = **40 بايت ثابت**.',
      'الـ 3 أشياء المحذوفة من `IPv6`: **No Checksum · No Fragmentation · No Options**.',
      '`Tunneling` = حمل حزمة `IPv6` كـ `Payload` داخل حزمة `IPv4`.'
    ]
  },

  // ==================== DISTANCE-VECTOR & BELLMAN-FORD ====================
  {
    id: 'distance-vector-bellman-ford',
    title: 'Distance-Vector Routing & Bellman-Ford',
    arTitle: 'توجيه متجه المسافات ومعادلة بيلمان-فورد',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-83 → 5-103',
    scope: 'syllabus',
    diagramId: 'network-arch',
    shortSummary: 'خوارزمية توجيه لا مركزية يسأل فيها كل راوتر جيرانه المباشرين فقط، مع فهم Good news fast vs Bad news slow (Count-to-infinity).',
    definition: '<span class="en" dir="ltr">Distance-Vector (DV)</span> هي خوارزمية توجيه لا مركزية وتكرارية وغير متزامنة (<span class="en" dir="ltr">Decentralized, Iterative, Asynchronous</span>) لا يعرف فيها الراوتر إلا جيرانه المباشرين، ويحدّث جدول مسافاته بتبادل المتجهات معهم باستخدام **معادلة <span class="en" dir="ltr">Bellman-Ford</span>**.',
    simpleExplanation: 'على عكس `Dijkstra` اللي معاه خريطة مصر كلها، في **`Distance-Vector`** إنت مش معاك خريطة! إنت بس بتسأل **جيرانك اللي في نفس الشارع**: «إنتوا بعيد قد إيه عن كل مدينة؟» وبعدين تحسب: تكلفة المشوار لجاري + المسافة اللي قالي عليها = أقل مجموع هو طريقك! بس عيبها لما طريق يتقطع (خبر وحش)، الجيران بيفضلوا يغشّوا أرقام قديمة غلط من بعض في دوامة اسمها **`Count-to-Infinity`**!',
    whyNeeded: 'بسيطة جداً ولا تحتاج بث حالة الروابط لكل الشبكة (`No flooding`) — تكفي للأنظمة الصغيرة مثل بروتوكول **`RIP`**.',
    analogy: '<strong>تشبيه السؤال في الشارع:</strong> لو طريق اتفتح جديد (خبر حلو) الناس بتعرف في ثانية (`Good news travels fast`)؛ بس لو كوبري اتقفل (خبر وحش) واحد يسأل التاني فيقوله «أصل فلان قالي الطريق مفتوح!» وتفضل الإشاعة الغلط تلف بينهم (`Bad news travels slow — Count-to-infinity`)!',
    howItWorks: [
      'يحتفظ كل راوتر $x$ بمتجه مسافاته $D_x = [D_x(y): y \\in N]$ وتكلفة كل جار مباشر $c(x, v)$.',
      'يرسل كل راوتر نسخة من متجهه إلى **جيرانه المباشرين فقط** عند حدوث أي تغيير.',
      'عند استلام متجه جديد من جار، يعيد $x$ الحساب بمعادلة **<span class="en" dir="ltr">Bellman-Ford</span>**: $$D_x(y) = \\min_{v} \\bigl\\{ c(x, v) + D_v(y) \\bigr\\}$$',
      '<strong>عند تغيّر التكلفة (سلايد `5-101` و `5-102`):</strong> انخفاض التكلفة ينتشر بسرعة (`Good news travels fast`)، بينما ارتفاعها الشديد أو قطع الرابط يسبب دورات توجيه و **`Count-to-Infinity`** (`Bad news travels slow`)!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">5-84</span>: العقدة `u` جيرانها `v (2)` و `x (1)` و `w (5)`، وأبلغوها أن مسافاتهم إلى `z` هي `5, 3, 3` ← إذن $D_u(z) = \\min\\{2+5,\\; 1+3,\\; 5+3\\} = \\mathbf{4}$ عبر `x`!',
    relatedConcepts: ['routing', 'link-state-dijkstra', 'intra-as-routing', 'forwarding-table'],
    commonConfusions: [
      '<strong>مشكلة الأمان والمتانة (`Black-holing` — سلايد `5-103`):</strong> في `DV` إذا أعلن راوتر مخترق كذباً أن مسافته `0` لكل العالم، ستصدقه الجيران وتنتشر الكذبة عبر الشبكة كلها وتُبتلع البيانات في «ثقب أسود»!',
      '<strong>أيهما يستخدم Bellman-Ford وأيهما يستخدم Dijkstra؟</strong> `RIP` ← `Bellman-Ford (DV)` · `OSPF` ← `Dijkstra (LS)`.'
    ],
    whatToRemember: [
      'معادلة Bellman-Ford: $D_x(y) = \\min_v \\{ c(x,v) + D_v(y) \\}$.',
      '`Good news travels fast` · `Bad news travels slow (Count-to-infinity)`.',
      'عطل راوتر مخترق في `DV` يسبب **`Black-holing`**.'
    ]
  },

  // ==================== AUTONOMOUS SYSTEM (AS) ====================
  {
    id: 'autonomous-system',
    title: 'Autonomous Systems (AS)',
    arTitle: 'الأنظمة المستقلة (AS) وتقسيم الإنترنت هرمياً',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-105 → 5-108',
    scope: 'syllabus',
    diagramId: 'bgp-as',
    shortSummary: 'لماذا لا يمكن تشغيل Dijkstra على الإنترنت كله كشبكة واحدة، وكيف يُقسّم الإنترنت إلى أنظمة مستقلة (AS).',
    definition: '<span class="en" dir="ltr">Autonomous System (AS / Domain)</span> هي مجموعة من الراوترات تعمل تحت **إدارة إدارية واحدة** (مثل شركة اتصالات ISP أو جامعة أو شركة كبرى) وتشغّل نفس بروتوكول التوجيه الداخلي (<span class="en" dir="ltr">Intra-AS</span>).',
    simpleExplanation: 'تخيّل لو حاولنا نحط كل راوترات كوكب الأرض في جدول واحد ونشغّل عليهم `Dijkstra` — ده مستحيل لسببين: (1) الحجم مهول (`Scale` — مليارات الوجهات متتسعش في ذاكرة راوتر!)، (2) كل شركة نت أو جامعة عايزة تدير شبكتها بمزاجها (`Administrative Autonomy`) ومحدش يتدخل فيها! فالحل كان إننا نجمّع كل شركة في «دولة مستقلة» اسمها **`AS`**!',
    whyNeeded: 'يحل مشكلتين مستحيلتين في التوجيه المسطّح (سلايد `5-105`): (1) **قابلية التوسع (`Scale`)**، و(2) **الاستقلالية الإدارية (`Administrative Autonomy`)**.',
    analogy: '<strong>تشبيه دول العالم:</strong> كل دولة (`AS`) عندها نظام مرور وقوانين طرق خاصة بيها جوه حدودها (`Intra-AS / OSPF`)، لكن لما طيارة أو شحنة تعدّي من دولة لدولة، لازم معاهدات واتفاقيات حدودية دولية (`Inter-AS / BGP`)!',
    howItWorks: [
      'تُجمّع الراوترات التي تديرها نفس الجهة في `AS` واحد يحمل رقماً مميزاً (مثل `AS1, AS2, AS3`).',
      'داخل كل `AS` يُشغّل بروتوكول **`Intra-AS`** (`OSPF` أو `RIP`) يركز على **الأداء**.',
      'على حدود كل `AS` توجد **راوترات بوابة (`Gateway Routers`)** تتصل بالـ ASes المجاورة وتشغّل بروتوكول **`Inter-AS` (`BGP`)** الذي يركز على **السياسة**!',
      'تتعاون نتائج `Intra-AS` و `Inter-AS` معاً لملء الـ **`Forwarding Table`** في كل راوتر داخل الـ AS!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">5-108</span>: راوتر في `AS1` يريد إرسال حزمة لوجهة خارجية في `AS3`: يعرف عبر `BGP` أن `AS3` متاح عبر البوابة `1c`، ثم يعرف عبر `OSPF` (الداخلي) أرخص طريق داخل `AS1` للوصول إلى البوابة `1c`!',
    relatedConcepts: ['intra-as-routing', 'inter-as-routing', 'hot-potato-routing', 'routing', 'forwarding-table'],
    commonConfusions: [
      '<strong>الاعتقاد أن جدول التمرير يُبنى من OSPF وحده أو BGP وحده:</strong> في الحقيقة، يتكاملان معاً! `Inter-AS (BGP)` يحدد الوجهات الخارجية وأي بوابة نخرج منها، و`Intra-AS (OSPF)` يحدد أقصر طريق داخلي حتى تلك البوابة!'
    ],
    whatToRemember: [
      'سببا تقسيم الإنترنت لـ `AS`: **Scale** + **Administrative Autonomy**.',
      'داخل الـ AS ← **`Intra-AS`** (أداء). بين الـ ASes ← **`Inter-AS / BGP`** (سياسة).',
      'راوتر البوابة (`Gateway Router`) يشغّل الاثنين معاً!'
    ]
  },

  // ==================== INTER-AS ROUTING & BGP ====================
  {
    id: 'inter-as-routing',
    title: 'Inter-AS Routing & BGP Concepts (eBGP, iBGP, Path Vector)',
    arTitle: 'التوجيه بين الأنظمة المستقلة وبروتوكول BGP',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-113 → 5-119',
    scope: 'syllabus',
    diagramId: 'bgp-as',
    shortSummary: '«غراء الإنترنت» الذي يربط الشركات والدول (ASes) ببعضها بنظام Path Vector فوق TCP وفق السياسات التجارية.',
    definition: '<span class="en" dir="ltr">Inter-AS Routing</span> هو التوجيه بين الأنظمة المستقلة المختلفة عبر الإنترنت، وبروتوكوله العالمي الوحيد هو **<span class="en" dir="ltr">BGP (Border Gateway Protocol)</span>** — وهو بروتوكول **`Path Vector`** يعمل فوق اتصال **`TCP`** شبه دائم ويركز على **السياسة (`Policy`)**.',
    simpleExplanation: 'لو شبكة WE (`AS1`) عايزة توصل لشبكة جوجل (`AS3`) عبر شركة دولية (`AS2`)، مين اللي بيبلغهم إن جوجل موجودة هناك؟ بروتوكول **`BGP`**! والكتاب بيلقّبه **«الغراء الذي يمسك الإنترنت ببعضه»**! بيشتغل بنوعين: **`eBGP`** (خارجي — يجيب أخبار الشبكات من الجيران برّه)، و **`iBGP`** (داخلي — ينشر الأخبار دي لكل راوترات شبكتنا جوه). وهنا القرار مش دايماً أقصر طريق — القرار حسب **العقود والسياسات (`Policy`)**!',
    whyNeeded: 'الشركات المستقلة لا تريد كشف خرائطها الداخلية لمنافسيها، وتريد التحكم في من يمر عبر شبكتها (مثلاً: لا أريد نقل ترافيك مجاني بين شركتين ليستا عملاء عندي!). لذلك يستحيل تشغيل `Dijkstra` على الإنترنت كله ونحتاج **`BGP`**.',
    analogy: '<strong>تشبيه رحلات الطيران الدولية:</strong> مش لازم أرخص طيارة تكون أقصر مسافة بالكيلومتر — فيه اتفاقيات بين شركات الطيران (`Policy`) وقائمة الدول اللي هتنزل فيها ترانزيت (`AS-PATH`) عشان متلفش وترجع لنفس البلد (`Loop prevention`)!',
    howItWorks: [
      '<strong>eBGP (External BGP):</strong> جلسة `TCP` بين راوترات البوابة في **ASes مختلفة** للحصول على أخبار الوصول للشبكات الفرعية (`Subnet reachability`).',
      '<strong>iBGP (Internal BGP):</strong> ينشر هذه المعلومات الخارجية إلى **كل الراوترات الداخلية** داخل نفس الـ `AS`.',
      '<strong>شكل إعلان المسار (`Route Advertisement`):</strong> `Prefix + Attributes`، وأهم صفتين هما: **`AS-PATH`** (قائمة الـ ASes التي مر بها الإعلان — تمنع الدوران `Loops`!) و **`NEXT-HOP`** (عنوان راوتر البوابة التالي للخروج من الـ AS).',
      '<strong>التوجيه القائم على السياسة (`Policy-based`):</strong> يستطيع راوتر البوابة قبول أو رفض الإعلان عن مسار حسب السياسات التجارية (مثلاً رفض تمرير الترافيك بين منافسين!).'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">5-116</span>: إذا أعلن `AS3` عن الشبكة `X` إلى `AS2` ثم أعلنها `AS2` إلى `AS1`، يصبح الإعلان عند `AS1` حاملاً `AS-PATH = AS2, AS3`؛ ولو عاد الإعلان بالخطأ لـ `AS2` يرى اسمه في `AS-PATH` فيرفضه فوراً منعاً للدوران!',
    relatedConcepts: ['autonomous-system', 'intra-as-routing', 'hot-potato-routing', 'routing'],
    commonConfusions: [
      '<strong>BGP يعمل فوق أي بروتوكول؟</strong> فوق **`TCP`** شبه دائم (بورت 179) — عكس **`OSPF`** الذي يعمل مباشرة فوق **`IP`**!',
      '<strong>لماذا يختلف Intra-AS عن Inter-AS؟</strong> في `Intra-AS` الأهم هو **الأداء (`Performance`)**؛ في `Inter-AS` الأهم هو **السياسة (`Policy`)**.'
    ],
    whatToRemember: [
      '`BGP` يُلقّب بـ **«the glue that holds the Internet together»**.',
      'نوعه: **`Path Vector`** فوق **`TCP`** · جزآه: **`eBGP`** (خارجي) و **`iBGP`** (داخلي).',
      'أهم صفتين: **`AS-PATH`** (قائمة الأنظمة ومنع الدوران) و **`NEXT-HOP`**.'
    ]
  },

  // ==================== HOT-POTATO ROUTING ====================
  {
    id: 'hot-potato-routing',
    title: 'Hot-Potato Routing',
    arTitle: 'توجيه البطاطا السخنة (أسرع مخرج محلي)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 5-118',
    scope: 'syllabus',
    diagramId: 'bgp-as',
    shortSummary: 'استراتيجية اختيار بوابة الخروج ذات أقل تكلفة داخلية للتخلص من الحزمة وإخراجها من شبكتك بأسرع ما يمكن.',
    definition: '<span class="en" dir="ltr">Hot-Potato Routing</span> هي قاعدة اختيار مسار في الراوتر الداخلي تنص على أنه عندما تتعلم الشبكة أكثر من بوابة خروج نحو نفس الوجهة الخارجية، يختار الراوتر البوابة ذات **أقل تكلفة داخلية (`Least Intra-AS cost`)** دون النظر للتكلفة الخارجية بعدها.',
    simpleExplanation: 'تخيّل مسكت بطاطا سخنة مولّعة في إيدك — عايز ترميها لأقرب حد بأسرع ما يمكن ومش فارق معاك هو هيعمل فيها إيه بعد كده! ده بالظبط اللي بتعمله شركات الإنترنت: لو في بوابتين يوصّلوك لجوجل، بوابة تبعد عني بتكلفة داخلية `5` وبوابة تبعد عني `20` ← أرمي الحزمة فوراً على بوابة `5` عشان أفضّي شبكتي الداخلية بأسرع وقت!',
    whyNeeded: 'تقلل استهلاك موارد وروابط الـ AS الداخلي (توفير تكلفة تشغيل شبكتك الخاصة) عبر إخراج الترافيك العابر من أقرب نقطة خروج متاحة.',
    analogy: '<strong>تشبيه البطاطا السخنة:</strong> تخلص من الحزمة عند **أقرب بوابة خروج محلية** (أقل تكلفة داخل شبكتك `Intra-AS`) واترك الباقي للشبكة المجاورة!',
    howItWorks: [
      'يتعلم الراوتر الداخلي `2d` عبر `iBGP` أن الوجهة `X` يمكن الوصول إليها عبر بوابتين مختلفتين: `2a` و `2c`.',
      'ينظر الراوتر `2d` إلى نتائج البروتوكول الداخلي (`OSPF / Intra-AS`) ليعرف تكلفة الوصول داخل شبكته إلى `2a` وإلى `2c`.',
      'يختار البوابة ذات **أقل تكلفة داخلية (`Least Intra-AS cost`)** ويسجلها في الـ `Forwarding Table` — حتى لو كان المسار خارج شبكته بعدها أطول!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">5-118</span>: إذا كانت تكلفة الوصول من الراوتر الداخلي إلى البوابة `2a` تساوي `201` وإلى البوابة `2c` تساوي `263`، يختار الـ `Hot-Potato Routing` البوابة **`2a`** فوراً!',
    relatedConcepts: ['inter-as-routing', 'intra-as-routing', 'autonomous-system', 'forwarding-table'],
    commonConfusions: [
      '<strong>هل Hot-Potato يختار أقل عدد قفزات كلي حتى الوجهة؟</strong> لا! يختار أقل تكلفة **داخلية (`Intra-AS`)** إلى بوابة الخروج فقط!'
    ],
    whatToRemember: [
      '`Hot-Potato Routing` = اختر بوابة الخروج ذات **أقل تكلفة داخلية (`Least Intra-AS cost`)**.',
      'يجمع بين معلومات `iBGP` (أي البوابات تصل للوجهة) ومعلومات `Intra-AS / OSPF` (أي بوابة أقرب لي داخلياً).'
    ]
  }
];
