/**
 * Protocol Encyclopedia (14 Full Protocol Pages — all 13 required fields each)
 * + 6 Deep Protocol Comparisons explaining WHY they differ (not shallow word tables!)
 * Grounded strictly in Dr. Tahani's 4 Official Chapters (283 Slides).
 */

export const PROTOCOLS = [
  {
    id: 'ospf',
    name: 'OSPF',
    fullName: 'Open Shortest Path First',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-109 → 5-111',
    scope: 'syllabus',
    layer: 'Network Layer (Layer 3 — Control Plane)',
    transportRel: 'يعمل مباشرة فوق IP (بدون استخدام TCP أو UDP!)',
    port: 'لا يوجد (مباشر فوق IP — Protocol #89)',
    routingAlgorithm: 'Link-State (خوارزمية Dijkstra)',
    definition: 'بروتوكول توجيه مفتوح (`Open` / عام متاح في RFC) يعمل داخل النظام المستقل الواحد (`Intra-AS`) ويستخدم خوارزمية `Link-State (Dijkstra)` لحساب أقصر مسار بين جميع راوترات الشبكة.',
    purpose: 'بناء جداول التمرير (`Forwarding Tables`) بأعلى أداء وأسرع تقارب داخل الشبكات الداخلية المتوسطة والكبيرة (مثل شركات الاتصالات والجامعات).',
    whereItWorks: 'يعمل داخل النظام المستقل الواحد (`Intra-AS`) — وفي الشبكات الضخمة يُقسّم هرمياً (`Hierarchical OSPF`) إلى مناطق محلية (`Local Areas`) وعمود فقري (`Backbone Area`) تربط بينها راوترات حدود المناطق (`Area Border Routers — ABRs`).',
    howItWorks: 'كل راوتر يبث إعلانات حالة الروابط (`Link-State Advertisements — LSAs`) إلى جميع راوترات منطقته مباشرةً فوق `IP` عند تغيّر أي وصلة (أو دورياً كل 30 دقيقة)، فيمتلك كل راوتر خريطة كاملة للمنطقة ويشغّل خوارزمية `Dijkstra` لبناء شجرة أقصر مسار وجدول التمرير.',
    advantages: [
      '<strong>أمان مدمج (`Security`):</strong> جميع رسائل OSPF مُوثّقة (`Authenticated`) لمنع التسلل والتلاعب الخبيث.',
      '<strong>مسارات متساوية التكلفة (`Equal-cost paths`):</strong> يسمح بتوزيع الحمل على أكثر من مسار بنفس التكلفة (عكس RIP).',
      '<strong>توسّع هرمي (`Hierarchical OSPF`):</strong> تقسيم المناطق يقلل حجم الـ LSAs والذاكرة في الشبكات الضخمة.',
      'تقارب سريع ولا يعاني من مشكلة `Count-to-Infinity`.'
    ],
    limitations: [
      'أكثر تعقيداً في الإعداد واستهلاك المعالج والذاكرة من `RIP` (تعقيد حسابي ورسائل $O(n^2)$).',
      'يصلح فقط للتوجيه الداخلي (`Intra-AS`) ولا يدير السياسات التجارية بين الشركات المختلفة.'
    ],
    relatedProtocols: ['rip', 'eigrp', 'isis', 'bgp', 'ip'],
    relatedConcepts: ['link-state-dijkstra', 'intra-as-routing', 'routing', 'forwarding-table'],
    practicalExamples: 'شبكة جامعة كبرى مقسمة إلى 3 مناطق (`Area 1` للكليات العلمية، `Area 2` للكليات النظرية، و `Backbone Area 0` في المركز): راوترات `Area 1` تتبادل LSAs داخلها فقط، وراوتر `ABR` يلخّص المسارات للعمود الفقري!'
  },
  {
    id: 'bgp',
    name: 'BGP',
    fullName: 'Border Gateway Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-113 → 5-119',
    scope: 'syllabus',
    layer: 'Network Layer Control Plane (يعمل فوق الطبقة الرابعة TCP)',
    transportRel: 'يعمل فوق اتصال TCP شبه دائم (Semi-permanent TCP connection)',
    port: 'TCP Port 179 (مرجعي في المنهج: يعمل فوق TCP)',
    routingAlgorithm: 'Path-Vector (متجه المسار — يعتمد على السياسات Policy)',
    definition: 'البروتوكول القياسي العالمي الوحيد للتوجيه بين الأنظمة المستقلة (`Inter-AS Routing`) — ويُلقّب في الكتاب بـ «الغراء الذي يمسك الإنترنت ببعضه (`the glue that holds the Internet together`)».',
    purpose: 'تمكين كل نظام مستقل (`AS`) من معرفة كيف يصل إلى كل الشبكات الفرعية في باقي العالم عبر `eBGP`، ونشر تلك المعلومات داخلياً عبر `iBGP`، وتحديد المسارات وفق السياسات التجارية.',
    whereItWorks: 'بين راوترات البوابة (`Gateway Routers`) على حدود الشركات ومزودي الخدمة (`eBGP`)، وداخل كل `AS` لتوزيع الأخبار الخارجية للراوترات الداخلية (`iBGP`).',
    howItWorks: 'تتبادل أزواج الراوترات (`BGP Peers`) إعلانات مسارات (`Prefix + Attributes`) عبر اتصال `TCP`؛ وأهم صفتين هما `AS-PATH` (قائمة الـ ASes التي مر بها المسار لمنع الدوران) و `NEXT-HOP` (عنوان البوابة التالية). وعند تعدد البوابات تُستخدم السياسات ثم `AS-PATH` الأقصر ثم `Hot-Potato Routing`.',
    advantages: [
      'يسمح لكل شركة بتطبيق **سياسات تجارية (`Policy`)** كاملة (منع تمرير ترافيك مجاني لمنافسين).',
      'قابل للتوسع على مستوى الإنترنت العالمي كله.',
      'يمنع حلقات الدوران (`Routing Loops`) تلقائياً بفحص `AS-PATH`.'
    ],
    limitations: [
      'لا يضمن دائماً أقصر مسار جغرافي أو أسرع تأخير لأن السياسة تسبق الأداء.',
      'أخطاء الإعداد في BGP قد تسبب انقطاعات واسعة على مستوى الإنترنت.'
    ],
    relatedProtocols: ['ospf', 'tcp', 'ip'],
    relatedConcepts: ['inter-as-routing', 'autonomous-system', 'hot-potato-routing', 'routing'],
    practicalExamples: 'مزود إنترنت محلي (`AS1`) يتصل بمزودين دوليين (`AS2` و `AS3`): يتعلم عبر `eBGP` الوصول إلى خوادم جوجل، ثم يبلغ كل راوتراته الداخلية عبر `iBGP`، فتختار كل منطقة أقرب بوابة خروج عبر `Hot-Potato Routing`.'
  },
  {
    id: 'rip',
    name: 'RIP',
    fullName: 'Routing Information Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 5-109',
    scope: 'syllabus',
    layer: 'Network Layer Control Plane (رسائله فوق UDP)',
    transportRel: 'يتبادل جداول المسافات عبر UDP (سلايد 5-109: يرسل الإعلانات كل 30 ثانية)',
    port: 'UDP Port 520 (سياق إضافي)',
    routingAlgorithm: 'Distance-Vector (معادلة Bellman-Ford — مقياس القفزات Hop Count)',
    definition: 'من أقدم وأبسط بروتوكولات التوجيه الداخلي (`Intra-AS`)، يعتمد على خوارزمية `Distance-Vector` وتبادل جداول المسافات مع الجيران المباشرين كل 30 ثانية.',
    purpose: 'توفير توجيه داخلي سهل وبسيط الإعداد في الشبكات الصغيرة.',
    whereItWorks: 'داخل الأنظمة المستقلة الصغيرة (`Intra-AS`).',
    howItWorks: 'يرسل كل راوتر جدول مسافاته لجيرانه المباشرين كل **30 ثانية** (مقياس التكلفة هو عدد القفزات)، ويحدث كل جار جدوله بمعادلة `Bellman-Ford`.',
    advantages: [
      'بسيط جداً وخفيف على المعالج والذاكرة.',
      'سهل التهيئة في الشبكات الصغيرة.'
    ],
    limitations: [
      'لا يتوسع للشبكات الكبيرة (حد أقصى 15 قفزة؛ 16 تعني غير قابل للوصول).',
      'تقارب بطيء ومعرّض لمشكلة `Count-to-Infinity` عند تعطل الروابط.'
    ],
    relatedProtocols: ['ospf', 'eigrp', 'isis', 'udp'],
    relatedConcepts: ['distance-vector-bellman-ford', 'intra-as-routing', 'routing'],
    practicalExamples: 'مكتب صغير يحتوي على 4 راوترات فقط يريد توجيهاً تلقائياً بدون تعقيد تقسيم مناطق OSPF.'
  },
  {
    id: 'eigrp',
    name: 'EIGRP',
    fullName: 'Enhanced Interior Gateway Routing Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 5-109',
    scope: 'syllabus',
    layer: 'Network Layer (Layer 3 — Control Plane)',
    transportRel: 'يعمل فوق IP مباشرة (تطوير من Cisco على IGRP)',
    port: 'لا يوجد (مباشر فوق IP)',
    routingAlgorithm: 'Distance-Vector متطور (Advanced DV)',
    definition: 'بروتوكول توجيه داخلي (`Intra-AS`) طوّرته شركة Cisco كنسخة متطورة من `IGRP` يعتمد على أصل `Distance-Vector` مع تحسينات في سرعة التقارب ومنع الدوران.',
    purpose: 'توفير توجيه داخلي سريع التقارب في شبكات المؤسسات (خصوصاً بيئات Cisco).',
    whereItWorks: 'داخل النظام المستقل الواحد (`Intra-AS`).',
    howItWorks: 'يعتمد على تبادل تحديثات جزئية عند التغيير بدلاً من إرسال الجدول كاملاً كل 30 ثانية، مع الاحتفاظ بمسار احتياطي جاهز لتسريع الاستعادة.',
    advantages: [
      'تقارب أسرع بكثير من RIP واستهلاك أقل للـ Bandwidth.',
      'يدعم مقاييس متعددة (عرض النطاق والتأخير) وليس القفزات فقط.'
    ],
    limitations: [
      'كان لفترة طويلة مملوكاً لشركة Cisco فقط (`Proprietary`)، بخلاف `OSPF` المفتوح القياسي عالمياً.'
    ],
    relatedProtocols: ['ospf', 'rip', 'isis'],
    relatedConcepts: ['intra-as-routing', 'distance-vector-bellman-ford'],
    practicalExamples: 'شبكة شركة تعتمد بالكامل على راوترات Cisco وتريد توجيهاً داخلياً سريع الاستجابة.'
  },
  {
    id: 'isis',
    name: 'IS-IS',
    fullName: 'Intermediate System to Intermediate System',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 5-109',
    scope: 'syllabus',
    layer: 'Network Layer (Control Plane)',
    transportRel: 'معيار ISO (يعمل مباشرة فوق طبقة الربط Link Layer — سياق إضافي)',
    port: 'لا يوجد',
    routingAlgorithm: 'Link-State (خوارزمية Dijkstra — مشابه جداً لـ OSPF)',
    definition: 'بروتوكول توجيه داخلي (`Intra-AS`) من عائلة `Link-State` صممته منظمة `ISO` ويعمل بنفس المبدأ الأساسي لبروتوكول `OSPF` (تشغيل `Dijkstra` على خريطة كاملة).',
    purpose: 'التوجيه الداخلي السريع والمرن في الشبكات الضخمة ومزودي خدمة الإنترنت (`ISPs`).',
    whereItWorks: 'داخل الأنظمة المستقلة الكبرى (`Intra-AS`) خاصة في شبكات الـ Backbone لمزودي الخدمة.',
    howItWorks: 'يتبادل الراوترات معلومات حالة الروابط لبناء قاعدة بيانات طوبولوجيا كاملة ثم يحسب كل راوتر أقصر المسارات عبر خوارزمية `Dijkstra`.',
    advantages: [
      'قابلية توسع عالية جداً ومرونة في دعم IPv4 و IPv6 معاً.',
      'تقارب سريع مثل OSPF.'
    ],
    limitations: [
      'أقل شيوعاً في شبكات المؤسسات الصغيرة مقارنة بـ OSPF.'
    ],
    relatedProtocols: ['ospf', 'rip', 'eigrp', 'bgp'],
    relatedConcepts: ['intra-as-routing', 'link-state-dijkstra'],
    practicalExamples: 'يُذكر في سلايد `5-109` وسؤال الفاينل كأحد أشهر بروتوكولات `Intra-AS` الأربعة إلى جانب `RIP` و `OSPF` و `EIGRP`.'
  },
  {
    id: 'tcp',
    name: 'TCP',
    fullName: 'Transmission Control Protocol',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-32 → 3-57',
    scope: 'syllabus',
    layer: 'Transport Layer (Layer 4)',
    transportRel: 'يعمل فوق IP ويخدم تطبيقات مثل HTTP, SMTP, FTP, Telnet, BGP',
    port: 'يستخدم أرقام منافذ 16-bit (Source & Dest Port)',
    routingAlgorithm: 'لا يوجد (طبقة نقل End-to-End على الأجهزة الطرفية فقط)',
    definition: 'بروتوكول نقل موثوق، موجه بالاتصال (`Connection-Oriented`)، ثنائي الاتجاه (`Full-Duplex`)، من نقطة لنقطة (`Point-to-Point`)، يوفر تيار بايتات مرتباً مع `Flow Control` و `Congestion Control`.',
    purpose: 'تقديم قناة نقل بيانات مضمونة 100% بدون فقد أو تكرار أو خلل في الترتيب فوق شبكة IP غير الموثوقة.',
    whereItWorks: 'على الأجهزة الطرفية (`End Systems`) فقط — لا يعمل في راوترات قلب الشبكة.',
    howItWorks: 'يفتح الاتصال بـ `3-Way Handshake (SYN/SYN-ACK/ACK)`، يرقّم كل بايت بـ `Seq#` ويؤكده تراكمياً بـ `ACK#`، يعيد الإرسال عند `Timeout` أو `3 Duplicate ACKs (Fast Retransmit)`، ويضبط سرعته بـ `rwnd` (لحماية المستقبل) و `cwnd` (لحماية الشبكة عبر Slow Start و AIMD).',
    advantages: [
      'موثوقية تامة وترتيب مضمون لكل بايت.',
      'حماية مدمجة لذاكرة المستقبل (`Flow Control`) وللشبكة (`Congestion Control`).'
    ],
    limitations: [
      'لا يضمن زمن تأخير محدد (`Timing`) ولا حد أدنى للسرعة (`Throughput`) ولا تشفير مدمج.',
      'تأخير إضافي بسبب المصافحة وهيدر أكبر (20 إلى 60 بايت).'
    ],
    relatedProtocols: ['udp', 'http', 'smtp', 'bgp', 'ip'],
    relatedConcepts: ['tcp-reliability', 'tcp-congestion-control', 'sockets-addressing'],
    practicalExamples: 'تحميل ملف عبر FTP أو فتح صفحة ويب عبر HTTP/1.1 أو جلسة Telnet (سلايد `3-35`) أو تبادل جداول BGP.'
  },
  {
    id: 'udp',
    name: 'UDP',
    fullName: 'User Datagram Protocol (RFC 768)',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-9 → 3-20',
    scope: 'syllabus',
    layer: 'Transport Layer (Layer 4)',
    transportRel: 'يعمل فوق IP مباشرة بهيدر 8 بايت فقط؛ يخدم DNS, DHCP, SNMP, VoIP, HTTP/3',
    port: 'يستخدم أرقام منافذ 16-bit (Source & Dest Port)',
    routingAlgorithm: 'لا يوجد (طبقة نقل End-to-End)',
    definition: 'بروتوكول نقل بسيط عديم الاتصال (`Connectionless, Best-Effort`) لا يقدم موثوقية ولا مصافحة ولا تحكم في الازدحام.',
    purpose: 'توفير أسرع وأخف نقل ممكن للتطبيقات الحساسة للوقت أو الطلبات القصيرة السريعة.',
    whereItWorks: 'على الأجهزة الطرفية (`End Systems`) فقط.',
    howItWorks: 'يغلف رسالة التطبيق بهيدر 8 بايت فقط (`Src Port, Dest Port, Length, Checksum`) ويدفعها مباشرة لطبقة IP بدون إعداد اتصال مسبق.',
    advantages: [
      'لا يوجد تأخير مصافحة (`No Handshaking`).',
      'هيدر صغير جداً (**8 بايت** فقط) وبسيط بدون حفظ حالة اتصال.',
      'لا يوجد `Congestion Control` يبطّئ البث المباشر والمكالمات.'
    ],
    limitations: [
      'غير موثوق: الحزم قد تضيع أو تصل خارج الترتيب.',
      'حماية الـ `Checksum` ضعيفة أمام انقلاب بتّين متعاكسين في نفس العمود.'
    ],
    relatedProtocols: ['tcp', 'dns', 'dhcp', 'ip'],
    relatedConcepts: ['udp-checksum', 'sockets-addressing', 'dns-system'],
    practicalExamples: 'استعلام `DNS` السريع (طلب واحد ورد واحد)، مكالمات `VoIP` والبث المباشر، وحصول موبايلك على IP عبر `DHCP`.'
  },
  {
    id: 'ip',
    name: 'IP (IPv4 / IPv6)',
    fullName: 'Internet Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-42 → 4-70',
    scope: 'syllabus',
    layer: 'Network Layer (Layer 3 — Data Plane)',
    transportRel: 'يحمل داخل حمولته (Payload) سيجمنتات TCP أو UDP أو رسائل ICMP و OSPF',
    port: 'لا يوجد! (فخ امتحان: هيدر IP لا يحتوي أبداً على Port Numbers)',
    routingAlgorithm: 'يستخدم جداول التمرير المبنية من OSPF / RIP / BGP',
    definition: 'البروتوكول الأساسي لطبقة الشبكة الذي يحدد صيغة الـ `Datagram` والعنونة العالمية (`32-bit` في IPv4 و `128-bit` في IPv6) واتفاقيات تمرير الحزم بنموذج `Best-Effort`.',
    purpose: 'توصيل الحزم من جهاز مضيف إلى جهاز مضيف آخر (`Host-to-Host`) عبر شبكة من الشبكات.',
    whereItWorks: 'في **كل** Host و **كل** Router متصل بالإنترنت.',
    howItWorks: 'يضيف هيدر IP (`20B` في IPv4 أو `40B` ثابت في IPv6) يحتوي على عنواني المصدر والوجهة و `TTL / Hop Limit`؛ ويوجّه كل راوتر الحزمة بناءً على **عنوان الوجهة (`Destination IP`)**.',
    advantages: [
      'بساطة نموذج `Best-Effort` سمحت بنمو الإنترنت عالمياً فوق أي تقنية ربط (Ethernet, WiFi, Fiber, 5G).'
    ],
    limitations: [
      'لا يضمن الوصول ولا الترتيب ولا عدم الفقد؛ و IPv4 يعاني من نفاد العناوين (لذا ظهر NAT و IPv6).'
    ],
    relatedProtocols: ['icmp', 'dhcp', 'ospf', 'tcp', 'udp'],
    relatedConcepts: ['ipv4-subnetting-cidr', 'ipv6-tunneling', 'forwarding', 'nat-translation'],
    practicalExamples: 'كل رسالة واتساب أو صفحة ويب تسافر عبر الإنترنت داخل حزم `IPv4` أو `IPv6` وتنقص قيمة `TTL` بواحد عند كل راوتر.'
  },
  {
    id: 'icmp',
    name: 'ICMP',
    fullName: 'Internet Control Message Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 4-121',
    scope: 'syllabus',
    layer: 'Network Layer (Layer 3 — فوق IP مباشرة)',
    transportRel: 'تُحمل رسائله مباشرةً داخل IP Datagrams (بدون TCP أو UDP)',
    port: 'لا يوجد (يستخدم Type و Code بدلاً من Ports)',
    routingAlgorithm: 'لا يوجد (بروتوكول تشخيص وإبلاغ أخطاء)',
    definition: 'بروتوكول تستخدمه الأجهزة والراوترات للتبليغ عن الأخطاء والتشخيص على مستوى طبقة الشبكة (مثل `Ping` و `TTL Expired`).',
    purpose: 'إبلاغ المرسل عندما تفشل حزمة IP في الوصول (شبكة/جهاز/بورت غير متاح أو انتهاء `TTL`) واختبار الاتصال.',
    whereItWorks: 'في جميع الأجهزة الطرفية (`Hosts`) والراوترات (`Routers`).',
    howItWorks: 'تحتوي رسالة ICMP على رقم `Type` ورقم `Code` بالإضافة إلى **هيدر وأول 8 بايت** من حزمة الـ IP التي سببت الخطأ حتى يعرف المرسل أي تطبيق تأثر!',
    advantages: [
      'أداة تشخيص لا غنى عنها لمهندسي الشبكات (`Ping` و `Traceroute`).'
    ],
    limitations: [
      'لا يصحّح الأخطاء ولا يضمن وصول رسائل الخطأ نفسها (لأنه فوق IP Best-Effort).'
    ],
    relatedProtocols: ['ip', 'ospf'],
    relatedConcepts: ['ipv4-subnetting-cidr', 'routing'],
    practicalExamples: 'جدول سلايد `4-121`: `Type 8 / Code 0` = `Echo Request (Ping)` · `Type 0 / Code 0` = `Echo Reply` · `Type 3 / Code 0–3` = `Destination Unreachable` · `Type 11 / Code 0` = `TTL Expired` · `Type 12 / Code 0` = `Bad IP Header`.'
  },
  {
    id: 'dhcp',
    name: 'DHCP',
    fullName: 'Dynamic Host Configuration Protocol',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-51 → 4-56',
    scope: 'syllabus',
    layer: 'Application Layer Service supporting Network Layer (Ch.4)',
    transportRel: 'يعمل فوق UDP',
    port: 'Server: UDP 67 · Client: UDP 68',
    routingAlgorithm: 'لا يوجد',
    definition: 'بروتوكول تهيئة تلقائي يمنح الأجهزة المنضمة حديثاً للشبكة عنوان IP مؤقت وإعدادات الاتصال الأساسية عبر 4 رسائل (`DORA`).',
    purpose: 'تجنب الإعداد اليدوي للعناوين وإعادة استخدام الـ IPs للأجهزة المتنقلة (`Plug-and-Play`).',
    whereItWorks: 'داخل الشبكة المحلية (عادةً مدمج داخل راوتر البيت أو سيرفر الجامعة).',
    howItWorks: 'يرسل العميل `Discover (Broadcast)` ← يرد السيرفر بـ `Offer` ← يطلب العميل `Request` ← يؤكد السيرفر بـ `ACK` شاملاً `IP + Subnet Mask + First-hop Router + DNS Server`.',
    advantages: ['إعداد فوري وتلقائي كامل بدون تدخل المستخدم.'],
    limitations: ['العنوان مؤقت (Lease) وقد يتغير، وبدون سيرفر DHCP متاح لن يحصل الجهاز على عنوان تلقائي.'],
    relatedProtocols: ['udp', 'ip', 'dns'],
    relatedConcepts: ['dhcp-dora', 'ipv4-subnetting-cidr', 'nat-translation'],
    practicalExamples: 'اتصال موبايلك بواي فاي الكلية وحصوله تلقائياً على `223.1.2.4` لمدة `3600s` (سلايد `4-54`).'
  },
  {
    id: 'http',
    name: 'HTTP',
    fullName: 'HyperText Transfer Protocol',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-16 → 2-33',
    scope: 'syllabus',
    layer: 'Application Layer (Layer 5)',
    transportRel: 'يعمل فوق TCP (في HTTP/1.0, 1.1, 2) وفوق UDP (في HTTP/3)',
    port: 'TCP Port 80 (و HTTPS على 443)',
    routingAlgorithm: 'لا يوجد',
    definition: 'بروتوكول الويب الذي ينظم رسائل الطلب والرد بين المتصفح (`Client`) وسيرفر الويب (`Server`) بنمط `Pull` وهو `Stateless`.',
    purpose: 'جلب صفحات `HTML` والصور والملفات وإرسال بيانات النماذج عبر الويب.',
    whereItWorks: 'على الأجهزة الطرفية فقط (المتصفح وسيرفرات الويب والبروكسي/الكاش).',
    howItWorks: 'يرسل المتصفح طلب ASCII (`GET, POST, HEAD, PUT`) ويستقبل رداً بكود حالة (`200, 301, 400, 404, 505`) إما عبر `Non-persistent` (ملف لكل TCP) أو `Persistent` (عدة ملفات على TCP واحد).',
    advantages: ['بسيط وقابل للتوسع (Stateless) ويدعم التخزين المؤقت (`Web Cache`) والكوكيز.'],
    limitations: ['عديم الحالة بطبيعته (يحتاج Cookies للجلسات) و HTTP/1.1 يعاني من `HOL Blocking` الذي يعالجه HTTP/2 و HTTP/3.'],
    relatedProtocols: ['tcp', 'dns', 'smtp'],
    relatedConcepts: ['http-web', 'sockets-addressing'],
    practicalExamples: 'عند فتح موقع جامعة يرسل المتصفح `GET /index.html HTTP/1.1` ويرد السيرفر `200 OK` مع ملف الصفحة.'
  },
  {
    id: 'dns',
    name: 'DNS',
    fullName: 'Domain Name System',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-43 → 2-52',
    scope: 'syllabus',
    layer: 'Application Layer (Layer 5)',
    transportRel: 'يعمل فوق UDP (وممكن TCP لنقل مناطق كبيرة)',
    port: 'UDP Port 53',
    routingAlgorithm: 'لا يوجد (قاعدة بيانات هرمية موزعة)',
    definition: 'دليل الأسماء الموزع للإنترنت الذي يحول أسماء النطاقات (`Hostnames`) إلى عناوين `IP` عبر هرمية `Root → TLD → Authoritative`.',
    purpose: 'ترجمة الأسماء لـ IP، الأسماء المستعارة (`CNAME / MX`)، وتوزيع الحمل (`Load Distribution`).',
    whereItWorks: 'خوادم موزعة حول العالم (13 خادم Root منطقي تديرها ICANN + TLD + Authoritative + Local ISP DNS).',
    howItWorks: 'يستعلم العميل من `Local DNS` الذي يتواصل إما بـ `Iterated` أو `Recursive` مع `Root` ثم `TLD` ثم `Authoritative` ويعيد سجل المورد (`A, NS, CNAME, MX`) مع `TTL` للتخزين المؤقت.',
    advantages: ['موزع بلا نقطة فشل وحيدة وسريع جداً بفضل الـ Caching.'],
    limitations: ['الكاش قد يحتفظ ببيانات قديمة لفترة مؤقتة حتى انتهاء `TTL`، ويحتاج `DNSSEC` للأمان.'],
    relatedProtocols: ['udp', 'http', 'smtp', 'dhcp'],
    relatedConcepts: ['dns-system', 'sockets-addressing'],
    practicalExamples: 'قبل أن يفتح المتصفح `amazon.com`، يستعلم من DNS للحصول على سجل `type=A` الذي يعيد عنوان الـ IP الحقيقي للسيرفر.'
  },
  {
    id: 'smtp',
    name: 'SMTP',
    fullName: 'Simple Mail Transfer Protocol (RFC 5321)',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-35 → 2-41',
    scope: 'syllabus',
    layer: 'Application Layer (Layer 5)',
    transportRel: 'يعمل فوق TCP (اتصال Persistent)',
    port: 'TCP Port 25',
    routingAlgorithm: 'لا يوجد',
    definition: 'بروتوكول دفع (`Push`) لنقل رسائل البريد الإلكتروني بين عميل المرسل وسيرفره، وبين سيرفر بريد المرسل وسيرفر بريد المستقبل.',
    purpose: 'نقل الإيميلات بموثوقية عبر الإنترنت باستخدام نصوص `7-bit ASCII`.',
    whereItWorks: 'بين `Alice UA → Alice Mail Server` وبين `Alice Mail Server → Bob Mail Server` (وليس لقراءة Bob من صندوقه!).',
    howItWorks: 'يمر بـ 3 مراحل (Handshaking → Transfer of messages → Closure)، يجمع المرفقات في رسالة `Multipart` واحدة، ويُنهي جسم الرسالة بسطر فيه نقطة واحدة `CRLF.CRLF`.',
    advantages: ['موثوق فوق TCP ويدعم إرسال عدة رسائل في اتصال Persistent واحد.'],
    limitations: ['محدود بـ `7-bit ASCII` (فيضطر لتحويل الصور والمرفقات لنص) ولا يُستخدم لاسترجاع البريد من الصندوق.'],
    relatedProtocols: ['imap', 'tcp', 'http', 'dns'],
    relatedConcepts: ['http-web', 'dns-system'],
    practicalExamples: 'في سيناريو `Alice → Bob` (سلايد `2-38` والفاينل): تُستخدم `SMTP` في الخطوتين (2) و (4) فقط، بينما يقرأ `Bob` بريده بـ `IMAP` أو `HTTP`!'
  },
  {
    id: 'imap',
    name: 'IMAP',
    fullName: 'Internet Mail Access Protocol (RFC 3501)',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slide 2-41',
    scope: 'syllabus',
    layer: 'Application Layer (Layer 5)',
    transportRel: 'يعمل فوق TCP',
    port: 'TCP Port 143 (سياق إضافي)',
    routingAlgorithm: 'لا يوجد',
    definition: 'بروتوكول استرجاع (`Mail Access / Pull`) يسمح للمستقبل بقراءة وتنظيم رسائل البريد الإلكتروني المحفوظة في صندوقه (`Mailbox`) على سيرفر البريد.',
    purpose: 'سحب وإدارة الإيميلات من سيرفر البريد الخاص بالمستقبل ومزامنة المجلدات عبر أجهزته.',
    whereItWorks: 'الخطوة الأخيرة فقط في رحلة الإيميل: بين `Bob\'s Mail Server` و `Bob\'s User Agent`!',
    howItWorks: 'يتصل تطبيق البريد بسيرفر المستقبل عبر TCP ويحتفظ بالرسائل منظمة في مجلدات على السيرفر مع إمكانية قراءتها من عدة أجهزة.',
    advantages: ['يحفظ حالة المستخدم والمجلدات على السيرفر (مثالي لمن يقرأ إيميله من الموبايل واللابتوب معاً).'],
    limitations: ['فخ شائع: لا يُستخدم أبداً لنقل البريد بين سيرفر المرسل وسيرفر المستقبل (تلك مهمة SMTP فقط!).'],
    relatedProtocols: ['smtp', 'http', 'tcp'],
    relatedConcepts: ['http-web', 'sockets-addressing'],
    practicalExamples: 'في سؤال `MidCS3rd`: عبارة «تُستخدم IMAP و POP بين سيرفر المرسل وسيرفر المستقبل» إجابتها **False** لأنها تُستخدم فقط بين سيرفر المستقبل وتطبيق المستقبل!'
  }
];

