/**
 * Complete Curriculum Expansion — Chapter 4 (5 New Exhaustive Concepts)
 * Fills every single slide gap found in the 121-slide Ch.4 official audit:
 *   network-service-and-sdn, switching-fabrics, network-neutrality, ipv4-datagram-format, icmp-protocol
 */

export const CONCEPTS_COMPLETE_CH4 = [
  // ==================== CH.4 NEW 1 ====================
  {
    id: 'network-service-and-sdn',
    title: 'Per-Router vs. SDN Control Plane & Network Service Models',
    arTitle: 'مقاربتا مستوى التحكم (Per-Router vs. SDN) ونماذج خدمة الشبكة (Best-Effort)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-5 → 4-12',
    slidesCovered: [5, 6, 7, 8, 9, 10, 11, 12],
    scope: 'syllabus',
    verified: true,
    diagramId: 'network-arch',
    shortSummary: 'الفرق بين التوجيه التقليدي داخل كل راوتر والتوجيه المركزي SDN (Remote Controller + CA)، ومقارنة Best-Effort بنماذج ATM و Intserv و Diffserv ولماذا نجح Best-Effort.',
    definition: 'يُنفَّذ **مستوى التحكم (`Control Plane`)** بطريقتين: **(1) تقليدياً داخل كل راوتر (`Per-Router Control Plane`)** حيث تتفاعل خوارزميات التوجيه في كل راوتر مع جيرانها، أو **(2) عبر الشبكات المعرّفة برمجياً (`SDN Control Plane`)** حيث يحسب متحكم بعيد (`Remote Controller`) جداول التمرير ويثبتها في الراوترات عبر وكلاء تحكم (`CA`). أما نموذج خدمة الإنترنت فيُعرف بـ **`Best-Effort Service Model`** (لا يضمن تسليماً ولا توقيتاً ولا ترتيباً ولا سرعة!).',
    simpleExplanation: 'عندنا سؤالين مهمين في بداية شابتر 4: **(1) مين اللي بيكتب جدول التمرير جوه كل راوتر؟** زمان كان كل راوتر عنده عقله الخاص (`Per-Router`) بيتكلم مع جيرانه ويبني جدوله بنفسه؛ لكن في **`SDN`** نقلنا العقل ده كله في **سيرفر مركزي بعيد (`Remote Controller`)** بيبص على الشبكة كلها ويحسب الجداول ويبعتها لكل راوتر عبر وكيل صغير (`CA`)! **(2) طب إيه الضمانات اللي بتديها شبكة الإنترنت لحزمك؟** الحقيقة: **ولا ضمان (`Best-Effort`)** — لا بتضمن إن الحزمة توصل، ولا بالترتيب، ولا في وقت محدد، ولا بسرعة دنيا! ومع ذلك البساطة دي هي سر نجاح الإنترنت العالمي!',
    whyNeeded: 'فهم الفرق بين `Per-Router` و `SDN` يوضح تطور الشبكات الحديثة، وفهم `Best-Effort` يفسر لماذا نحتاج `TCP` فوق `IP` ولماذا نجح الإنترنت مقارنة بأنظمة معقدة كـ `ATM`.',
    problemSolved: 'يحل `SDN` صعوبة إدارة وتخصيص الراوترات المغلقة بجعل التحكم مركزياً برمجياً؛ ويحل نموذج `Best-Effort` تعقيد ضمان جودة الخدمة (`QoS`) داخل مليارات الراوترات.',
    analogy: '<strong>تشبيه Per-Router vs. SDN:</strong> `Per-Router` زي سواقين بيتصلوا ببعض باللاسلكي عشان كل واحد يرسم خريطته؛ أما `SDN` فزي غرفة عمليات مركزية عندها شاشة شايفة كل الطرق وتبعت لكل سواق جدوله جاهز! <strong>تشبيه Best-Effort:</strong> البريد العادي (بيبذل أقصى جهده يوصل الجواب، بس مش بيضمن ميعاد أو عدم ضياع!).',
    howItWorks: [
      '<strong>Per-Router Control Plane (سلايد 4-6):</strong> يحتوي كل راوتر على مكوّن خوارزمية التوجيه (`Routing Algorithm`) يتبادل رسائل مع الراوترات الأخرى ليحسب ويثبت `Forwarding Table` محلياً.',
      '<strong>SDN Control Plane (سلايد 4-7):</strong> **`Remote Controller`** بعيد يحسب الجداول ويُرسلها إلى **`Control Agents (CAs)`** داخل كل راوتر لتثبيتها في الـ `Data Plane`.',
      '<strong>مقارنة نماذج الخدمة (سلايد 4-9 → 4-11):</strong> **Internet Best-Effort** (لا ضمان لـ Bandwidth / Loss / Order / Timing)، مقابل **ATM CBR** (يضمن الأربعة كلها بمعدل ثابت)، **ATM ABR** (حد أدنى مضمون وترتيب فقط)، **Intserv Guaranteed [RFC 1633]** (يضمن الأربعة)، و **Diffserv [RFC 2475]** (ضمان محتمل `Possible/Possibly` بلا توقيت).',
      '<strong>لماذا نجح نموذج Best-Effort؟ (4 أسباب — سلايد 4-12):</strong> (1) **بساطة الآلية** سمحت بانتشار عالمي واسع، (2) **توفير عرض نطاق كافٍ** جعل الصوت والفيديو «جيدين بما يكفي أغلب الوقت»، (3) **الخدمات الموزعة القريبة من المستخدم** (`Datacenters` و `CDNs`)، (4) **تحكم الازدحام في التطبيقات المرنة (`Elastic`)**.'
    ],
    subConcepts: [
      { title: 'أمثلة خدمات لحزمة مفردة vs تدفق (Flow) (سلايد 4-9)', text: 'لحزمة مفردة: تسليم مضمون، أو تسليم مضمون بأقل من `40 msec`. لتدفق حزم (`Flow`): تسليم بالترتيب، حد أدنى مضمون للـ Bandwidth، وتقييد التغيّر في الفاصل الزمني بين الحزم.' },
      { title: 'جدول QoS (سلايد 4-10 و 4-11)', text: '`Best-Effort` = `None / No / No / No`. `ATM CBR` و `Intserv (RFC 1633)` = ضمان كامل للأربعة. `ATM ABR` = `Guaranteed min + Order` فقط (بلا ضمان فقد أو توقيت).' }
    ],
    technicalExample: 'عندما تشاهد بثاً مباشراً على YouTube: الإنترنت نفسه لا يعطيك `QoS` مضموناً (`Best-Effort`)، لكن YouTube يضع سيرفرات `CDN` داخل بلدك وتتوفر سرعة إنترنت كافية، فيعمل الفيديو بسلاسة بدون تعقيد `ATM` أو `Intserv`!',
    relatedConcepts: ['routing', 'forwarding', 'forwarding-table'],
    differences: 'في **`Per-Router`** القرار موزع داخل كل راوتر (مثل OSPF/BGP)، أما في **`SDN`** فالقرار مركزي في **`Remote Controller`** يثبت الجداول في الراوترات عبر **`CA`**.',
    commonConfusions: [
      '<strong>هل يضمن Internet Best-Effort الترتيب أو عدم الفقد؟</strong> **لا!** كل الخانات الأربع (`Bandwidth, Loss, Order, Timing`) قيمتها `No / None`!',
      '<strong>أرقام RFCs في جدول QoS:</strong> `Intserv Guaranteed = RFC 1633`، و `Diffserv = RFC 2475`.'
    ],
    whatToRemember: [
      'طريقتا `Control Plane`: **`Per-Router`** vs **`SDN (Remote Controller + CA)`**.',
      '`Internet Best-Effort`: لا ضمان لـ `Delivery`, `Timing`, `Order`, `Bandwidth`.',
      'أسباب نجاح `Best-Effort` الأربعة: البساطة + وفرة الـ Bandwidth + الـ CDNs/Datacenters + تحكم ازدحام الخدمات المرنة.'
    ]
  },

  // ==================== CH.4 NEW 2 ====================
  {
    id: 'switching-fabrics',
    title: 'Router Switching Fabrics (Memory, Bus & Interconnection Network)',
    arTitle: 'نسيج التبديل داخل الراوتر: عبر الذاكرة، الناقل المشترك، والشبكات المتقاطعة',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-25 → 4-30',
    slidesCovered: [25, 26, 27, 28, 29, 30],
    scope: 'syllabus',
    verified: true,
    diagramId: 'network-arch',
    shortSummary: 'الأنواع الثلاثة لنسيج التبديل الذي ينقل الحزم من بوابات الدخول إلى بوابات الخروج داخل الراوتر، ولماذا نحتاج سرعة تبديل NR وتقنية التوازي.',
    definition: '**نسيج التبديل (`Switching Fabric`)** هو القلب الفيزيائي داخل الراوتر الذي ينقل الحزم من بوابات الدخول (`N Input Ports`) إلى بوابات الخروج (`N Output Ports`)؛ والمثالي أن تبلغ سرعته **`N × R`** (أضعاف سرعة الرابط الواحد). وله **3 أنواع رئيسية**: التبديل عبر **الذاكرة (`Memory`)**، وعبر **ناقل مشترك (`Bus`)**، وعبر **شبكة ترابط (`Interconnection Network / Crossbar / Multistage`)**.',
    simpleExplanation: 'بعد ما بوابة الدخول عرفت إن الحزمة دي رايحة لمخرج رقم 3، هتنقلها إزاي من المدخل للمخرج جوه صندوق الراوتر؟ الطريق الداخلي ده هو الـ **`Switching Fabric`**! مر بـ 3 أجيال: **(1) الجيل الأول (`Memory`)**: زي كمبيوتر عادي، المعالج ينسخ الحزمة للرامات وبعدين ينسخها للمخرج (يعني بتعدي على السلك الداخلي **مرتين** — بطيء!). **(2) الجيل الثاني (`Bus`)**: مدخل يبعت للمخرج مباشرة على كابل داخلي واحد مشترك (أسرع، بس حزمة واحدة تعدي في المرة!). **(3) الجيل الثالث (`Crossbar / Multistage`)**: شبكة تقاطعات متوازية تقدر تعدّي كذا حزمة لمخارج مختلفة **في نفس اللحظة**!',
    whyNeeded: 'إذا كان نسيج التبديل أبطأ من مجموع سرعات بوابات الدخول (`NR`) فستتكدس الحزم عند بوابات الدخول وتحدث ظاهرة `HOL Blocking` وفقد الحزم.',
    problemSolved: 'يحل عنق الزجاجة الداخلي في الراوترات عالية السرعة لتمكينها من تمرير عشرات ومئات التيرابت في الثانية (`100s Tbps`).',
    analogy: '<strong>تشبيه 3 طرق لنقل بضاعة جوه مصنع:</strong> `Memory` = عامل يشيل الصندوق للمخزن المركزي ثم يرجع يشيله لباب الشحن (مشوارين!). `Bus` = ممر ضيق واحد يمشي فيه عربية واحدة بس كل مرة. `Crossbar` = شبكة كباري وأنفاق متوازية تسمح لعربيات كتير تعدي مع بعض من غير ما تعطل بعض!',
    howItWorks: [
      '<strong>معدل التبديل (`Switching Rate` — سلايد 4-25):</strong> لعدد `N` من بوابات الدخول بسرعة `R` لكل منها، يُفضَّل أن تكون سرعة النسيج **`NR`** حتى لا يحدث تكدس في الدخول.',
      '<strong>1) التبديل عبر الذاكرة (`Switching via Memory` — سلايد 4-27):</strong> راوترات الجيل الأول تحت تحكم مباشر من الـ `CPU`؛ تُنسخ الحزمة لذاكرة النظام ثم لبوابة الخروج ← مقيدة بعرض نطاق الذاكرة (**عبوران على الناقل `2 bus crossings` لكل حزمة**).',
      '<strong>2) التبديل عبر الناقل (`Switching via a Bus` — سلايد 4-28):</strong> تنتقل الحزمة مباشرة من ذاكرة بوابة الدخول إلى بوابة الخروج عبر ناقل مشترك (`Shared Bus`) دون تدخل المعالج؛ لكنها مقيدة بـ **`Bus Contention`** (حزمة واحدة في المرة). مثال: `Cisco 5600` بناقل `32 Gbps` كافٍ لراوترات الوصول.',
      '<strong>3) التبديل عبر شبكة ترابط (`Interconnection Network` — سلايد 4-29 و 4-30):</strong> مثل **`Crossbar`** و **`Clos Networks`** والمبدّلات متعددة المراحل (`8×8 multistage` مبنية من `3×3 crossbars`). تستخدم **التوازي (`Parallelism`)**: تقسم الحزمة لخلايا ثابتة الطول (`Fixed-length cells`) عند الدخول وتجمعها عند الخروج، وتستخدم عدة مستويات متوازية (**`Fabric Planes`** مثل **`Cisco CRS`** بـ 8 مستويات تصل لـ `100s Tbps`).'
    ],
    subConcepts: [
      { title: 'التجزئة لخلايا ثابتة (Cell Fragmentation — سلايد 4-29)', text: 'داخل المبدلات المتقدمة تُقسّم الحزمة لخلايا ثابتة الطول لتبديلها بالتوازي عبر النسيج ثم يُعاد تجميعها عند الخروج.' },
      { title: 'المستويات المتوازية (Parallel Fabric Planes — سلايد 4-30)', text: 'راوتر `Cisco CRS` يستخدم 8 مستويات تبديل متوازية (كل مستوى شبكة ترابط من 3 مراحل) للوصول لسعة مئات التيرابت/ثانية!' }
    ],
    technicalExample: 'إذا كانت سرعة الناقل `B` في راوتر يعمل بـ `Switching via Memory`، فإن الحد الأقصى لمعدل التمرير هو `B/2` لأن كل حزمة تعبر ناقل النظام **مرتين** (من الدخول للذاكرة + من الذاكرة للخروج)!',
    relatedConcepts: ['forwarding-table', 'router-architecture-hol', 'forwarding'],
    differences: '**`Memory`**: أبطأ (`2 bus crossings` + CPU) · **`Bus`**: أسرع (بدون CPU لكن حزمة واحدة في المرة بسبب `Bus Contention`) · **`Crossbar / Multistage`**: الأسرع على الإطلاق (نقل متوازٍ لعدة حزم + `Fabric Planes`).',
    commonConfusions: [
      '<strong>كم مرة تعبر الحزمة الـ System Bus في التبديل عبر الذاكرة؟</strong> **مرتين (`2 bus crossings`)**!',
      '<strong>أمثلة السلايدات:</strong> `Cisco 5600` (32 Gbps) = **`Bus`** · `Cisco CRS` (8 planes, 100s Tbps) = **`Interconnection Network`**.'
    ],
    whatToRemember: [
      'سرعة التبديل المثالية لـ $N$ مداخل بسرعة $R$ = **$NR$**.',
      'الأنواع الـ 3: **`Memory`** (CPU + 2 bus crossings) · **`Bus`** (Contention, Cisco 5600) · **`Interconnection / Crossbar / Clos`** (Parallelism + Fixed cells + Cisco CRS 8 planes).'
    ]
  },

  // ==================== CH.4 NEW 3 ====================
  {
    id: 'network-neutrality',
    title: 'Network Neutrality (FCC 3 Bright-Line Rules)',
    arTitle: 'حيادية الشبكة (Network Neutrality) وقواعد FCC الثلاث',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-39 → 4-40',
    slidesCovered: [39, 40],
    scope: 'syllabus',
    verified: true,
    diagramId: 'network-arch',
    shortSummary: 'العلاقة بين سياسات الجدولة داخل الراوتر ومبدأ حيادية الشبكة، والقواعد الثلاث الواضحة لهيئة FCC الأمريكية لعام 2015.',
    definition: '**حيادية الشبكة (`Network Neutrality`)** هي مبدأ تقني واجتماعي واقتصادي وقانوني ينص على وجوب معاملة مزود خدمة الإنترنت (`ISP`) لجميع حركة البيانات المشروعة بالتساوي دون حظر أو إبطاء متعمّد أو بيع أولوية مدفوعة، وتُنفَّذ آلياتها تقنياً عبر **جدولة الحزم (`Packet Scheduling`)** و**إدارة الذاكرة (`Buffer Management`)** داخل الراوترات.',
    simpleExplanation: 'بعد ما درسنا إن الراوتر يقدر يعمل `Priority Scheduling` ويعدّي حزم قبل حزم، ظهر سؤال خطير: طب هل ينفع شركة الإنترنت (`ISP`) تبطّأ لك YouTube أو Netflix عشان تاخد فلوس من شركة تانية وتسرّع موقعها؟ هنا ظهر مبدأ **حيادية الشبكة (`Network Neutrality`)** اللي بيقول: شركة الإنترنت مجرد «ماسورة محايدة» تنقل كل المواقع القانونية بنفس المعاملة! وفي 2015 وضعت هيئة الاتصالات الأمريكية (`FCC`) **3 قواعد حمراء ممنوع كسرها**: لا حجب، لا تبطيء، ولا أولوية بالفلوس!',
    whyNeeded: 'لحماية حرية التعبير (`Free speech`) وتشجيع الابتكار والمنافسة العادلة (`Innovation & Competition`) ومنع احتكار الشركات الكبرى لسرعة الإنترنت.',
    problemSolved: 'يمنع شركات الـ ISP من استغلال قدرات `Priority Scheduling` و `Buffer Management` في راوتراتها لخنق المنافسين أو فرض رسوم إضافية على مقدمي المحتوى.',
    analogy: '<strong>تشبيه شركة الكهرباء:</strong> شركة الكهرباء بتوصّلك كهرباء لكل الأجهزة في بيتك بنفس الجودة — مينفعش تخلي تلاجة شركة معينة تشتغل أحسن وتضعّف الكهرباء عن تلاجة شركة تانية عشان دفعتلها فلوس!',
    howItWorks: [
      '<strong>البُعد التقني (سلايد 4-39):</strong> كيف يوزّع الـ ISP موارده؟ الآليات الفعلية هي **`Packet Scheduling`** و **`Buffer Management`** داخل بوابات الخروج في الراوترات.',
      '<strong>البُعد الاجتماعي والاقتصادي والقانوني (سلايد 4-39):</strong> حماية حرية التعبير، تشجيع الابتكار والمنافسة، وفرض قواعد قانونية تختلف من دولة لأخرى.',
      '<strong>قاعدة 1 — `No Blocking` (لا حجب — سلايد 4-40):</strong> يُمنع حجب أي محتوى أو تطبيقات أو خدمات قانونية أو أجهزة غير ضارة (مع السماح بالإدارة المعقولة للشبكة).',
      '<strong>قاعدة 2 — `No Throttling` (لا خنق/إبطاء — سلايد 4-40):</strong> يُمنع إضعاف أو تبطيء حركة الإنترنت المشروعة بناءً على نوع المحتوى أو التطبيق أو الخدمة أو الجهاز.',
      '<strong>قاعدة 3 — `No Paid Prioritization` (لا أولوية مدفوعة — سلايد 4-40):</strong> يُمنع منح مسار سريع خاص لموقع أو خدمة مقابل أموال إضافية!'
    ],
    subConcepts: [
      { title: 'القواعد الثلاث الساطعة (2015 US FCC Bright-Line Rules)', text: '(1) **No Blocking** · (2) **No Throttling** · (3) **No Paid Prioritization** — كلها خاضعة للاستثناء المعقول لإدارة الشبكة (`Reasonable network management`).' }
    ],
    technicalExample: 'لو قام مزود إنترنت بتصنيف حزم موقع منافس في `Low-Priority Queue` وحزم شريكه التجاري في `High-Priority Queue` مقابل رسوم، فهذا ينتهك قاعدتي `No Throttling` و `No Paid Prioritization`!',
    relatedConcepts: ['router-architecture-hol', 'network-service-and-sdn'],
    differences: '**`Priority Scheduling`** هي **آلية تقنية** داخل الراوتر؛ بينما **`Network Neutrality`** هي **سياسة/قانون** يضبط متى يُسمح أو يُمنع استخدام تلك الآلية ضد المحتوى القانوني.',
    commonConfusions: [
      '<strong>الخلط بين Throttling و Paid Prioritization:</strong> `Throttling` = إبطاء متعمّد لحركة معينة، أما `Paid Prioritization` = تسريع حركة معينة مقابل دفع أموال!'
    ],
    whatToRemember: [
      'الآليات التقنية لحيادية الشبكة: **`Packet Scheduling`** + **`Buffer Management`**.',
      'قواعد `2015 US FCC` الثلاث: **(1) No Blocking، (2) No Throttling، (3) No Paid Prioritization**.'
    ]
  },

  // ==================== CH.4 NEW 4 ====================
  {
    id: 'ipv4-datagram-format',
    title: 'IPv4 Datagram Format & Header Fields',
    arTitle: 'تركيب حزمة IPv4 وحقول الهيدر (20 بايت) والـ Overhead',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-42 → 4-43',
    slidesCovered: [42, 43],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'التشريح الكامل لكل حقل في هيدر IPv4 (20 بايت)، والـ 40 بايت Overhead مع TCP، ودور TTL و ToS (DiffServ/ECN) و Upper Layer وحقول التجزئة.',
    definition: '**حزمة `IPv4` (`IP Datagram`)** هي وحدة بيانات طبقة الشبكة؛ يتكون هيدرها الأساسي من **20 بايت** (بدون `Options`) ويحمل عنوانَي `Source IP` و `Destination IP` (كل منهما 32 بت) بالإضافة لحقول الإصدار والطول الكلي ونوع الخدمة والتجزئة و `TTL` والبروتوكول الأعلى و `Header Checksum` — **ولا يحتوي على Port Numbers!**',
    simpleExplanation: 'أي حزمة ماشية على الإنترنت لازم تتحط جوه «ظرف `IPv4`» (`Header` طوله 20 بايت). الظرف ده مكتوب عليه من بره: الإصدار (`4`)، حجم الحزمة كلها (حد أقصى 64KB وغالباً ≤ 1500B)، رقم «عمر الحزمة» (**`TTL`**) عشان لو تاهت في لفة مغلقة تموت ومتلفش للأبد، نوع البروتوكول اللي جواها (**`Upper Layer`**: هل اللي جوه `TCP` ولا `UDP`؟)، `Checksum` للهيدر، وعنوان المرسل والمستقبل (`32-bit IP`). وبما إن `TCP` كمان بياخد 20 بايت، فبيكون عندك **40 بايت `Overhead`** قبل بيانات تطبيقك!',
    whyNeeded: 'كل راوتر على الإنترنت يقرأ حقول هيدر `IPv4` (خصوصاً `Destination IP`, `TTL`, `Header Checksum`) ليتخذ قرار التمرير ويحمي الشبكة من الحزم التائهة.',
    problemSolved: 'يوفر تغليفاً قياسياً عالمياً لحمل قطع `TCP/UDP` عبر شبكات مختلفة مع دعم العنونة الشاملة ومنع الحلقات اللانهائية عبر `TTL` والتجزئة عند اختلاف حجم الإطار.',
    analogy: '<strong>تشبيه استمارة الشحن الجوي:</strong> `Source/Dest IP` (عنوان الراسل والمرسل إليه)، `TTL` (تاريخ انتهاء صلاحية الطرد لو ماتسلمش بعد عدد معين من المحطات يتعدم!)، `Upper Layer` (ملصق يحدد محتوى الطرد: قابل للكسر `TCP` ولا عادي `UDP`!).',
    howItWorks: [
      '<strong>حقول الصف 1 (32 بت):</strong> `ver` (4 بت — إصدار IP)، `head. len` (4 بت — طول الهيدر)، **`type of service (ToS)`** (8 بت مقسمة: `DiffServ` في البتات `0:5` و `ECN` في البتات `6:7`)، **`total length`** (16 بت — الطول الكلي بالبايت، حد أقصى **`64K bytes`**، والمعتاد **`1500 bytes or less`**).',
      '<strong>حقول الصف 2 (32 بت — للتجزئة والتجميع):</strong> `16-bit identifier` + `flags` (3 بت) + `fragment offset` (13 بت) — تُستخدم في **`Fragmentation / Reassembly`** (والتجميع يتم عند المستقبل فقط!).',
      '<strong>حقول الصف 3 (32 بت):</strong> **`TTL` (Time to Live)** = أقصى عدد قفزات متبقية (ينقص بمقدار 1 عند كل راوتر؛ ولو وصل 0 تُحذف الحزمة ويرسل الراوتر رسالة `ICMP Type 11`)، **`upper layer`** (يحدد بروتوكول النقل `TCP` أو `UDP` عند المستقبل)، و **`header checksum`** (يفحص الهيدر فقط ويتغير في كل راوتر لتغير TTL!).',
      '<strong>حقول الصف 4 و 5 (64 بت):</strong> `32-bit Source IP Address` ثم `32-bit Destination IP Address` (ثم `Options` اختيارية مثل `timestamp` و `record route`، ثم `Payload Data`).'
    ],
    subConcepts: [
      { title: 'الـ 40 بايت Overhead (سلايد 4-43)', text: '`20 bytes of TCP` + `20 bytes of IP` = **`40 bytes`** + `app layer overhead` لكل حزمة `TCP/IP`!' },
      { title: 'مكونات طبقة الشبكة في الإنترنت (سلايد 4-42)', text: 'تضم طبقة الشبكة في كل Host/Router ثلاث ركائز: **(1) `IP Protocol`** (الهيدر والعنونة) + **(2) `Path-Selection / Routing Protocols` (`OSPF`, `BGP`, `SDN`)** لبناء `Forwarding Table` + **(3) `ICMP Protocol`** للإبلاغ عن الأخطاء.' }
    ],
    technicalExample: 'حزمة `IPv4` تبدأ بـ `TTL = 64` وتمر بـ 5 راوترات: كل راوتر يُنقص `TTL` بمقدار 1 (فتصل للمستقبل `TTL = 59`) ويعيد حساب `Header Checksum`؛ وإذا وصلت `TTL = 0` تُسقط الحزمة ويُرسل خطأ `ICMP 11/0`!',
    relatedConcepts: ['ipv4-subnetting-cidr', 'ipv6-tunneling', 'icmp-protocol', 'forwarding'],
    differences: 'هيدر **`IPv4`** طوله 20–60 بايت (متغير بـ Options) وفيه `Header Checksum` و `Fragmentation`؛ أما هيدر **`IPv6`** فثابت **40 بايت** وأُزيلت منه الثلاثة (`No Checksum, No Fragmentation, No Options`)!',
    commonConfusions: [
      '<strong>هل يحتوي هيدر IPv4 على Port Numbers؟</strong> **لا!** الـ Port Numbers موجودة في هيدر طبقة النقل (`TCP/UDP`) فقط!',
      '<strong>الفرق بين حقل Upper Layer و Checksum:</strong> `Upper Layer` يُقرأ عند المستقبل فقط ليمرر الـ Payload لـ TCP أو UDP، بينما `Header Checksum` يُفحص ويُعاد حسابه في **كل راوتر** لأن `TTL` يتغير!'
    ],
    whatToRemember: [
      'إجمالي الـ Overhead لـ TCP+IP = **`40 bytes`** (20B TCP + 20B IP).',
      'أقصى طول لحزمة IPv4 = `64K bytes`، والمعتاد `≤ 1500 bytes`.',
      '`ToS` يحتوي على `DiffServ (0:5)` و `ECN (6:7)`؛ و `TTL` ينقص بـ 1 عند كل راوتر.',
      'حقول التجزئة: `16-bit ID` + `Flags` + `Fragment Offset` (والتجميع عند المستقبل فقط).'
    ]
  },

  // ==================== CH.4 NEW 5 ====================
  {
    id: 'icmp-protocol',
    title: 'ICMP (Internet Control Message Protocol)',
    arTitle: 'بروتوكول رسائل التحكم والأخطاء (ICMP) وجدول Type/Code الكامل',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-42, 4-121',
    slidesCovered: [42, 121],
    scope: 'syllabus',
    verified: true,
    diagramId: 'network-arch',
    shortSummary: 'بروتوكول إبلاغ الأخطاء وتشخيص الشبكة (Ping و Traceroute) الذي يعمل فوق IP مباشرة، والجدول الرسمي الكامل لأرقام Type و Code.',
    definition: '**`ICMP` (`Internet Control Message Protocol`)** هو بروتوكول في طبقة الشبكة يعمل «فوق `IP` مباشرة» (تُحمل رسائله داخل حزم `IP`) وتستخدمه الأجهزة والراوترات لتبادل معلومات مستوى الشبكة: **الإبلاغ عن الأخطاء (`Error Reporting`)** مثل عدم قابلية الوصول أو انتهاء `TTL`، وطلب/رد الصدى (`Echo Request/Reply` المستخدم في **`Ping`**).',
    simpleExplanation: 'تخيّل إنك بعتّ طرد (`IP Datagram`) على شبكة الإنترنت، بس العنوان مش موجود أو الطرد لف كتير وخلص عمره (`TTL = 0`)! هتعرف منين إنه ماوصلش وليه؟ الراوتر بيبعتلك «تقرير خطأ» سريع باستخدام **`ICMP`**! وكمان لما تشغّل أمر **`ping`** عشان تتأكد إن موقع شغال، جهازك بيبعت `ICMP Type 8, Code 0` (`Echo Request`) والسيرفر يرد بـ `ICMP Type 0, Code 0` (`Echo Reply`)!',
    whyNeeded: 'بما أن `IP` نفسه خدمة `Best-Effort` صامتة لا تبلغ عن الأعطال، احتجنا بروتوكولاً مرافقاً يُبلّغ المرسل بالأخطاء ويسمح للمهندسين باختبار الاتصال (`Ping`) وتتبع المسار (`Traceroute`).',
    problemSolved: 'يحل مشكلة «العمى التشخيصي» في طبقة الشبكة عبر توفير تقارير أخطاء دقيقة (`Type + Code`) مرفقة بأول 8 بايت من الحزمة المسببة للخطأ.',
    analogy: '<strong>تشبيه إخطار البريد المرتجع:</strong> لما الجواب يترفض يرجعلك عليه ختم واضح يقول السبب: «الشخص غير موجود (`3/1 Host Unreachable`)» أو «تجاوز مدة التوصيل (`11/0 TTL Expired`)» ومرفق معاه قصاصة من أول 8 بايت من جوابك عشان تعرف أنهي جواب بالظبط!',
    howItWorks: [
      '<strong>موقع ICMP في الطبقات (سلايد 4-121):</strong> يُعد جزءاً من طبقة الشبكة لكنه يُحمَل **فوق `IP`** (داخل `IP Datagram` كـ Payload — بدون `TCP` ولا `UDP`!).',
      '<strong>تركيب رسالة ICMP (سلايد 4-121):</strong> تحتوي على رقم **`Type`** + رقم **`Code`** + **أول 8 بايت من حزمة IP التي سببت الخطأ** (لتمكين المرسل من معرفة أي حزمة وأي بورت تسببا في المشكلة!).',
      '<strong>مجموعة الصدى (`Ping`):</strong> `Type 8, Code 0` = **`Echo Request`** · `Type 0, Code 0` = **`Echo Reply`**.',
      '<strong>مجموعة عدم قابلية الوصول (`Type 3`):</strong> `3/0` Network Unreachable · `3/1` Host Unreachable · `3/2` Protocol Unreachable · `3/3` Port Unreachable · `3/6` Network Unknown · `3/7` Host Unknown.',
      '<strong>بقية الرسائل الرسمية في سلايد 4-121:</strong> `4/0` Source Quench (للتحكم بالازدحام — **غير مستخدم `not used`**) · `9/0` Route Advertisement · `10/0` Router Discovery · **`11/0` TTL Expired** (أساس `Traceroute`!) · `12/0` Bad IP Header.'
    ],
    subConcepts: [
      { title: 'لماذا تُرفق ICMP أول 8 بايت من حزمة IP المسببة للخطأ؟', text: 'لأن أول 8 بايت بعد هيدر الـ IP تحتوي على `Source Port` و `Destination Port` (من هيدر TCP/UDP)، فيعرف الجهاز المرسل أي تطبيق/اتصال بالظبط هو الذي فشل!' },
      { title: 'الجدول الرسمي الكامل لـ ICMP (سلايد 4-121)', text: '`0/0` Echo Reply · `3/0` Dest Net Unreachable · `3/1` Dest Host Unreachable · `3/2` Dest Protocol Unreachable · `3/3` Dest Port Unreachable · `3/6` Dest Net Unknown · `3/7` Dest Host Unknown · `4/0` Source Quench (not used) · `8/0` Echo Request · `9/0` Route Adv · `10/0` Router Discovery · `11/0` TTL Expired · `12/0` Bad IP Header.' }
    ],
    technicalExample: 'عند تشغيل `ping 8.8.8.8`: يرسل جهازك رسالة `ICMP Type 8, Code 0` داخل حزمة `IP`، فيرد خادم جوجل برسالة `ICMP Type 0, Code 0`. وإذا نفد `TTL` في الطريق يرد الراوتر برسالة `ICMP Type 11, Code 0` (`TTL Expired`).',
    relatedConcepts: ['ipv4-datagram-format', 'routing', 'forwarding'],
    differences: '**`IP`** ينقل البيانات الفعلية، بينما **`ICMP`** يعمل **فوق `IP`** للإبلاغ عن الأخطاء والتشخيص فقط ولا ينقل بيانات التطبيقات.',
    commonConfusions: [
      '<strong>عكس أرقام Ping:</strong> الطلب (`Request`) هو **`8 / 0`** والرد (`Reply`) هو **`0 / 0`** (لا تعكسهم!).',
      '<strong>هل يُستخدم `4/0 Source Quench` حالياً؟</strong> لا — السلايد يوضح صراحة أنه **`not used`**.'
    ],
    whatToRemember: [
      '`ICMP` فوق `IP` مباشرةً، وتحمل رسالته: **`Type` + `Code` + أول 8 بايت من حزمة IP المسببة للخطأ**.',
      'أهم الأكواد للامتحان: **`8/0`** (Echo Req / Ping)، **`0/0`** (Echo Reply)، **`3/0..3/7`** (Unreachable/Unknown)، **`4/0`** (Source Quench — not used)، **`11/0`** (TTL Expired)، **`12/0`** (Bad IP Header).'
    ]
  }
];
