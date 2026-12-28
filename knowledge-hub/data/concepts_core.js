/**
 * Core Concept Library — Chapters 1, 2 & 3 (9 Deep 10-Section Concepts)
 * Every entry strictly follows the 10-section pedagogical template requested by the user,
 * grounded in the verified 283 official slides with patient Egyptian Arabic explanations.
 */

export const CONCEPTS_CORE = [
  {
    id: 'packet-switching',
    title: 'Packet Switching & Store-and-Forward',
    arTitle: 'تبديل الحزم والإرسال بالتخزين ثم التمرير',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-26 → 1-32',
    scope: 'syllabus',
    diagramId: 'encapsulation',
    shortSummary: 'تقطيع الرسالة الكبيرة إلى طرود صغيرة (Packets) يمررها كل راوتر بعد استلامها كاملة.',
    definition: 'تقنية في قلب الشبكة (Network Core) يتم فيها تقسيم رسائل التطبيقات إلى حزم صغيرة بطول $L$ بت، تتشارك الروابط ديناميكياً بدون حجز مسبق، ويستلم كل راوتر الحزمة كاملة (Store) قبل إرسالها للرابط التالي (Forward).',
    simpleExplanation: 'تخيّل عايز تنقل عفش بيتك من طنطا للقاهرة: بدل ما تشيل العفش كله حتة واحدة في عربية عملاقة تسد الطريق، بتقسمه لكراتين صغيرة متساوية (<span class="en" dir="ltr">Packets</span>). كل راوتر في الطريق بيستنى لحد ما الكرتونة تدخل عنده كلها من أول بت لآخر بت (<span class="en" dir="ltr">Store</span>)، وبعدين يزُقها على السلك اللي بعده (<span class="en" dir="ltr">Forward</span>). ولو كراتين كتير وصلت في نفس الوقت أسرع من قدرة السلك، بتقف في طابور جوه ذاكرة الراوتر (<span class="en" dir="ltr">Buffer</span>)، ولو الطابور اتملى على آخره الكراتين الجديدة بتترمي وتضيع (<span class="en" dir="ltr">Packet Loss</span>)!',
    whyNeeded: 'الإنترنت عليه مليارات المستخدمين، أغلبهم بيبعت بيانات في «دفعات متقطعة» (تفتح صفحة، تقرأ دقيقة، تضغط رابط). لو حجزنا لكل واحد سلك خاص طول الوقت زي التليفون الأرضي القديم (<span class="en" dir="ltr">Circuit Switching</span>)، أغلب السلك هيفضل فاضي! فـ <span class="en" dir="ltr">Packet Switching</span> يسمح لآلاف المستخدمين يتشاركوا نفس السلك بكفاءة ضخمة.',
    analogy: 'زي **الطرق العامة والعربيات**: كل العربيات بتمشي على نفس الطريق السريع بدون ما حد يحجز حارة باسمه طول اليوم (عكس خط القطر المحجوز بالكامل لرحلة واحدة = <span class="en" dir="ltr">Circuit Switching</span>).',
    howItWorks: [
      'يقسّم المرسل رسالته إلى حزم (<span class="en" dir="ltr">Packets</span>) طول كل حزمة $L$ بت.',
      'يدفع المرسل أول حزمة على رابط سرعته $R$ بت/ثانية بزمن $d_{\\text{trans}} = L / R$.',
      'عند وصول الحزمة للراوتر، ينتظر الراوتر استلام **آخر بت** منها (<span class="en" dir="ltr">Store-and-Forward</span>).',
      'إذا كان رابط الخروج مشغولاً، تقف الحزمة في طابور الذاكرة (<span class="en" dir="ltr">Buffer</span>) — وإذا امتلأ البافر تُحذف الحزمة (<span class="en" dir="ltr">Packet Loss</span>).',
      'يُكرّر ذلك عبر $N$ روابط في المسار ليصبح زمن إرسال حزمة واحدة بدون انتشار $N \\cdot (L/R)$.'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">1-30</span>: حزمة طولها $L = 10\\text{ Kbits}$ على رابط سرعته $R = 100\\text{ Mbps}$ ← زمن إرسال قفزة واحدة $= \\dfrac{10^4}{10^8} = 0.1\\text{ msec}$. عبر 3 روابط متتالية، تأخذ الحزمة الواحدة $3 \\times 0.1 = 0.3\\text{ msec}$.',
    relatedConcepts: ['delay-throughput', 'forwarding', 'routing', 'router-architecture-hol'],
    commonConfusions: [
      '<strong>الخلط بين Packet Switching و Circuit Switching:</strong> الأول بدون حجز مسبق ويقبل الطوابير والفقد؛ الثاني يحجز الموارد مسبقاً عبر <span class="en" dir="ltr">FDM</span> أو <span class="en" dir="ltr">TDM</span>.',
      '<strong>نسيان Store-and-Forward في المسائل متعددة الروابط:</strong> الحزمة لا تبدأ الإرسال على الرابط الثاني قبل وصولها كاملة عند الراوتر الأول.'
    ],
    whatToRemember: [
      'زمن إرسال حزمة واحدة عبر $N$ روابط متماثلة: $N \\cdot \\frac{L}{R}$.',
      'زمن إرسال $P$ حزم متتالية عبر $N$ روابط: $(N + P - 1) \\cdot \\frac{L}{R}$.',
      'سبب <span class="en" dir="ltr">Packet Loss</span> الأساسي: امتلاء ذاكرة الطابور (<span class="en" dir="ltr">Full Buffer</span>) في الراوتر.'
    ]
  },

  {
    id: 'delay-throughput',
    title: 'Nodal Delay & End-to-End Throughput',
    arTitle: 'مصادر التأخير الأربعة ومعدل النقل الفعلي',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-34 → 1-41',
    scope: 'syllabus',
    diagramId: 'network-arch',
    shortSummary: 'الفرق الدقيق بين زمن دفع البتات (L/R) وزمن السفر (d/s) وكيف يحدد أضيق رابط سرعة التحميل.',
    definition: 'يتكون التأخير الكلي عند كل عقدة (<span class="en" dir="ltr">Nodal Delay</span>) من مجموع 4 مكونات: المعالجة ($d_{\\text{proc}}$)، الطابور ($d_{\\text{queue}}$)، الإرسال ($d_{\\text{trans}} = L/R$)، والانتشار ($d_{\\text{prop}} = d/s$). أما الـ <span class="en" dir="ltr">Throughput</span> فهو المعدل الفعلي لوصول البتات للمستقبل ويُحدَّد بأبطأ رابط (<span class="en" dir="ltr">Bottleneck Link</span>).',
    simpleExplanation: 'ليه لما تفتح موقع أو تحمّل ملف بياخد وقت؟ فيه 4 أسباب للتأخير عند كل راوتر: (1) الراوتر بيفحص العنوان (<span class="en" dir="ltr">Processing</span>)، (2) الحزمة بتقف في الطابور لو في زحمة (<span class="en" dir="ltr">Queueing</span>)، (3) وقت دفع البتات على السلك (<span class="en" dir="ltr">Transmission = L/R</span>)، و(4) وقت سفر الإشارة نفسها في السلك (<span class="en" dir="ltr">Propagation = d/s</span>). أما الـ <span class="en" dir="ltr">Throughput</span> فهو ببساطة «سرعة أضيق ماسورة في الطريق كله»!',
    whyNeeded: 'بدون فهم التأخير والـ <span class="en" dir="ltr">Throughput</span> مستحيل تعرف ليه مكالمة صوتية بتقطّع أو ليه تحميل ملف بطيء رغم إن سرعة باقتك عالية — وهما كمان أول مسألتين مضمونتين في المقالي!',
    analogy: '<strong>تشبيه بوابة الكارتة:</strong> عندك موكب من 10 عربيات ($L$) بيعدّي من بوابة كارتة سرعتها $R$ ثم يسافر مسافة $d = 100\\text{ km}$ بسرعة $s$. وقت تعدية العربيات من البوابة هو **$d_{\\text{trans}} = L/R$**، ووقت المشوار على الطريق السريع هو **$d_{\\text{prop}} = d/s$**!',
    howItWorks: [
      'احسب تأخير الإرسال: حوّل حجم الحزمة $L$ إلى **بت** (لو بالبايت اضرب في 8!) ثم اقسم على $R$ بالبت/ثانية: $d_{\\text{trans}} = L / R$.',
      'احسب تأخير الانتشار: حوّل المسافة $d$ إلى **متر** واقسم على سرعة الإشارة $s \\approx 2 \\times 10^8\\text{ m/s}$: $d_{\\text{prop}} = d / s$.',
      'تحقق من كثافة المرور (<span class="en" dir="ltr">Traffic Intensity</span> $= La/R$): قريب من 0 ← طابور صغير؛ يقترب من 1 ← طابور ضخم؛ أكبر من 1 ← طابور لا نهائي وفقد حزم!',
      'لحساب الـ <span class="en" dir="ltr">Throughput</span>: خُذ أصغر سرعة في المسار $\\min(R_s, R_c)$؛ وإذا تشارك $N$ اتصالات رابطاً مشتركاً $R$ تصبح حصة كل اتصال $\\min(R_s, R_c, R/N)$.'
    ],
    technicalExample: 'لو عندك سيرفر وصلته $R_s = 20\\text{ Mbps}$ وعميل وصلته $R_c = 5\\text{ Mbps}$، فإن الـ <span class="en" dir="ltr">Throughput</span> يساوي $\\min(20, 5) = 5\\text{ Mbps}$ (رابط العميل هو الـ <span class="en" dir="ltr">Bottleneck</span>). وإذا تشارك 10 اتصالات رابطاً مشتركاً $R = 100\\text{ Mbps}$، تصبح حصة كل اتصال $\\min(20, 5, 100/10) = 5\\text{ Mbps}$.',
    relatedConcepts: ['packet-switching', 'router-architecture-hol', 'tcp-congestion-control'],
    commonConfusions: [
      '<strong>الخلط بين $d_{\\text{trans}}$ و $d_{\\text{prop}}$:</strong> طول السلك $d$ يؤثر فقط على $d_{\\text{prop}}$؛ وحجم الحزمة $L$ وسرعة الرابط $R$ يؤثران فقط على $d_{\\text{trans}}$.',
      '<strong>نسيان التحويل من Byte إلى Bit:</strong> الحجم بالـ <span class="en" dir="ltr">Bytes</span> والسرعة بالـ <span class="en" dir="ltr">bps</span> ← لازم تضرب البايت في **8** قبل القسمة!'
    ],
    whatToRemember: [
      '$d_{\\text{nodal}} = d_{\\text{proc}} + d_{\\text{queue}} + d_{\\text{trans}} + d_{\\text{prop}}$.',
      '$d_{\\text{trans}} = L/R$ · $d_{\\text{prop}} = d/s$ · زمن تحميل ملف حجمه $F$ بت $= F / \\text{Throughput}$.',
      'عندما $La/R > 1$ ينفجر الطابور إلى $\\infty$ ويحصل فقد للحزم.'
    ]
  },

  {
    id: 'protocol-layering',
    title: 'Protocol Layering & Encapsulation',
    arTitle: 'نظام الطبقات الخمسة والتغليف وموديل OSI',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-43 → 1-51',
    scope: 'syllabus',
    diagramId: 'encapsulation',
    shortSummary: 'تقسيم الشبكة إلى 5 أدوار مستقلة وتغليف البيانات بالهيدرز من الأعلى للأسفل.',
    definition: 'تنظيم وظائف الشبكة المعقدة في 5 طبقات متسلسلة (<span class="en" dir="ltr">Application, Transport, Network, Link, Physical</span>)، كل طبقة تقدم خدمة للطبقة الأعلى منها وتغلف بياناتها بهيدر خاص (<span class="en" dir="ltr">Encapsulation</span>).',
    simpleExplanation: 'الإنترنت فيه كابلات وواي فاي وراوترات ومتصفحات؛ لو كل ده كود واحد متشابك، أي تعديل هيوقع الدنيا! فالمهندسين قسموه لـ **5 أدوار منفصلة**، كل دور مسؤول عن حاجته بس. ولما تبعت رسالة من المتصفح، كل طبقة بتحط الرسالة جوه «ظرف جديد» وتكتب عليه عنوانها (الهيدر) لحد ما تتحول لإشارات على السلك!',
    whyNeeded: 'يعطي فائدتين جوهريتين (سلايد <span class="en" dir="ltr">1-44</span>): (1) **هيكل واضح (`Explicit Structure`)** لفهم ومناقشة مكونات النظام، (2) **النمطية (`Modularization`)** بحيث لو غيّرت كابل النحاس لفايبر أو واي فاي، متصفح الويب فوق لا يحتاج تعديل سطر واحد!',
    analogy: '<strong>تشبيه عرايس ماتريوشكا / شحن طرد بريدي:</strong> إنت تكتب جواب (<span class="en" dir="ltr">Message</span>) ← تحطه في ظرف عليه رقم الشقة (<span class="en" dir="ltr">Segment</span>) ← شركة الشحن تحطه في كرتونة عليها اسم المدينة (<span class="en" dir="ltr">Datagram</span>) ← سواق العربية يحطه في صندوق الشاحنة (<span class="en" dir="ltr">Frame</span>)! وعند المستقبل بنفك الظروف بالعكس.',
    howItWorks: [
      '<strong>Application (5):</strong> ينتج رسالة التطبيق (<span class="en" dir="ltr">Message</span>) مثل طلب <span class="en" dir="ltr">HTTP</span>.',
      '<strong>Transport (4):</strong> يضيف هيدر النقل ($H_t$ فيه أرقام الـ Ports) فتصبح <span class="en" dir="ltr">Segment</span>.',
      '<strong>Network (3):</strong> يضيف هيدر الشبكة ($H_n$ فيه عناوين الـ IP) فتصبح <span class="en" dir="ltr">Datagram</span>.',
      '<strong>Link (2):</strong> يضيف هيدر الربط ($H_l$ فيه عناوين الـ MAC) فتصبح <span class="en" dir="ltr">Frame</span>.',
      '<strong>Physical (1):</strong> يحوّل الإطار إلى نبضات كهربائية أو ضوئية (<span class="en" dir="ltr">Bits</span>) على السلك.'
    ],
    technicalExample: 'الأجهزة لا تنفذ نفس عدد الطبقات: **الجهاز الطرفي (`Host`)** ينفذ الـ **5 طبقات** كاملة؛ **الراوتر (`Router`)** ينفذ **3 طبقات فقط** (`Network, Link, Physical`)؛ **السويتش (`Switch`)** ينفذ **طبقتين فقط** (`Link, Physical`).',
    relatedConcepts: ['sockets-addressing', 'forwarding', 'tcp-reliability', 'ipv4-subnetting-cidr'],
    commonConfusions: [
      '<strong>الفرق بين Internet (5 طبقات) و ISO/OSI (7 طبقات):</strong> نموذج <span class="en" dir="ltr">OSI</span> يزيد طبقتين بين التطبيق والنقل هما <span class="en" dir="ltr">Presentation</span> (التشفير والضغط) و <span class="en" dir="ltr">Session</span> (المزامنة والاستعادة) — وفي الإنترنت يقوم التطبيق بهما عند الحاجة.',
      '<strong>الاعتقاد أن الراوتر يقرأ طبقة التطبيق أو النقل:</strong> الراوتر القياسي يتوقف عند الطبقة الثالثة (<span class="en" dir="ltr">Network Layer</span>).'
    ],
    whatToRemember: [
      'ترتيب التغليف من فوق لتحت: <span class="en" dir="ltr">Message → Segment → Datagram → Frame → Bits</span>.',
      'Host = 5 طبقات · Router = 3 طبقات · Switch = طبقتان.',
      'الطبقتان الإضافيتان في OSI: <span class="en" dir="ltr">Presentation</span> و <span class="en" dir="ltr">Session</span>.'
    ]
  },

  {
    id: 'sockets-addressing',
    title: 'Processes, Sockets & IP + Port Addressing',
    arTitle: 'العمليات والـ Sockets والعنونة بالـ IP ورقم المنفذ',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-4 → 2-14',
    scope: 'syllabus',
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف يجد الإنترنت البرنامج الصحيح على الجهاز عبر الـ Socket و (IP + Port) وكيف يختار التطبيق TCP أو UDP.',
    definition: 'البرنامج الشغال على الجهاز يُسمى <span class="en" dir="ltr">Process</span>، ويتواصل مع الشبكة عبر بوابة برمجية اسمها <span class="en" dir="ltr">Socket</span>. ولتحديد أي برنامج بدقة عبر الإنترنت نحتاج معاً إلى **عنوان IP للجهاز + رقم المنفذ (`Port Number`)**.',
    simpleExplanation: 'جهازك دلوقتي فاتح كروم + واتساب + إيميل في نفس اللحظة، وكلهم على نفس الجهاز بنفس الـ <span class="en" dir="ltr">IP</span>! لو رسالة وصلت لجهازك ومكتوب عليها الـ <span class="en" dir="ltr">IP</span> بس، جهازك هيسأل: «أديها لكروم ولا لواتساب؟» عشان كده لازم رقم تاني اسمه **<span class="en" dir="ltr">Port Number</span>** يحدد البرنامج بالظبط، وكل برنامج عنده «باب» اسمه **<span class="en" dir="ltr">Socket</span>** بيستلم ويبعت منه الرسايل!',
    whyNeeded: 'بدونه لا يمكن تشغيل أكثر من تطبيق شبكي واحد على نفس الكمبيوتر أو السيرفر، ولا يمكن للمبرمج ربط كوده بطبقة النقل داخل نظام التشغيل.',
    analogy: '<strong>تشبيه العمارة والشقة والباب:</strong> عنوان الـ **`IP`** هو عنوان العمارة، ورقم الـ **`Port`** هو رقم الشقة جوه العمارة (مثلاً HTTP شقة 80، SMTP شقة 25)، والـ **`Socket`** هو باب الشقة نفسه اللي بتدخل وتخرج منه الظروف!',
    howItWorks: [
      'يُكتب كود التطبيقات على الأجهزة الطرفية (<span class="en" dir="ltr">End Systems</span>) فقط — سواء في معمارية <span class="en" dir="ltr">Client-Server</span> (سيرفر دائم) أو <span class="en" dir="ltr">P2P</span> (التوسع الذاتي <span class="en" dir="ltr">Self-scalability</span>).',
      'ينشئ كل <span class="en" dir="ltr">Process</span> بوابة <span class="en" dir="ltr">Socket</span> تفصل بين التطبيق (تحكم المبرمج) وطبقة النقل (تحكم نظام التشغيل).',
      'يختار المبرمج طبقة النقل حسب احتياجات التطبيق: **<span class="en" dir="ltr">TCP</span>** للتطبيقات التي لا تقبل فقد حرف (<span class="en" dir="ltr">FTP, SMTP, HTTP</span>)، أو **<span class="en" dir="ltr">UDP</span>** للتطبيقات الحساسة للتأخير وتقبل فقداً بسيطاً (<span class="en" dir="ltr">VoIP, Streaming, Games, DNS</span>).'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">2-9</span>: لإرسال طلب إلى موقع جامعة، نحتاج معاً <span class="en" dir="ltr">IP = 128.119.245.12</span> و <span class="en" dir="ltr">Port = 80</span> (منفذ <span class="en" dir="ltr">HTTP</span>)، وللإيميل <span class="en" dir="ltr">Port = 25</span> (<span class="en" dir="ltr">SMTP</span>).',
    relatedConcepts: ['protocol-layering', 'http-web', 'udp-checksum', 'tcp-reliability'],
    commonConfusions: [
      '<strong>الاعتقاد أن P2P ليس فيها Client و Server:</strong> خطأ! في <span class="en" dir="ltr">P2P</span> كل جهاز يحتوي على <span class="en" dir="ltr">Client process</span> و <span class="en" dir="ltr">Server process</span> معاً!',
      '<strong>الاعتقاد أن TCP يضمن التأخير أو السرعة الدنيا:</strong> <span class="en" dir="ltr">TCP</span> يضمن الموثوقية فقط، ولا يضمن <span class="en" dir="ltr">Timing</span> ولا <span class="en" dir="ltr">Minimum Throughput</span> ولا <span class="en" dir="ltr">Security</span>.'
    ],
    whatToRemember: [
      'تحديد الـ Process يحتاج دائماً: <span class="en" dir="ltr">IP Address + Port Number</span>.',
      'التطبيقات المرنة (<span class="en" dir="ltr">Elastic Apps</span>) تستفيد من أي سرعة متاحة (ملفات، إيميل، ويب).',
      'أهم المنافذ في المنهج: <span class="en" dir="ltr">HTTP: 80</span> · <span class="en" dir="ltr">SMTP: 25</span> · <span class="en" dir="ltr">DHCP: 67/68</span> · <span class="en" dir="ltr">DNS: 53</span>.'
    ]
  },

  {
    id: 'http-web',
    title: 'HTTP, Cookies & Web Caching',
    arTitle: 'بروتوكول الويب HTTP والكوكيز والويب كاش',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-16 → 2-33',
    scope: 'syllabus',
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف يجلب المتصفح صفحات الويب (Non-persistent vs Persistent)، ولماذا نحتاج Cookies و Web Cache.',
    definition: '<span class="en" dir="ltr">HTTP</span> هو بروتوكول طبقة التطبيق للويب، يعمل بنموذج <span class="en" dir="ltr">Client-Server</span> فوق <span class="en" dir="ltr">TCP</span> (منفذ 80) بنمط <span class="en" dir="ltr">Pull</span> وهو **عديم الحالة (`Stateless`)**. وتُستخدم <span class="en" dir="ltr">Cookies</span> لحفظ حالة المستخدم، بينما يُستخدم <span class="en" dir="ltr">Web Cache (Proxy)</span> لتسريع الاستجابة وتقليل الزحمة.',
    simpleExplanation: 'لما تفتح صفحة ويب، الصفحة فيها ملف نصي أساسي (<span class="en" dir="ltr">Base HTML</span>) ومعاه 10 صور. في النظام القديم (<span class="en" dir="ltr">Non-persistent</span>) المتصفح بيفتح خط تليفون جديد لكل صورة ويقفله بعدها (بطيء جداً: $2\\text{RTT}$ لكل ملف!). في النظام الحديث (<span class="en" dir="ltr">Persistent</span>) بيسيب الخط مفتوح ويجيب كل الصور عليه! ولأن السيرفر «نساّي» (<span class="en" dir="ltr">Stateless</span>)، بيديك كارت عضوية اسمه <span class="en" dir="ltr">Cookie</span> عشان يفتكر حسابك وعربة التسوق.',
    whyNeeded: 'يجعل تصفح الويب بسيطاً وقابلاً للتوسع لمليارات المستخدمين دون أن ينهار السيرفر بتعقيد استعادة جلسات منقطعة (سلايد <span class="en" dir="ltr">2-28</span>)، بينما يقلل الكاش التأخير وحمل خط الجامعة/الشركة.',
    analogy: '<strong>الويب كاش (`Proxy`)</strong> عامل زي سوبرماركت صغير تحت بيتك (يشتغل كـ **سيرفر** معاك، وكـ **عميل** مع المصنع الكبير!). و**الكوكيز** زي كارت ولاء الكافيه اللي متصفحك شايله في المحفظة ويبعته أوتوماتيك كل زيارة!',
    howItWorks: [
      '<strong>Non-persistent HTTP (1.0):</strong> كائن واحد فقط لكل اتصال <span class="en" dir="ltr">TCP</span> ← زمن كل ملف $= 2\\text{RTT} + \\text{file transmission time}$.',
      '<strong>Persistent HTTP (1.1):</strong> عدة كائنات عبر نفس اتصال <span class="en" dir="ltr">TCP</span> المفتوح ← حتى $1\\text{RTT}$ لكل الكائنات المرجعية.',
      '<strong>Cookies (4 مكونات):</strong> (1) سطر <span class="en" dir="ltr">Set-Cookie</span> في الرد، (2) ملف الكوكيز بالمتصفح، (3) سطر <span class="en" dir="ltr">Cookie</span> في الطلبات التالية، (4) قاعدة بيانات الموقع.',
      '<strong>Web Cache (3 فوائد):</strong> (1) تقليل زمن الاستجابة، (2) تقليل الزحمة على وصلة المؤسسة، (3) مساعدة مزودي المحتوى الصغار.'
    ],
    technicalExample: 'صفحة ويب فيها 1 <span class="en" dir="ltr">HTML</span> + 10 صور، وزمن $\\text{RTT} = 50\\text{ ms}$ (مع تجاهل زمن الإرسال): في <span class="en" dir="ltr">Non-persistent</span> نحتاج $11 \\times 2 = 22\\text{ RTT} = 1100\\text{ ms}$؛ وفي <span class="en" dir="ltr">Persistent</span> مع <span class="en" dir="ltr">Pipelining</span> نحتاج فقط $3\\text{ RTT} = 150\\text{ ms}$!',
    relatedConcepts: ['sockets-addressing', 'dns-system', 'tcp-reliability'],
    commonConfusions: [
      '<strong>معنى Stateless:</strong> معناها أن السيرفر لا يحتفظ بمعلومات عن طلبات العميل السابقة (كل طلب مستقل)، وليس أنه يستخدم الكوكيز!',
      '<strong>الفرق بين GET و POST:</strong> في <span class="en" dir="ltr">GET</span> البيانات تظهر في الـ URL بعد `?`، أما في <span class="en" dir="ltr">POST</span> فتُرسل داخل جسم الرسالة (<span class="en" dir="ltr">Entity Body</span>).'
    ],
    whatToRemember: [
      'أكواد الرد: <span class="en" dir="ltr">200 OK</span> · <span class="en" dir="ltr">301 Moved Permanently</span> · <span class="en" dir="ltr">400 Bad Request</span> · <span class="en" dir="ltr">404 Not Found</span> · <span class="en" dir="ltr">505 Version Not Supported</span>.',
      '<span class="en" dir="ltr">Web Cache</span> يعمل كـ <span class="en" dir="ltr">Server</span> و <span class="en" dir="ltr">Client</span> معاً.',
      '<span class="en" dir="ltr">HTTP/2</span> يقلل <span class="en" dir="ltr">HOL Blocking</span> بتقسيم الكائنات إلى <span class="en" dir="ltr">Frames</span> متداخلة (جاءت في <span class="en" dir="ltr">Mid 2025</span>).'
    ]
  },

  {
    id: 'dns-system',
    title: 'DNS Hierarchy & Name Resolution',
    arTitle: 'نظام أسماء النطاقات DNS وهرمية السيرفرات',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-43 → 2-52',
    scope: 'syllabus',
    diagramId: 'dns-resolution',
    shortSummary: 'دليل تليفون الإنترنت الموزع الذي يترجم الأسماء إلى عناوين IP عبر 4 مستويات و 4 أنواع سجلات.',
    definition: '<span class="en" dir="ltr">DNS (Domain Name System)</span> هو قاعدة بيانات موزعة وهرمية وبروتوكول طبقة تطبيق يعمل فوق <span class="en" dir="ltr">UDP</span> (منفذ 53) لترجمة أسماء المضيفين (<span class="en" dir="ltr">Hostnames</span>) إلى عناوين <span class="en" dir="ltr">IP</span> وتقديم خدمات الـ Aliasing وتوزيع الحمل.',
    simpleExplanation: 'البشر بيحفظوا أسماء سهلة زي <span class="en" dir="ltr">amazon.com</span>، لكن الراوترات مبتفهمش غير أرقام <span class="en" dir="ltr">IP</span>! فـ <span class="en" dir="ltr">DNS</span> هو «جهات الاتصال» بتاعة الإنترنت. ومينفعش نحط كل أسماء العالم على كمبيوتر واحد (لأنه لو وقع الإنترنت كله يقف)، فوزّعناه على هرم من السيرفرات: المحلي بتاع شركة النت ← الجذر (<span class="en" dir="ltr">Root</span>) ← الامتداد (<span class="en" dir="ltr">TLD</span>) ← سيرفر الموقع نفسه (<span class="en" dir="ltr">Authoritative</span>).',
    whyNeeded: 'بدون <span class="en" dir="ltr">DNS</span> كنت هتضطر تحفظ أرقام IP طويلة لكل موقع تزوره! وتوزيعه الهرمي يحل 4 مشاكل قاتلة في المركزية: نقطة الفشل الوحيدة، حجم الزحمة الهائل، المسافة البعيدة، وصعوبة الصيانة.',
    analogy: 'زي **الاستعلامات في جامعة كبيرة**: تسأل موظف البوابة (<span class="en" dir="ltr">Local DNS</span>) ← لو مش عارف يبعتك لإدارة الجامعة (<span class="en" dir="ltr">Root</span>) ← تقولك روح كلية الهندسة (<span class="en" dir="ltr">TLD: .edu</span>) ← شؤون الطلاب في القسم (<span class="en" dir="ltr">Authoritative</span>) يدّوك رقم مكتب الدكتور بالظبط!',
    howItWorks: [
      'يبعت جهازك الاستعلام أولاً إلى <span class="en" dir="ltr">Local DNS Server</span> (لدى شركة الإنترنت — ولو موجود في الـ <span class="en" dir="ltr">Cache</span> يرد فوراً!).',
      'إذا لم يوجد في الكاش، يسأل <span class="en" dir="ltr">Root DNS</span> (13 سيرفر جذر منطقي تديرها <span class="en" dir="ltr">ICANN</span> مع أمان <span class="en" dir="ltr">DNSSEC</span>).',
      'يرد الـ <span class="en" dir="ltr">Root</span> بعنوان سيرفر الـ <span class="en" dir="ltr">TLD</span> (مثل `.com` أو `.edu` أو `.eg`).',
      'يرد الـ <span class="en" dir="ltr">TLD</span> بعنوان الـ <span class="en" dir="ltr">Authoritative DNS</span> الخاص بالموقع نفسه، وهو الذي يُرجع عنوان الـ <span class="en" dir="ltr">IP</span> النهائي!'
    ],
    technicalExample: 'سجلات الموارد (<span class="en" dir="ltr">Resource Records</span>) تأخذ الشكل `(name, value, type, ttl)`: سجل <span class="en" dir="ltr">A</span> يربط الاسم بالـ IP، سجل <span class="en" dir="ltr">NS</span> يحدد الـ Authoritative server، سجل <span class="en" dir="ltr">CNAME</span> للأسماء المستعارة، وسجل <span class="en" dir="ltr">MX</span> لسيرفر الإيميل.',
    relatedConcepts: ['sockets-addressing', 'http-web', 'udp-checksum', 'dhcp-dora'],
    commonConfusions: [
      '<strong>فخ امتحان الفاينل:</strong> <span class="en" dir="ltr">Address Translation (NAT)</span> **ليست** من خدمات <span class="en" dir="ltr">DNS</span>!',
      '<strong>الفرق بين Iterated و Recursive:</strong> في <span class="en" dir="ltr">Iterated</span> السيرفر يرد عليك باسم السيرفر التالي لتسأله أنت؛ في <span class="en" dir="ltr">Recursive</span> السيرفر يتولى السؤال بالنيابة عنك ويعيد لك الإجابة النهائية.'
    ],
    whatToRemember: [
      'خدمات <span class="en" dir="ltr">DNS</span> الأربعة: ترجمة Hostname↔IP، <span class="en" dir="ltr">Host aliasing (CNAME)</span>، <span class="en" dir="ltr">Mail server aliasing (MX)</span>، وتوزيع الحمل (<span class="en" dir="ltr">Load distribution</span>).',
      'عدد سيرفرات الـ Root المنطقية: **13** تديرها منظمة **<span class="en" dir="ltr">ICANN</span>**.',
      'بروتوكول <span class="en" dir="ltr">DNS</span> يعمل غالباً فوق **<span class="en" dir="ltr">UDP</span>** (منفذ 53).'
    ]
  },

  {
    id: 'udp-checksum',
    title: 'UDP & Internet Checksum',
    arTitle: 'بروتوكول UDP وحساب الـ Checksum',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-9 → 3-20',
    scope: 'syllabus',
    diagramId: 'encapsulation',
    shortSummary: 'بروتوكول النقل السريع الخفيف بدون اتصال (هيدر 8 بايت فقط) وكيف يكشف الأخطاء بالـ 16-bit Checksum.',
    definition: '<span class="en" dir="ltr">UDP (User Datagram Protocol — RFC 768)</span> هو بروتوكول نقل بسيط وعديم الاتصال (<span class="en" dir="ltr">Connectionless, Best-Effort</span>) يضيف الحد الأدنى فوق <span class="en" dir="ltr">IP</span>: رقمي المنفذ (Multiplexing) وفحص الأخطاء الأساسي (<span class="en" dir="ltr">Checksum</span>) بهيدر ثابت طوله **8 بايت فقط**.',
    simpleExplanation: 'لو بتعمل مكالمة فيديو أو بتلعب لعبة أونلاين، يهمك الصوت والصورة يوصلوا **حالاً** — حتى لو فريم صغير ضاع مش مشكلة، لكن لو استنينا إعادة إرسال زي <span class="en" dir="ltr">TCP</span> المكالمة هتقطع وتبوظ! هنا بييجي دور <span class="en" dir="ltr">UDP</span>: بيبعت الرسالة فوراً بدون سلامات ولا استئذان ولا انتظار، بهيدر صغير جداً (8 بايت بس!).',
    whyNeeded: 'يوفر 4 مزايا لا يقدمها <span class="en" dir="ltr">TCP</span> (سلايد <span class="en" dir="ltr">3-10</span>): (1) لا يوجد تأخير مصافحة (<span class="en" dir="ltr">No Handshaking</span>)، (2) بسيط بدون حفظ حالة اتصال، (3) هيدر صغير جداً (8B مقابل 20B+)، (4) لا يوجد تحكم ازدحام يخنق التطبيقات الحية.',
    analogy: 'زي **إرسال جواب عادي في صندوق البريد** (بدون مسجّل بعلم الوصول): رخيص وسريع جداً، بس مفيش ضمان إنه ميتأخرش أو ميضيعش!',
    howItWorks: [
      'يتكون هيدر <span class="en" dir="ltr">UDP</span> من 4 حقول × 16 بت = **8 بايت**: <span class="en" dir="ltr">Source Port</span> · <span class="en" dir="ltr">Dest Port</span> · <span class="en" dir="ltr">Length</span> (شاملاً الهيدر) · <span class="en" dir="ltr">Checksum</span>.',
      '<strong>حساب الـ Checksum (3 خطوات):</strong> (1) قسّم البيانات لكتل 16-bit واجمعها بالثنائي، (2) لو ظهر <span class="en" dir="ltr">Carry</span> أقصى اليسار انقله واجمعه على أقصى اليمين (<span class="en" dir="ltr">Wraparound</span>)، (3) اقلب كل 0 إلى 1 وكل 1 إلى 0 (<span class="en" dir="ltr">1\'s Complement</span>).',
      'عند المستقبل: يعيد الحساب؛ إذا اختلف ← يوجد خطأ مؤكد! إذا تساوى ← لا يوجد خطأ ظاهر (لكن حمايته ضعيفة <span class="en" dir="ltr">Weak Protection</span>).'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">3-18</span>: جمع `11100110 01100110` + `11010101 01010101` يعطي `(1) 10111011 10111011` ← بعد <span class="en" dir="ltr">Wraparound</span> يصبح `10111011 10111100` ← بعد القلب (`1\'s Complement`) يصبح **`01000100 01000011`**!',
    relatedConcepts: ['sockets-addressing', 'tcp-reliability', 'dns-system', 'dhcp-dora'],
    commonConfusions: [
      '<strong>لماذا Checksum حماية ضعيفة (سلايد 3-19)؟</strong> لو انقلب بت `0→1` في رقم وانقلب بت آخر في نفس العمود `1→0` في رقم آخر، يبقى المجموع ثابتاً ولا يُكتشف الخطأ!',
      '<strong>هل UDP لا يُستخدم أبداً لتطبيقات موثوقة؟</strong> يمكن للتطبيق بناء الموثوقية فوق <span class="en" dir="ltr">UDP</span> في طبقة التطبيق (مثل <span class="en" dir="ltr">HTTP/3</span>).'
    ],
    whatToRemember: [
      'أشهر تطبيقات <span class="en" dir="ltr">UDP</span>: <span class="en" dir="ltr">Streaming Multimedia, DNS, SNMP, DHCP, TFTP, HTTP/3</span>.',
      'حجم هيدر <span class="en" dir="ltr">UDP</span> = **8 بايت** (4 حقول × 16 بت).',
      'خطوات الـ Checksum: جمع ← <span class="en" dir="ltr">Wraparound</span> ← <span class="en" dir="ltr">1\'s Complement</span>.'
    ]
  },

  {
    id: 'tcp-reliability',
    title: 'TCP Reliability, Seq/ACK, 3-Way Handshake & Flow Control',
    arTitle: 'موثوقية TCP وأرقام Seq/ACK والمصافحة الثلاثية و Flow Control',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-22 → 3-49',
    scope: 'syllabus',
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف يضمن TCP وصول كل بايت بالترتيب بدون فقد عبر Seq/ACK و Fast Retransmit، ويفتح الاتصال بـ 3-Way Handshake، ويحمي المستقبل بـ rwnd.',
    definition: '<span class="en" dir="ltr">TCP</span> هو بروتوكول نقل موثوق، موجه بالاتصال (<span class="en" dir="ltr">Connection-Oriented</span>)، ثنائي الاتجاه (<span class="en" dir="ltr">Full-Duplex</span>)، ومن نقطة لنقطة (<span class="en" dir="ltr">Point-to-Point</span>)، يقدم تيار بايتات مرتباً مع تحكم بالتدفق (<span class="en" dir="ltr">Flow Control</span>) وتحكم بالازدحام.',
    simpleExplanation: 'طبقة الشبكة (<span class="en" dir="ltr">IP</span>) ممكن تضيّع حزم أو توصلها متلخبطة؛ فـ <span class="en" dir="ltr">TCP</span> هو «الضامن»! بيعمل 4 حاجات ذكية جداً: (1) قبل ما يبعت بيانات بيعمل **مصافحة ثلاثية (`3-Way Handshake`)** يتفق فيها مع الطرف التاني، (2) بيرقّم **كل بايت** برقم (`Seq#`) والمستقبل يرد برقم **أول بايت ناقص** (`Cumulative ACK#`)، (3) لو استلم `3 Duplicate ACKs` يعيد الإرسال فوراً (**`Fast Retransmit`**) من غير ما يستنى المنبّه، (4) المستقبل بيبعتله مساحته الفاضية في **`rwnd`** عشان ذاكرته متطفحش (**`Flow Control`**)!',
    whyNeeded: 'تطبيقات مثل تحميل الملفات والبنوك والويب والإيميل تنهار تماماً لو ضاع منها بايت واحد أو تبدّل ترتيبه — و <span class="en" dir="ltr">TCP</span> يعزل المبرمج عن كل مشاكل الشبكة غير الموثوقة.',
    analogy: '<strong>تشبيه صفحات الكتاب وإطعام الطفل:</strong> `Seq#` هو رقم أول صفحة في الظرف، و`ACK#` هو «ابعتلي من أول الصفحة الناقصة دي!». أما `Flow Control` فزي إنك بتأكّل طفل بالمعلقة: مبتديلوش المعلقة الجاية إلا لما يقولك عندي مكان فاضي (`rwnd`)!',
    howItWorks: [
      '<strong>المصافحة الثلاثية (`3-Way Handshake`):</strong> (1) العميل يرسل `SYN=1, Seq=x` ← (2) السيرفر يرد `SYN=1, Seq=y, ACK=1, ACKnum=x+1` ← (3) العميل يرد `ACK=1, ACKnum=y+1` (يمكن أن تحمل بيانات!). والإغلاق يكون برفع علم `FIN=1`.',
      '<strong>الترقيم التراكمي (`Seq/ACK`):</strong> إذا أُرسلت سيجمنت 20 بايت تبدأ من `Seq=90`، فالتالية تبدأ من `Seq=110`. ولو ضاعت الأولى ووصلت الثانية، يرد المستقبل دائماً بـ `ACK=90` (أول بايت ناقص!).',
      '<strong>إعادة الإرسال:</strong> عند المرسل منبّه واحد (`Single Timer`) يتابع أقدم سيجمنت غير مؤكد؛ وعند استلام **3 Duplicate ACKs** يحدث **`Fast Retransmit`** فوراً قبل الـ `Timeout`.',
      '<strong>حماية المستقبل (`Flow Control`):</strong> يعلن المستقبل عن المساحة الحرة في `RcvBuffer` (افتراضياً 4096B) داخل حقل `rwnd` (16 بت) في الهيدر.'
    ],
    technicalExample: 'من هيدر <span class="en" dir="ltr">TCP</span> (مسألة الـ Binary Dump): الحد الأدنى للهيدر 20 بايت (`HLEN = 0101 = 5 → 5×4`) والحد الأقصى 60 بايت (`HLEN = 1111 = 15 → 15×4`). والأعلام الستة بالترتيب: `URG, ACK, PSH, RST, SYN, FIN`.',
    relatedConcepts: ['udp-checksum', 'tcp-congestion-control', 'sockets-addressing', 'protocol-layering'],
    commonConfusions: [
      '<strong>الخلط بين Flow Control و Congestion Control:</strong> الـ <span class="en" dir="ltr">Flow Control</span> يحمي **ذاكرة المستقبل** عبر `rwnd`؛ أما <span class="en" dir="ltr">Congestion Control</span> فيحمي **راوترات الشبكة** عبر `cwnd`!',
      '<strong>الاعتقاد أن SYN=1 رقم يزداد:</strong> `SYN` و `ACK` مجرد «لمبات / Flags» قيمتها 0 أو 1 فقط — الذي يزداد هو `x+1` و `y+1` في `ACKnum`.'
    ],
    whatToRemember: [
      '`HLEN` يُضرب دائماً في **4 بايت** (20B إلى 60B).',
      '<span class="en" dir="ltr">Delayed ACK</span> ينتظر حتى **500 ms** (`RFC 5681`).',
      '<span class="en" dir="ltr">Fast Retransmit</span> يشتغل عند **3 Duplicate ACKs** (4 ACKs متطابقة إجمالاً).'
    ]
  },

  {
    id: 'tcp-congestion-control',
    title: 'TCP Congestion Control (AIMD, Slow Start, Reno vs Tahoe)',
    arTitle: 'التحكم في ازدحام الشبكة في TCP',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-51 → 3-57',
    scope: 'syllabus',
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف يضبط TCP سرعة إرساله (cwnd) لتجنب اختناق الشبكة عبر Slow Start و Congestion Avoidance، والفرق بين Reno و Tahoe.',
    definition: 'آلية موزعة يتحكم فيها المرسل بمعدل إرساله ($\\text{Rate} \\approx \\text{cwnd}/\\text{RTT}$) باستخدام نافذة الازدحام (<span class="en" dir="ltr">cwnd</span>) وعتبة <span class="en" dir="ltr">ssthresh</span> لمنع إغراق راوترات الشبكة بالبيانات.',
    simpleExplanation: 'تخيّل سواق بيسوق على طريق سريع ميعرفش هو زحمة ولا فاضي! يبدأ ببطء بحزمة واحدة (`cwnd = 1`) ويضاعف سرعته كل جولة (`1 → 2 → 4 → 8 → 16` = **`Slow Start`**) لحد ما يوصل لخط الأمان (**`ssthresh`**). بعد خط الأمان يهدّي اللعب ويزود `+1` بس كل جولة (**`Congestion Avoidance`**). ولو حزمة ضاعت (علامة زحمة!): ينزّل خط الأمان للنص (`cwnd/2`)؛ لو مطب خفيف (`3 Dup ACKs` في `Reno`) ينزل للنص بس ويكمل `+1`، ولو حادثة كبيرة (`Timeout`) يقع لـ `1` ويبدأ يضاعف من الصفر!',
    whyNeeded: 'لو كل مرسلي الإنترنت بعتوا بأقصى سرعتهم في نفس اللحظة، كل الراوترات هتتملي وتدخل الشبكة في «انهيار ازدحام» (<span class="en" dir="ltr">Congestion Collapse</span>) ومفيش بيانات هتوصل!',
    analogy: '<strong>تشبيه أسنان المنشار (`Sawtooth`):</strong> بتزود سرعتك شوية شوية (`Additive Increase`) عشان تختبر الطريق، وأول ما يحصل زحمة بتكسر السرعة للنص فجأة (`Multiplicative Decrease`) — فيطلع شكل أسنان المنشار!',
    howItWorks: [
      '<strong>Slow Start (SS):</strong> يبدأ `cwnd = 1 MSS` ويتضاعف كل RTT (`+1 MSS` لكل ACK يصل) حتى يصل `cwnd >= ssthresh` (مع عدم تجاوز `ssthresh` عند الوصول إليه).',
      '<strong>Congestion Avoidance (CA / AI):</strong> يزداد `cwnd` بمقدار `+1 MSS` فقط كل RTT (نمو خطي هادئ).',
      '<strong>عند Timeout (في Tahoe و Reno):</strong> `ssthresh = floor(cwnd / 2)`، و `cwnd = 1 MSS` ← عودة إلى `Slow Start`.',
      '<strong>عند 3 Duplicate ACKs:</strong> في **`TCP Reno`**: `ssthresh = floor(cwnd / 2)` و `cwnd = ssthresh` ← يكمل في `CA (+1)`. أما في **`TCP Tahoe`** القديم: يقع أيضاً إلى `cwnd = 1 MSS`!'
    ],
    technicalExample: 'من سلايد <span class="en" dir="ltr">3-57</span>: عند `ssthresh = 16` ينمو `cwnd` أُسياً `1, 2, 4, 8, 16` ثم خطياً `17, 18, 19, 20`. إذا حدث `Timeout` عند `20` ← `ssthresh = 10` و `cwnd = 1` ← ثم `1, 2, 4, 8, 10` (يقف عند السقف 10!) ثم `11, 12`. وإذا حدث `3 Dup ACKs` عند `12` في `Reno` ← ينزل إلى `6` ويكمل `7, 8`.',
    relatedConcepts: ['tcp-reliability', 'delay-throughput', 'router-architecture-hol'],
    commonConfusions: [
      '<strong>مضاعفة تتجاوز ssthresh:</strong> لو `cwnd = 8` و `ssthresh = 10`، الجولة التالية تقف عند **10** (وليس 16!).',
      '<strong>الفترة الأفقية في رسمة امتحان د. تهاني (`t4-t5`, `t7-t8`, `t9-t10`):</strong> هي فترة انتظار الـ `Timeout` وتُحسب ضمن نفس المرحلة التي قبلها حتى لحظة السقوط.'
    ],
    whatToRemember: [
      'معدل إرسال TCP التقريبي: $\\text{Rate} \\approx \\dfrac{\\text{cwnd}}{\\text{RTT}}$.',
      'في `Reno`: `Timeout → 1` · `3 Dup ACKs → cwnd / 2`. في `Tahoe`: الاثنان → `1`.',
      'عند قسمة رقم فردي على 2 نأخذ الجزء الصحيح `floor(cwnd / 2)` (مثل `29/2 → 14`).'
    ]
  }
];
