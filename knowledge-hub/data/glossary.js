/**
 * Comprehensive Bilingual Glossary (45 Terms — Arabic & English Instant Search)
 * Every entry gives: English Term, Arabic Meaning, Patient Explanation, Real Example & Related Links.
 */

export const GLOSSARY = [
  {
    term: 'Next Hop',
    ar: 'القفزة التالية',
    chapter: 'Ch.4',
    explanation: 'الراوتر أو واجهة الخروج المباشرة التي سيرسل إليها الراوتر الحالي الحزمة في الخطوة التالية نحو وجهتها (جدول التمرير لا يحفظ المسار كله، بل يحفظ الـ Next Hop فقط!).',
    example: 'إذا كان أقصر مسار هو `u → x → y → z`، فإن الـ `Next Hop` من `u` إلى `z` هو `x` (الرابط `(u, x)`).',
    related: [{ type: 'concept', id: 'forwarding-table', label: 'Forwarding Table' }, { type: 'concept', id: 'inter-as-routing', label: 'BGP NEXT-HOP' }]
  },
  {
    term: 'Forwarding',
    ar: 'التمرير المحلي',
    chapter: 'Ch.4',
    explanation: 'وظيفة محلية داخل راوتر واحد (في الـ Data Plane بالنانوثانية) تنقل الحزمة من بوابة الدخول إلى بوابة الخروج المناسبة حسب جدول التمرير.',
    example: 'حزمة تدخل من Port 0 فيقرأ الراوتر عنوان وجهتها ويدفعها فوراً إلى Port 2.',
    related: [{ type: 'concept', id: 'forwarding', label: 'Forwarding' }, { type: 'concept', id: 'routing', label: 'Routing' }]
  },
  {
    term: 'Routing',
    ar: 'التوجيه (تخطيط المسارات)',
    chapter: 'Ch.4',
    explanation: 'وظيفة شاملة على مستوى الشبكة كلها (في الـ Control Plane) تحدد المسار الكامل من المصدر للوجهة وتبني جداول التمرير.',
    example: 'تشغيل خوارزمية Dijkstra عبر OSPF لحساب أقصر مسار لكل راوترات الجامعة.',
    related: [{ type: 'concept', id: 'routing', label: 'Routing' }, { type: 'concept', id: 'link-state-dijkstra', label: 'Dijkstra' }]
  },
  {
    term: 'Forwarding Table',
    ar: 'جدول التمرير',
    chapter: 'Ch.4',
    explanation: 'الجدول المخزّن داخل الراوتر والذي يربط بين بادئة عنوان الوجهة (Destination Prefix) وبوابة الخروج (Outgoing Interface).',
    example: 'الصف `223.1.1.0/24 → Interface 0` يوجّه أي حزمة لتلك الشبكة نحو البوابة 0.',
    related: [{ type: 'concept', id: 'forwarding-table', label: 'Forwarding Table' }, { type: 'concept', id: 'longest-prefix-matching', label: 'Longest Prefix Matching' }]
  },
  {
    term: 'Longest Prefix Matching (LPM)',
    ar: 'مطابقة أطول بادئة',
    chapter: 'Ch.4',
    explanation: 'عندما يطابق عنوان IP الوجهة أكثر من صف في جدول التمرير، يختار الراوتر الصف الذي يطابق أكبر عدد من البتات من اليسار (الأدق).',
    example: 'العنوان يطابق صفاً بـ 21 بت وصفاً آخر بـ 24 بت ← يختار الراوتر صف الـ 24 بت!',
    related: [{ type: 'concept', id: 'longest-prefix-matching', label: 'LPM & TCAM' }]
  },
  {
    term: 'TCAM',
    ar: 'ذاكرة البحث الفوري (Ternary Content Addressable Memory)',
    chapter: 'Ch.4',
    explanation: 'ذاكرة هاردوير متخصصة في الراوترات تبحث في مليون صف وتستخرج أطول بادئة مطابقة في نبضة ساعة واحدة (One clock cycle).',
    example: 'راوترات Cisco Catalyst تخزن ~1 مليون صف توجيه داخل TCAM لسرعة تمرير فائقة.',
    related: [{ type: 'concept', id: 'longest-prefix-matching', label: 'LPM & TCAM' }]
  },
  {
    term: 'Data Plane',
    ar: 'مستوى البيانات',
    chapter: 'Ch.4',
    explanation: 'الجزء المحلي داخل كل راوتر المسؤول عن تمرير الحزم فعلياً من المدخل للمخرج بسرعة النانوثانية في الهاردوير.',
    example: 'بوابات الدخول والـ Switch Fabric وجدول التمرير المحلي.',
    related: [{ type: 'concept', id: 'forwarding', label: 'Forwarding' }]
  },
  {
    term: 'Control Plane',
    ar: 'مستوى التحكم',
    chapter: 'Ch.4',
    explanation: 'العقل المخطط على مستوى الشبكة كلها الذي يحسب المسارات ويبني جداول التمرير (إما عبر Per-Router أو SDN Remote Controller).',
    example: 'تشغيل بروتوكولات OSPF و BGP أو وحدة تحكم SDN المركزية.',
    related: [{ type: 'concept', id: 'routing', label: 'Routing' }]
  },
  {
    term: 'SDN (Software-Defined Networking)',
    ar: 'الشبكات المعرَّفة بالبرمجيات',
    chapter: 'Ch.4',
    explanation: 'معمارية حديثة يفصل فيها الـ Control Plane داخل وحدة تحكم مركزية بعيدة (`Remote Controller`) تحسب جداول التمرير وتثبتها في كل راوتر.',
    example: 'بدل ما كل راوتر يحسب جدوله بنفسه، السيرفر المركزي يحسب الخريطة كلها ويبعت الجداول لوكلاء التحكم (CAs).',
    related: [{ type: 'concept', id: 'routing', label: 'Routing' }]
  },
  {
    term: 'Switch Fabric',
    ar: 'نسيج التبديل الداخلي للراوتر',
    chapter: 'Ch.4',
    explanation: 'القضبان الداخلية في قلب الراوتر التي تنقل الحزم من بوابات الدخول إلى بوابات الخروج؛ ولها 3 أنواع: Memory، Bus، Crossbar.',
    example: 'الـ Crossbar يسمح بنقل عدة حزم بالتوازي في نفس اللحظة بشرط اختلاف مخارجها.',
    related: [{ type: 'concept', id: 'router-architecture-hol', label: 'Router Architecture' }]
  },
  {
    term: 'HOL Blocking (Head-of-the-Line)',
    ar: 'حجب مقدمة الطابور',
    chapter: 'Ch.4',
    explanation: 'مشكلة تحدث في Input Port Queueing عندما تقف أول حزمة في الطابور منتظرة مخرجاً مشغولاً فتحبس الحزمة التي خلفها رغم أن مخرجها فارغ تماماً!',
    example: 'الحزمة الحمراء في المقدمة تنتظر Output 1 المشغول، فتحبس الحزمة الخضراء خلفها رغم أن Output 2 فارغ.',
    related: [{ type: 'concept', id: 'router-architecture-hol', label: 'Router Architecture' }]
  },
  {
    term: 'WFQ (Weighted Fair Queuing)',
    ar: 'الجدولة العادلة الموزونة',
    chapter: 'Ch.4',
    explanation: 'سياسة جدولة عند بوابة الخروج تعطي كل فئة ترافيك حصة مضمونة وموزونة من سرعة الرابط بالتناوب.',
    example: 'إعطاء فئة الفيديو وزن 50% والويب 30% والتحميل 20% من سرعة الرابط.',
    related: [{ type: 'concept', id: 'router-architecture-hol', label: 'Router Scheduling' }]
  },
  {
    term: 'Subnet',
    ar: 'شبكة فرعية',
    chapter: 'Ch.4',
    explanation: 'مجموعة واجهات أجهزة متصلة ببعضها فيزيائياً وتستطيع الوصول لبعضها مباشرةً بدون المرور عبر راوتر في النص.',
    example: 'الأجهزة `223.1.1.1` و `.2` و `.3` تشكل معاً الشبكة الفرعية `223.1.1.0/24`.',
    related: [{ type: 'concept', id: 'ipv4-subnetting-cidr', label: 'Subnets & CIDR' }]
  },
  {
    term: 'CIDR (Classless InterDomain Routing)',
    ar: 'التوجيه غير الطبقي للإنترنت',
    chapter: 'Ch.4',
    explanation: 'طريقة عنونة `a.b.c.d/x` تسمح بأن يكون طول جزء الشبكة `x` أي عدد من البتات (وليس 8 أو 16 أو 24 فقط) لتوفير العناوين وتجميع المسارات.',
    example: '`200.23.16.0/23` تعني أول 23 بت للشبكة و 9 بتات للأجهزة (512 عنواناً).',
    related: [{ type: 'concept', id: 'ipv4-subnetting-cidr', label: 'Subnets & CIDR' }]
  },
  {
    term: 'TTL (Time to Live)',
    ar: 'عدّاد القفزات المتبقية',
    chapter: 'Ch.4',
    explanation: 'حقل في هيدر IPv4 ينقص بمقدار 1 عند كل راوتر؛ وإذا وصل إلى 0 تُحذف الحزمة فوراً لمنع دورانها للأبد في الشبكة (ويُسمى Hop Limit في IPv6).',
    example: 'لو أرسلت حزمة بـ `TTL = 1`، يرميها أول راوتر ويرد برسالة `ICMP Type 11 Code 0 (TTL Expired)`.',
    related: [{ type: 'concept', id: 'ipv4-subnetting-cidr', label: 'IPv4' }, { type: 'protocol', id: 'icmp', label: 'ICMP' }]
  },
  {
    term: 'NAT Translation Table',
    ar: 'جدول ترجمة NAT',
    chapter: 'Ch.4',
    explanation: 'جدول داخل راوتر NAT يربط كل `(Private IP, Port)` داخلي بـ `(Public WAN IP, Port)` خارجي لعودة الردود للجهاز الصحيح.',
    example: '`WAN: (138.76.29.7, 5001) ↔ LAN: (10.0.0.1, 3345)` (سلايد `4-62`).',
    related: [{ type: 'concept', id: 'nat-translation', label: 'NAT' }]
  },
  {
    term: 'Tunneling',
    ar: 'العبور بالنفق (تغليف IPv6 داخل IPv4)',
    chapter: 'Ch.4',
    explanation: 'حمل حزمة IPv6 كاملة كـ Payload داخل حزمة IPv4 لعبور راوترات قديمة لا تفهم إلا IPv4.',
    example: 'الراوتر `B (IPv6/v4)` يغلف الحزمة داخل IPv4 لتعبر `C` و `D` ثم يفكها `E (IPv6/v4)`.',
    related: [{ type: 'concept', id: 'ipv6-tunneling', label: 'IPv6 & Tunneling' }]
  },
  {
    term: 'Autonomous System (AS)',
    ar: 'نظام مستقل',
    chapter: 'Ch.4',
    explanation: 'مجموعة راوترات تحت إدارة إدارية واحدة (مثل شركة ISP أو جامعة) تستخدم نفس بروتوكول التوجيه الداخلي (`Intra-AS`).',
    example: 'شبكة شركة WE تمثل AS مستقلاً يتصل بـ ASes الشركات العالمية عبر BGP.',
    related: [{ type: 'concept', id: 'autonomous-system', label: 'Autonomous Systems' }]
  },
  {
    term: 'Link-State (LS)',
    ar: 'توجيه حالة الروابط',
    chapter: 'Ch.4',
    explanation: 'عائلة خوارزميات توجيه شاملة (`Global`) يمتلك فيها كل راوتر خريطة الشبكة كاملة ويشغّل خوارزمية Dijkstra.',
    example: 'بروتوكولا `OSPF` و `IS-IS` يعتمدان على Link-State.',
    related: [{ type: 'concept', id: 'link-state-dijkstra', label: 'Link-State & Dijkstra' }]
  },
  {
    term: 'Distance-Vector (DV)',
    ar: 'توجيه متجه المسافات',
    chapter: 'Ch.4',
    explanation: 'عائلة خوارزميات توجيه لا مركزية (`Decentralized`) يتبادل فيها كل راوتر جدول مسافاته مع جيرانه المباشرين فقط عبر معادلة Bellman-Ford.',
    example: 'بروتوكول `RIP` يعتمد على Distance-Vector.',
    related: [{ type: 'concept', id: 'distance-vector-bellman-ford', label: 'Distance-Vector' }]
  },
  {
    term: 'Count-to-Infinity',
    ar: 'العدّ إلى ما لا نهاية (دوران التوجيه)',
    chapter: 'Ch.4',
    explanation: 'مشكلة شهيرة في Distance-Vector عندما ينقطع رابط أو تزيد تكلفته جداً فتتبادل الجيران تقديرات قديمة خاطئة تزداد تدريجياً (`Bad news travels slow`).',
    example: 'ارتفاع تكلفة الرابط `(x,y)` من `4` إلى `60` يسبب 44 جولة من التحديثات المتبادلة بين `y` و `z` (سلايد `5-102`).',
    related: [{ type: 'concept', id: 'distance-vector-bellman-ford', label: 'Distance-Vector' }]
  },
  {
    term: 'Black-holing',
    ar: 'الثقب الأسود في التوجيه',
    chapter: 'Ch.4',
    explanation: 'فشل متانة في Distance-Vector عندما يعلن راوتر معطوب أو مخترق عن تكلفة 0 لكل الوجهات، فتنشر الجيران هذه الكذبة وتُبتلع كل حركة الشبكة داخله!',
    example: 'سلايد `5-103`: في DV الخطأ ينتشر للشبكة كلها، بعكس LS حيث يحسب كل راوتر جدوله بنفسه.',
    related: [{ type: 'concept', id: 'distance-vector-bellman-ford', label: 'Distance-Vector' }]
  },
  {
    term: 'Area Border Router (ABR)',
    ar: 'راوتر حدود المنطقة في OSPF الهرمي',
    chapter: 'Ch.4',
    explanation: 'راوتر في `Hierarchical OSPF` يربط منطقة محلية (`Local Area`) بالعمود الفقري (`Backbone Area`) ويلخّص مسافات منطقته لباقي المناطق.',
    example: 'سلايد `5-111`: يمنع انتشار إعلانات LSA المحلية لكل أرجاء الشبكة الضخمة.',
    related: [{ type: 'protocol', id: 'ospf', label: 'OSPF' }, { type: 'concept', id: 'intra-as-routing', label: 'Intra-AS Routing' }]
  },
  {
    term: 'AS-PATH',
    ar: 'مسار الأنظمة المستقلة (في BGP)',
    chapter: 'Ch.4',
    explanation: 'أهم صفة (`Attribute`) في إعلانات BGP وتسجّل قائمة كل الـ ASes التي مر بها الإعلان — تُستخدم لاختيار المسار الأقصر ولمنع حلقات الدوران (`Loops`).',
    example: 'إعلان يحمل `AS-PATH = AS2, AS3` يخبر `AS1` أن الوصول للوجهة يمر عبر `AS2` ثم `AS3`.',
    related: [{ type: 'concept', id: 'inter-as-routing', label: 'BGP' }, { type: 'protocol', id: 'bgp', label: 'BGP Protocol' }]
  },
  {
    term: 'Hot-Potato Routing',
    ar: 'توجيه البطاطا السخنة',
    chapter: 'Ch.4',
    explanation: 'اختيار بوابة الخروج ذات أقل تكلفة داخلية (`Intra-AS cost`) للتخلص من الحزمة وإخراجها من شبكتك بأسرع ما يمكن.',
    example: 'إذا كانت البوابة `2a` تبعد عني بتكلفة 201 والبوابة `2c` بـ 263، أختار `2a` فوراً.',
    related: [{ type: 'concept', id: 'hot-potato-routing', label: 'Hot-Potato Routing' }]
  },
  {
    term: 'cwnd (Congestion Window)',
    ar: 'نافذة الازدحام في TCP',
    chapter: 'Ch.3',
    explanation: 'حد ديناميكي يحتفظ به مرسل TCP لعدد البايتات/الحزم (`MSS`) التي يُسمح بوجودها في الطريق دون تأكيد، لحماية الشبكة من الاختناق.',
    example: 'تبدأ `cwnd = 1 MSS` وتتضاعف في `Slow Start` ثم تزيد `+1` في `Congestion Avoidance`.',
    related: [{ type: 'concept', id: 'tcp-congestion-control', label: 'TCP Congestion Control' }]
  },
  {
    term: 'ssthresh (Slow Start Threshold)',
    ar: 'عتبة البداية البطيئة في TCP',
    chapter: 'Ch.3',
    explanation: 'خط الأمان الذي يتحول عنده TCP من النمو الأُسي السريع (`Slow Start`) إلى النمو الخطي الهادئ (`Congestion Avoidance`)، ويُحدّث عند أي فقد إلى `floor(cwnd / 2)`.',
    example: 'إذا وقع `Timeout` عند `cwnd = 20` ← يصبح `ssthresh = 10` و `cwnd = 1`.',
    related: [{ type: 'concept', id: 'tcp-congestion-control', label: 'TCP Congestion Control' }]
  },
  {
    term: 'rwnd (Receive Window)',
    ar: 'نافذة الاستقبال (التحكم بالتدفق)',
    chapter: 'Ch.3',
    explanation: 'حقل طوله 16 بت في هيدر TCP يخبر فيه المستقبل المرسل بالمساحة الفارغة في ذاكرة الاستقبال (`RcvBuffer`) حتى لا يغرق المستقبل بالبيانات.',
    example: 'إذا أرسل المستقبل `rwnd = 2000`، لا يرسل المرسل أكثر من 2000 بايت غير مؤكدة.',
    related: [{ type: 'concept', id: 'tcp-reliability', label: 'TCP Flow Control' }]
  },
  {
    term: 'Fast Retransmit',
    ar: 'إعادة الإرسال السريع في TCP',
    chapter: 'Ch.3',
    explanation: 'آلية يعيد بها مرسل TCP إرسال الحزمة المفقودة فوراً عند استلام **3 Duplicate ACKs** دون انتظار انتهاء مؤقت الـ `Timeout`.',
    example: 'وصلت الحزم 3 و4 و5 بعد فقد الحزمة 2 ← يكرر المستقبل `ACK=2` ثلاث مرات إضافية ← يُعيد المرسل إرسال 2 حالاً!',
    related: [{ type: 'concept', id: 'tcp-reliability', label: 'TCP Reliability' }]
  },
  {
    term: '3-Way Handshake',
    ar: 'المصافحة الثلاثية لفتح اتصال TCP',
    chapter: 'Ch.3',
    explanation: 'الرسائل الثلاثة التي يتفق فيها العميل والسيرفر على فتح اتصال TCP وأرقام البداية قبل نقل البيانات: `SYN` → `SYN-ACK` → `ACK`.',
    example: 'العميل يرسل `SYN=1, Seq=x` ← السيرفر يرد `SYN=1, Seq=y, ACKnum=x+1` ← العميل يرد `ACKnum=y+1`.',
    related: [{ type: 'concept', id: 'tcp-reliability', label: 'TCP Reliability' }]
  },
  {
    term: 'Cumulative ACK',
    ar: 'التأكيد التراكمي',
    chapter: 'Ch.3',
    explanation: 'رقم التأكيد في TCP يمثل دائماً رقم **أول بايت ناقص** ينتظره المستقبل (يعني كل ما قبله وصل سليماً بالترتيب!).',
    example: 'ضاعت السيجمنت `90..109` ووصلت `110..129` ← يرد المستقبل بـ `ACK = 90`!',
    related: [{ type: 'concept', id: 'tcp-reliability', label: 'TCP Reliability' }]
  },
  {
    term: 'Socket',
    ar: 'مقبس الاتصال البرمجي',
    chapter: 'Ch.2',
    explanation: 'الواجهة البرمجية («الباب») بين طبقة التطبيق (تحكم المبرمج) وطبقة النقل (تحكم نظام التشغيل) لإرسال واستقبال الرسائل.',
    example: 'كل تطبيق شبكي يفتح Socket مرتبطاً بـ `(IP, Port)` لاستقبال البيانات.',
    related: [{ type: 'concept', id: 'sockets-addressing', label: 'Sockets & Addressing' }]
  },
  {
    term: 'Stateless Protocol',
    ar: 'بروتوكول عديم الحالة',
    chapter: 'Ch.2',
    explanation: 'بروتوكول لا يحتفظ فيه السيرفر بأي سجل لطلبات العميل السابقة — كل طلب مستقل تماماً عن غيره (مثل HTTP).',
    example: 'إذا طلبت صفحتين من سيرفر HTTP متتاليتين، يعاملهما كطلبين مستقلين ما لم تُستخدم Cookies.',
    related: [{ type: 'concept', id: 'http-web', label: 'HTTP & Cookies' }]
  },
  {
    term: 'RTT (Round-Trip Time)',
    ar: 'زمن الذهاب والعودة',
    chapter: 'Ch.2',
    explanation: 'الوقت الذي تستغرقه حزمة صغيرة للسفر من العميل إلى السيرفر والعودة مجدداً إلى العميل.',
    example: 'في Non-persistent HTTP يأخذ جلب ملف واحد `2 RTT + file transmission time`.',
    related: [{ type: 'concept', id: 'http-web', label: 'HTTP' }, { type: 'concept', id: 'tcp-congestion-control', label: 'TCP Rate' }]
  },
  {
    term: 'Web Cache (Proxy Server)',
    ar: 'خادم الويب المؤقت (البروكسي)',
    chapter: 'Ch.2',
    explanation: 'جهاز وسيط يلبّي طلبات الويب نيابةً عن السيرفر الأصلي؛ يعمل كـ Server للعميل وكـ Client مع السيرفر الأصلي.',
    example: 'كاش الجامعة يحتفظ بنسخ المواقع الأكثر زيارة لتسريع التصفح وتقليل زحمة خط الإنترنت.',
    related: [{ type: 'concept', id: 'http-web', label: 'HTTP & Web Cache' }]
  },
  {
    term: 'Self-Scalability (P2P)',
    ar: 'التوسع الذاتي في شبكات الند للند',
    chapter: 'Ch.2',
    explanation: 'الميزة الكبرى لمعمارية P2P: كل جهاز جديد ينضم يجلب معه طلباً جديداً، لكنه يجلب أيضاً قدرة رفع وتخديم جديدة للشبكة!',
    example: 'في تحميل ملف عبر P2P، زيادة عدد المستخدمين تزيد إجمالي سرعة الرفع المتاحة للجميع.',
    related: [{ type: 'concept', id: 'sockets-addressing', label: 'Client-Server vs P2P' }]
  },
  {
    term: 'Store-and-Forward',
    ar: 'التخزين ثم التمرير',
    chapter: 'Ch.1',
    explanation: 'يجب أن يستلم الراوتر الحزمة كاملةً (من أول بت لآخر بت) قبل أن يبدأ إرسال أول بت منها على الرابط التالي.',
    example: 'عبر 3 روابط متساوية، زمن حزمة واحدة بدون انتشار يساوي `3 × (L / R)`.',
    related: [{ type: 'concept', id: 'packet-switching', label: 'Packet Switching' }]
  },
  {
    term: 'Transmission Delay (d_trans)',
    ar: 'تأخير الإرسال',
    chapter: 'Ch.1',
    explanation: 'الوقت اللازم لدفع كل بتات الحزمة على السلك: `L / R` (يعتمد على حجم الحزمة وسرعة الرابط فقط، ولا علاقة له بالمسافة!).',
    example: 'حزمة `10,000 bits` على رابط `100 Mbps` ← `d_trans = 0.1 ms`.',
    related: [{ type: 'concept', id: 'delay-throughput', label: 'Delay & Throughput' }]
  },
  {
    term: 'Propagation Delay (d_prop)',
    ar: 'تأخير الانتشار',
    chapter: 'Ch.1',
    explanation: 'الوقت الذي تستغرقه الإشارة للسفر عبر طول السلك من أوله لآخره: `d / s` (يعتمد على المسافة وسرعة الانتشار فقط!).',
    example: 'مسافة `4000 km` بسرعة $2 \\times 10^8\\text{ m/s}$ ← `d_prop = 20 ms`.',
    related: [{ type: 'concept', id: 'delay-throughput', label: 'Delay & Throughput' }]
  },
  {
    term: 'Traffic Intensity (La/R)',
    ar: 'كثافة المرور',
    chapter: 'Ch.1',
    explanation: 'نسبة معدل وصول البتات ($L \\cdot a$) إلى سرعة تصريف الرابط ($R$)؛ إذا تجاوزت `1` يكبر الطابور إلى ما لا نهاية ويحدث فقد للحزم.',
    example: 'عند `La/R ~ 0` يكون تأخير الطابور صغيراً جداً (سؤال الفاينل!).',
    related: [{ type: 'concept', id: 'delay-throughput', label: 'Delay & Throughput' }]
  },
  {
    term: 'Bottleneck Link',
    ar: 'رابط الاختناق (أضيق ماسورة)',
    chapter: 'Ch.1',
    explanation: 'أبطأ رابط على المسار بين المرسل والمستقبل، وهو الذي يحدّد أقصى Throughput فعلي للاتصال بالكامل.',
    example: 'مسار بروابط `10, 100, 20 Mbps` ← رابط الاختناق هو `10 Mbps`!',
    related: [{ type: 'concept', id: 'delay-throughput', label: 'Delay & Throughput' }]
  },
  {
    term: 'Encapsulation',
    ar: 'التغليف عبر الطبقات',
    chapter: 'Ch.1',
    explanation: 'إضافة ترويسة (Header) كل طبقة حول وحدة البيانات القادمة من الطبقة الأعلى منها عند النزول من التطبيق إلى السلك.',
    example: '`Message → Segment → Datagram → Frame → Bits`.',
    related: [{ type: 'concept', id: 'protocol-layering', label: 'Protocol Layering' }]
  },
  {
    term: 'IETF & RFC',
    ar: 'منظمة معايير الإنترنت ووثائقها القياسية',
    chapter: 'Ch.1',
    explanation: 'منظمة `IETF` هي الجهة التي تطوّر معايير الإنترنت، وتُنشر هذه المعايير في وثائق رسمية تسمى `RFC (Request for Comments)`.',
    example: '`RFC 5321` لـ SMTP، `RFC 768` لـ UDP، `RFC 3501` لـ IMAP.',
    related: [{ type: 'concept', id: 'packet-switching', label: 'Internet Basics' }]
  },
  {
    term: 'DSLAM & CMTS',
    ar: 'أجهزة تجميع خطوط DSL وكابلات HFC',
    chapter: 'Ch.1',
    explanation: '`DSLAM` هو الجهاز في السنترال الذي تتصل به خطوط `DSL` المخصصة، بينما `CMTS` هو الجهاز في محطة الكابل الذي يتصل به كابل `HFC` المشترك.',
    example: 'خط DSL مخصص للبيت حتى الـ `DSLAM`، أما كابل HFC فمشترك بين البيوت حتى الـ `CMTS`.',
    related: [{ type: 'concept', id: 'packet-switching', label: 'Access Networks' }]
  },
  {
    term: 'FTTH (Fiber to the Home)',
    ar: 'الألياف الضوئية حتى المنزل',
    chapter: 'Ch.1',
    explanation: 'تقنية وصول عالية السرعة توصل كابلات الألياف الضوئية مباشرة من السنترال حتى باب المنزل (جاءت في امتحان Mid 2025!).',
    example: 'تستبدل سلك التليفون النحاسي بكابل فايبر ضوئي محصّن ضد التشويش الكهرومغناطيسي.',
    related: [{ type: 'concept', id: 'packet-switching', label: 'Access Networks' }]
  }
];