export const PROTOCOL_COMPARISONS = [
  {
    id: 'tcp-vs-udp',
    title: 'TCP vs. UDP',
    arTitle: 'الموثوقية المنظّمة مقابل السرعة الخفيفة',
    chapter: 'Ch.3',
    slideRef: 'Ch.2 (2-13, 2-14) & Ch.3 (3-7 → 3-57)',
    whyTheyDiffer: 'لأن تطبيقات الإنترنت منقسمة لنوعين متناقضين في الأولوية: تطبيقات **تنهار لو ضاع حرف واحد** (ملفات، ويب، إيميل ← تحتاج **`TCP`** حتى لو تأخرت قليلاً)، وتطبيقات **تنهار لو تأخرت ثانية واحدة** وتتحمل ضياع فريم صغير (مكالمات صوتية، بث مباشر، ألعاب، واستعلامات `DNS` ← تحتاج **`UDP`** الخفيف بلا مصافحة ولا انتظار!).',
    columns: ['وجه المقارنة', 'TCP', 'UDP'],
    rows: [
      ['نوع الاتصال', 'موجه بالاتصال (`Connection-Oriented` عبر 3-Way Handshake)', 'عديم الاتصال (`Connectionless` — إرسال فوري بدون مصافحة)'],
      ['الموثوقية والترتيب', 'مضمون 100% (Seq/ACK + إعادة إرسال)', 'غير مضمون (`Best-Effort` — قد يضيع أو يتلخبط)'],
      ['حجم الهيدر', '20 بايت (حد أدنى) حتى 60 بايت (مع Options)', '8 بايت ثابتة فقط!'],
      ['Flow & Congestion Control', 'موجودان (`rwnd` لحماية المستقبل + `cwnd` لحماية الشبكة)', 'غير موجودين (يبعت بالسرعة اللي عايزها فوراً)'],
      ['أشهر التطبيقات', '`HTTP/1.1`, `SMTP`, `FTP`, `Telnet`, `IMAP`, `BGP`', '`DNS`, `DHCP`, `SNMP`, `TFTP`, `VoIP/Streaming`, `HTTP/3`']
    ],
    relatedIds: ['tcp', 'udp']
  },
  {
    id: 'intra-protocols',
    title: 'RIP vs. OSPF vs. EIGRP vs. IS-IS',
    arTitle: 'مقارنة بروتوكولات التوجيه الداخلي الأربعة (Intra-AS)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-109 → 5-111',
    whyTheyDiffer: 'كلهم يعملون **داخل نفس النظام المستقل (`Intra-AS`)** ويستهدفون **الأداء**، لكنهم اختلفوا تاريخياً بسبب **حجم الشبكة ونوع الخوارزمية**: فالشبكات الصغيرة اكتفت ببساطة `Distance-Vector` (`RIP`)، بينما الشبكات الضخمة ومزودو الخدمة احتاجوا سرعة تقارب وتوسّع `Link-State / Dijkstra` (`OSPF` و `IS-IS`) أو حلول Cisco (`EIGRP`).',
    columns: ['البروتوكول', 'نوع الخوارزمية', 'آلية النقل والميزة الأبرز', 'مناسب لأي شبكة؟'],
    rows: [
      ['RIP', '`Distance-Vector` (Bellman-Ford)', 'يبادل جداول المسافات مع الجيران كل **30 ثانية** (يقيس بعدد القفزات).', 'شبكات داخلية صغيرة وبسيطة فقط.'],
      ['OSPF', '`Link-State` (Dijkstra)', 'مفتوح قياسي (`Open`)، يعمل **مباشرة فوق IP**، موثّق أمنياً، ويدعم **`Hierarchical OSPF`**.', 'الأشهر للشبكات المتوسطة والكبيرة والجامعات.'],
      ['EIGRP', '`Distance-Vector` متطور', 'تطوير من Cisco على `IGRP` بتقارب سريع وتحديثات جزئية.', 'شبكات المؤسسات المعتمدة على أجهزة Cisco.'],
      ['IS-IS', '`Link-State` (Dijkstra)', 'معيار منظمة `ISO`، شبيه جداً بـ `OSPF` ومرن جداً.', 'الشبكات الضخمة جداً ومزودو خدمة الإنترنت (`ISPs`).']
    ],
    relatedIds: ['rip', 'ospf', 'eigrp', 'isis']
  },
  {
    id: 'intra-vs-inter',
    title: 'Intra-AS vs. Inter-AS Routing',
    arTitle: 'التوجيه داخل الشبكة الواحدة مقابل التوجيه بين الشركات',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-105 → 5-119',
    whyTheyDiffer: 'داخل شركتك (`Intra-AS`) كل الراوترات ملكك ولا يوجد صراع مصالح، فكل همك هو **الأداء (`Performance`)** وأقصر مسار. أما بين شركات ودول مختلفة (`Inter-AS`) فالأولوية القصوى هي **السياسة والعقود (`Policy`)** و**قابلية التوسع (`Scale`)** (ممنوع كشف خريطتك الداخلية وممنوع تمرير ترافيك لمنافسين مجاناً!).',
    columns: ['وجه المقارنة', 'Intra-AS Routing (IGP)', 'Inter-AS Routing (EGP)'],
    rows: [
      ['النطاق', 'داخل نفس النظام المستقل (`Same AS`)', 'بين أنظمة مستقلة مختلفة (`Between ASes`)'],
      ['الأولوية الأولى', '**الأداء (`Performance`)** (أقل تكلفة/تأخير)', '**السياسة (`Policy`)** والعقود التجارية ثم التوسع (`Scale`)'],
      ['البروتوكولات', '`OSPF`, `RIP`, `EIGRP`, `IS-IS` (كل AS حر في اختياره)', '**`BGP`** فقط (بروتوكول واحد موحّد للإنترنت كله!)'],
      ['تكاملها في الجدول', 'يحدد أسرع مسار داخلي حتى بوابة الخروج', 'يحدد أي بوابة خروج توصلنا للشبكة الخارجية المطلوبة']
    ],
    relatedIds: ['ospf', 'bgp']
  },
  {
    id: 'ebgp-vs-ibgp',
    title: 'eBGP vs. iBGP',
    arTitle: 'الفرق بين BGP الخارجي والداخلي',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-113 → 5-115',
    whyTheyDiffer: 'لأن راوترات البوابة (`Gateway Routers`) فقط هي المتصلة بالشركات الأخرى، فتحتاج وسيلة لتستلم الأخبار من الجيران في الـ ASes الأخرى (**`eBGP`**) ثم وسيلة لنشر تلك الأخبار الخارجية لكل الراوترات الداخلية جوه نفس شركتها (**`iBGP`**) حتى تعرف كل راوتر كيف تصل للعالم الخارجي!',
    columns: ['وجه المقارنة', 'eBGP (External BGP)', 'iBGP (Internal BGP)'],
    rows: [
      ['أين يعمل؟', 'بين راوترات البوابة في **ASes مختلفة**', 'بين الراوترات **داخل نفس الـ AS**'],
      ['وظيفته الأساسية', 'الحصول على معلومات الوصول للشبكات الفرعية (`Subnet reachability`) من الأنظمة المجاورة', 'نشر (`Propagate`) معلومات الوصول الخارجية لكل الراوترات الداخلية داخل نفس الـ AS'],
      ['مين بيشغّله؟', 'راوترات البوابة (`Gateway Routers`) فقط', 'راوترات البوابة + الراوترات الداخلية معاً']
    ],
    relatedIds: ['bgp', 'ospf']
  },
  {
    id: 'dv-vs-ls-vs-pv',
    title: 'Distance Vector vs. Link State vs. Path Vector',
    arTitle: 'المقارنة الكبرى بين عائلات خوارزميات التوجيه الثلاث',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-76 → 5-116 (خاصة سلايد 5-103)',
    whyTheyDiffer: 'الاختلاف الجوهري هو **«ماذا يعرف كل راوتر؟»**: في `Link-State` يعرف **الخريطة كلها** (دقيق وسريع لكنه لا يتسع لكوكب الأرض)، وفي `Distance-Vector` يعرف **مسافات جيرانه فقط** (بسيط لكنه يقع في `Count-to-Infinity` و `Black-holing`)، وفي `Path-Vector` (`BGP`) يعلن عن **قائمة الـ ASes الكاملة (`AS-PATH`)** فيمنع الدوران ويطبق السياسات على نطاق الإنترنت العالمي!',
    columns: ['المعيار', 'Link-State (LS)', 'Distance-Vector (DV)', 'Path-Vector (PV)'],
    rows: [
      ['المعرفة المتاحة', 'خريطة الشبكة كاملة (`Global Topology`)', 'الجيران المباشرون فقط (`Decentralized`)', 'مسار الأنظمة المستقلة الكامل (`AS-PATH`)'],
      ['الخوارزمية / البروتوكول', '`Dijkstra` ← **`OSPF` / `IS-IS`**', '`Bellman-Ford` ← **`RIP` / `EIGRP`**', 'سياسات + مسار ← **`BGP`**'],
      ['تعقيد الرسائل', '$O(nE)$ أو $O(n^2)$ (بث للجميع)', 'تبادل مع الجيران فقط', 'إعلانات عبر `TCP` عند التغيير'],
      ['المشكلة الشهيرة', 'تذبذبات (`Oscillations`) لو التكلفة مرتبطة بالزحمة', '`Count-to-Infinity` (أخبار سيئة بطيئة) + `Black-holing`', 'أخطاء السياسات أو تسريب المسارات (`Route Leaks`)'],
      ['المتانة عند عطل راوتر', 'أعلى: كل راوتر يحسب جدوله بنفسه', 'أضعف: راوتر كاذب يسبب `Black-holing` للشبكة كلها', 'فحص `AS-PATH` يمنع الدوران فوراً']
    ],
    relatedIds: ['ospf', 'rip', 'bgp']
  },
  {
    id: 'forwarding-vs-routing',
    title: 'Forwarding vs. Routing',
    arTitle: 'التمرير المحلي مقابل التوجيه الشامل (أهم مقارنة في المنهج)',
    chapter: 'Ch.4',
    slideRef: 'Ch.1 (1-27 → 1-29) & Ch.4 (4-3 → 4-6)',
    whyTheyDiffer: 'لأن الراوتر يواجه مهمتين بسرعتين مختلفتين بمليون مرة: مهمّة **التخطيط الذكي** للمسارات عبر الشبكة كلها (تحتاج سوفتوير ومعالجات وتستغرق مللي ثوانٍ ← **`Routing`**)، ومهمة **تعدية ملايين الحزم في الثانية** من مدخل لمخرج (تحتاج هاردوير فائق السرعة بالنانوثانية ← **`Forwarding`**)! ففصلناهما بمستويين (`Control Plane` و `Data Plane`) يربطهما الـ **`Forwarding Table`**.',
    columns: ['وجه المقارنة', 'Forwarding (التمرير)', 'Routing (التوجيه)'],
    rows: [
      ['المستوى (`Plane`)', '**`Data Plane`**', '**`Control Plane`**'],
      ['النطاق', '**محلي (`Local`)** داخل راوتر واحد (`Input → Output`)', '**شامل (`Global / Network-wide`)** من المصدر إلى الوجهة'],
      ['السرعة والتنفيذ', 'بالنانوثانية (`Nanoseconds`) في الهاردوير (`TCAM`)', 'بالمللي ثانية (`Milliseconds`) في السوفتوير'],
      ['العلاقة بجدول التمرير', '**يقرأ ويستخدم** `Forwarding Table`', '**يحسب ويبني** `Forwarding Table`'],
      ['التشبيه اليومي', 'تعدية تقاطع/صينية واحدة للمخرج الصح', 'تخطيط مسار الرحلة كلها على Google Maps']
    ],
    relatedIds: ['ip', 'ospf', 'bgp']
  }
];

export const PROTOCOL_MAP = new Map(PROTOCOLS.map(p => [p.id, p]));
export function getProtocol(id) { return PROTOCOL_MAP.get(id) || null; }
