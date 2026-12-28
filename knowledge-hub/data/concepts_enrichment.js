/**
 * Enrichment Metadata for the 24 Original Concepts
 * Adds explicit `problemSolved`, `differences`, `subConcepts`, `equations`, `slidesCovered`,
 * and `verified: true` (after full 283-slide source verification) WITHOUT altering existing text!
 */

export const CONCEPT_ENRICHMENT = {
  'packet-switching': {
    verified: true,
    slidesCovered: [26, 27, 28, 29, 30, 31, 32],
    problemSolved: 'يتيح مشاركة الروابط بين ملايين المستخدمين بكفاءة دون حجز دائرة ثابتة لكل مكالمة، ويفسر لماذا يحدث الازدحام والطوابير وفقد الحزم.',
    differences: '`Packet Switching` يقطّع الرسائل لحزم ويتشارك الروابط ديناميكياً (مع احتمال الطابور والفقد)؛ بخلاف حجز الدوائر الثابت (`Circuit Switching`). و `Forwarding` محلي داخل الراوتر بينما `Routing` شامل عبر الشبكة.',
    subConcepts: [
      { title: 'Store-and-Forward (سلايد 1-30)', text: 'يجب أن تصل الحزمة كاملة ($L$ بت) إلى الراوتر قبل أن يبدأ إرسالها على الرابط التالي؛ مثال السلايد: $L=10\\text{ Kbits}, R=100\\text{ Mbps} \\Rightarrow d_{\\text{trans}} = 0.1\\text{ msec}$.' },
      { title: 'Queueing & Packet Loss (سلايد 1-31 و 1-32)', text: 'عندما يتجاوز معدل الوصول ($100\\text{ Mb/s}$) سرعة رابط الخروج ($1.5\\text{ Mb/s}$) تتراكم الحزم في الـ Buffer، وإذا امتلأ تُسقط الحزم (`Dropped / Lost`).' }
    ],
    equations: [{ formula: 'd_{\\text{trans}} = \\frac{L}{R}', meaning: '$L$: طول الحزمة بالبت، $R$: سرعة الإرسال (`bps`). للـ $N$ روابط متتالية بدون طابور: $N \\cdot L/R$.' }]
  },
  'delay-throughput': {
    verified: true,
    slidesCovered: [34, 35, 36, 37, 38, 39, 40, 41],
    problemSolved: 'يعطي أدوات رياضية دقيقة لقياس أداء الشبكة وتحديد سبب البطء (هل هو من حجم الحزمة، طول السلك، الزحمة، أم رابط الاختناق).',
    differences: '**`d_trans = L/R`** يعتمد على حجم الحزمة وسرعة الرابط فقط؛ أما **`d_prop = d/s`** فيعتمد على طول السلك وسرعة الإشارة ($\\approx 2 \\times 10^8\\text{ m/s}$) فقط!',
    subConcepts: [
      { title: 'Traffic Intensity (La/R — سلايد 1-37)', text: 'إذا كان $La/R \\sim 0$ فالتأخير صغير؛ وإذا اقترب من $1$ يكبر جداً؛ وإذا كان $La/R > 1$ يصبح متوسط التأخير **لانهائياً** وتحدث خسارة حزم.' },
      { title: 'Instantaneous vs. Average Throughput & Bottleneck Link (سلايد 1-39 → 1-41)', text: 'الـ `Bottleneck Link` هو أضيق رابط على المسار: لمسار مفرد $\\min(R_s, R_c)$، ولمسار مشترك بين $10$ اتصالات على رابط $R$: $\\min(R_c, R_s, R/10)$.' }
    ],
    equations: [
      { formula: 'd_{\\text{nodal}} = d_{\\text{proc}} + d_{\\text{queue}} + d_{\\text{trans}} + d_{\\text{prop}}', meaning: 'التأخير العقدي الكلي = المعالجة + الطابور + الدفع ($L/R$) + الانتشار ($d/s$).' },
      { formula: '\\text{Traffic Intensity} = \\frac{L \\cdot a}{R}', meaning: '$a$: متوسط معدل وصول الحزم (packets/sec)، $L$: طول الحزمة (bits)، $R$: معدل الخدمة (bps).' },
      { formula: '\\text{Throughput} = \\min(R_s, R_c, R/N)', meaning: 'الإنتاجية لكل اتصال عبر رابط مشترك سرعته $R$ بين $N$ اتصالات.' }
    ]
  },
  'protocol-layering': {
    verified: true,
    slidesCovered: [43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
    problemSolved: 'يجعل تصميم وتحديث نظام عملاق ومعقد كالإنترنت ممكناً عبر التقسيم المعياري (`Modularization`) بحيث لا يؤثر تحديث طبقة على بقية الطبقات.',
    differences: 'مكدس الإنترنت يحتوي **5 طبقات** (`App, Transport, Network, Link, Physical`)، بينما موديل **ISO/OSI** يحتوي **7 طبقات** بإضافة `Presentation` (التشفير والضغط) و `Session` (المزامنة ونقاط الاستعادة).',
    subConcepts: [
      { title: 'Encapsulation — Matryoshka Dolls (سلايد 1-46 → 1-49)', text: 'كل طبقة تضيف ترويستها الخاصة: `M` (Message) ← `Ht|M` (Segment) ← `Hn|Ht|M` (Datagram) ← `Hl|Hn|Ht|M` (Frame).' },
      { title: 'طبقات الأجهزة المختلفة (سلايد 1-50)', text: 'الجهاز الطرفي (`Host`) ينفذ **5 طبقات** · الراوتر (`Router`) ينفذ **3 طبقات** (Network, Link, Physical) · السويتش (`Switch`) ينفذ **طبقتين** (Link, Physical).' }
    ]
  },
  'sockets-addressing': {
    verified: true,
    slidesCovered: [7, 8, 9],
    problemSolved: 'يسمح لعدة برامج تعمل في نفس الوقت على جهاز واحد (نفس IP) بإرسال واستقبال رسائلها دون اختلاط.',
    differences: '**`IP Address` (32-bit)** يحدد الجهاز (`Host`) فقط؛ بينما **`IP + Port Number`** معاً يحددان العملية (`Process`) عبر الـ **`Socket`**.',
    subConcepts: [
      { title: 'IPC vs. Network Messages & Client/Server Process (سلايد 2-7)', text: 'داخل نفس الجهاز تتواصل العمليات عبر OS `IPC`؛ وبين جهازين عبر تبادل رسائل. حتى في `P2P` توجد `Client Process` (تبدأ الاتصال) و `Server Process` (تنتظر الاتصال).' },
      { title: 'Socket Boundary (سلايد 2-8)', text: 'ما فوق الـ Socket يتحكم به **مبرمج التطبيق (`App Developer`)**، وما تحته يتحكم به **نظام التشغيل (`OS`)**.' }
    ]
  },
  'http-web': {
    verified: true,
    slidesCovered: [16, 17, 18, 19, 20, 21, 22, 23],
    problemSolved: 'يوفّر بروتوكولاً خفيفاً وقابلاً للتوسع لجلب صفحات الويب وكائناتها عبر الإنترنت مع خيار تسريع التحميل عبر الاتصالات الدائمة (`Persistent HTTP/1.1`).',
    differences: '**`Non-persistent HTTP`** يفتح اتصال TCP لكل ملف ($2\\text{RTT} + \\text{trans}$ لكل كائن)؛ بينما **`Persistent HTTP (HTTP/1.1)`** يبقي اتصال TCP مفتوحاً لإرسال عدة كائنات (~$1\\text{RTT}$ لكل الكائنات المرجعية).',
    subConcepts: [
      { title: 'Web Page Objects & URL (سلايد 2-16)', text: 'صفحة الويب = `Base HTML` + كائنات مرجعية (`JPEG, Audio...`)؛ عنوان URL يتكون من `Host Name` + `Path Name`.' },
      { title: 'Parallel TCP Connections (سلايد 2-23)', text: 'لتخفيف بطء `Non-persistent HTTP` غالباً تفتح المتصفحات عدة اتصالات `TCP` متوازية لجلب الكائنات المرجعية في آن واحد.' }
    ],
    equations: [{ formula: 'T_{\\text{non-persistent}} = 2\\,\\text{RTT} + \\text{File Transmission Time}', meaning: 'RTT أولى لفتح TCP + RTT ثانية لطلب HTTP وبداية الرد + زمن نقل الملف.' }]
  },
  'dns-system': {
    verified: true,
    slidesCovered: [43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
    problemSolved: 'يترجم الأسماء البشرية (مثل `amazon.com`) إلى عناوين `IP` عبر قاعدة بيانات عالمية موزعة تتحمل تريليونات الاستعلامات يومياً دون نقطة فشل وحيدة.',
    differences: '**`Iterated Query`**: كل سيرفر يرد باسم السيرفر التالي («لا أعرف، اسأل هذا السيرفر»). **`Recursive Query`**: السيرفر يتولى السؤال بالنيابة عنك ويعيد الإجابة النهائية (يزيد الحمل على الطبقات العليا!).',
    subConcepts: [
      { title: 'حجم DNS وأدوات الفحص (سلايد 2-44 و 2-49)', text: 'سيرفرات Comcast تستقبل `600B` استعلام/يوم و Akamai `2.2T` استعلام/يوم! ومعرفة Local DNS على Windows بـ `ipconfig /all` وعلى MacOS بـ `scutil --dns` (والـ Local DNS لا ينتمي هرمياً للطبقات الثلاث!).' },
      { title: 'Root (13/ICANN/DNSSEC) & TLD & Authoritative (سلايد 2-47 و 2-48)', text: '`ICANN` تدير الـ 13 سيرفر جذر منطقي (مكررة ~200 مرة في أمريكا) و `DNSSEC` يوفر المصادقة وسلامة الرسائل؛ `Network Solutions` تدير `.com/.net` و `Educause` تدير `.edu`.' },
      { title: 'Resource Records `(name, value, type, ttl)` (سلايد 2-52)', text: '`A`: hostname→IP · `NS`: domain→Authoritative server · `CNAME`: alias→canonical name · `MX`: domain→SMTP mail server.' }
    ]
  },
  'udp-checksum': {
    verified: true,
    slidesCovered: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    problemSolved: 'يوفّر نقلاً فائق السرعة بأقل Overhead ممكن (8 بايت) وبلا تأخير مصافحة أو تقييد ازدحام للتطبيقات الحساسة للوقت (DNS, SNMP, VoIP, HTTP/3).',
    differences: 'هيدر **`UDP`** = **8 بايت فقط** (بلا اتصال ولا مصافحة ولا `Flow/Congestion Control`)، بينما هيدر **`TCP`** = **20–60 بايت** بموثوقية كاملة.',
    subConcepts: [
      { title: 'حقول هيدر UDP الأربعة (سلايد 3-15)', text: '4 حقول × 16 بت = 8 بايت: `Source Port #`, `Dest Port #`, `Length` (طول السيجمنت بالبايت **شاملاً الهيدر**), و `Checksum`.' },
      { title: 'لماذا حماية Internet Checksum ضعيفة؟ (سلايد 3-19)', text: 'إذا انقلب بتان في نفس العمود بعكس بعض (`0→1` في الرقم الأول و `1→0` في الثاني) يظل المجموع والـ Checksum مطابقَين تماماً ولا يُكتشف الخطأ!' },
      { title: 'HTTP/3 فوق UDP (سلايد 3-10)', text: 'إذا احتاج تطبيق فوق `UDP` (مثل `HTTP/3`) إلى موثوقية أو تحكم ازدحام، يبنيها داخل **طبقة التطبيقات** نفسها!' }
    ]
  },
  'tcp-reliability': {
    verified: true,
    slidesCovered: [32, 33, 34, 35, 36, 37, 38, 39, 40],
    problemSolved: 'يحوّل خدمة `IP` غير المضمونة إلى تيار بايتات موثوق ومرتّب 100% (`Reliable, In-order Byte Stream`) بفضل أرقام البايتات والـ Cumulative ACK والـ Fast Retransmit.',
    differences: 'في `TCP` يعد **`Seq#` بالبايت** (أول بايت في السيجمنت) وليس برقم السيجمنت؛ و **`Fast Retransmit`** يعيد الإرسال فوراً عند `3 Duplicate ACKs` دون انتظار الـ `Timeout`.',
    subConcepts: [
      { title: 'مثال Telnet التفاعلي (سلايد 3-35)', text: 'Host A يرسل الحرف `\'C\'`: `Seq=42, ACK=79, data=\'C\'` ← Host B يعيده مع التأكيد: `Seq=79, ACK=43, data=\'C\'` ← Host A يؤكد الاستلام: `Seq=43, ACK=80`.' },
      { title: 'قواعد توليد ACK الأربع [RFC 5681] (سلايد 3-37)', text: '(1) سيجمنت مرتّب بلا ACK منتظر ← **`Delayed ACK` حتى `500 ms`**. (2) سيجمنت مرتب وله ACK منتظر ← `Cumulative ACK` فوري للاثنين. (3) سيجمنت خارج الترتيب (فجوة) ← `Duplicate ACK` فوري. (4) سيجمنت يسد بداية الفجوة ← `ACK` فوري.' },
      { title: 'سيناريوهات إعادة الإرسال الثلاثة (سلايد 3-38 و 3-39)', text: '(1) `Lost ACK`: ينتهي المؤقت فيعيد المرسل `Seq=92`. (2) `Premature Timeout`: يعيد الإرسال قبل وصول `ACK=100` و `ACK=120`. (3) `Cumulative ACK` (`ACK=120`) يعوّض `ACK=100` المفقود دون إعادة إرسال!' }
    ]
  },
  'tcp-congestion-control': {
    verified: true,
    slidesCovered: [51, 52, 53, 54, 55, 56, 57],
    problemSolved: 'يمنع انهيار الشبكة من الازدحام بتكييف سرعة كل مرسل (`cwnd`) ديناميكياً عبر الزيادة التدرجية والانخفاض الفوري عند الفقد.',
    differences: 'عند **`3 Duplicate ACKs`**: **`TCP Reno`** يخفض `cwnd` إلى **النصف (`ssthresh`)** ويكمل `+1`؛ بينما **`TCP Tahoe`** يُسقط `cwnd` إلى **`1 MSS`** مثل الـ `Timeout` تماماً!',
    subConcepts: [
      { title: 'AIMD Sawtooth & Stability (سلايد 3-51 و 3-52)', text: '`Additive Increase` (`+1 MSS/RTT`) + `Multiplicative Decrease` (قطع للنصف عند الفقد) — خوارزمية موزعة غير متزامنة تحقّق الكفاءة والاستقرار.' },
      { title: 'Slow Start & ssthresh (سلايد 3-54 و 3-55)', text: 'يبدأ `cwnd = 1 MSS` ويتضاعف كل RTT (`+1 MSS` لكل `ACK`) حتى يصل إلى `ssthresh` (الذي يُضبط عند كل فقد على نصف `cwnd` قبل الفقد).' }
    ],
    equations: [
      { formula: '\\text{LastByteSent} - \\text{LastByteAcked} \\le \\text{cwnd}', meaning: 'قيد المرسل لحجم البيانات الطائرة في الشبكة.' },
      { formula: '\\text{TCP Rate} \\approx \\frac{\\text{cwnd}}{\\text{RTT}} \\text{ bytes/sec}', meaning: 'معدل الإرسال التقريبي لـ TCP.' }
    ]
  },
  'forwarding': {
    verified: true,
    slidesCovered: [3, 4, 5],
    problemSolved: 'يمرر ملايين الحزم في الثانية داخل الراوتر الواحد بزمن نانوثانية عبر فصل التمرير المحلي (`Data Plane`) عن التخطيط الشامل (`Control Plane`).',
    differences: '**`Forwarding`** محلي (`Per-router`, `Data Plane`, نانوثانية، يقرأ الجدول) مقابل **`Routing`** شامل (`Network-wide`, `Control Plane`, مللي ثانية، يبني الجدول).'
  },
  'forwarding-table': {
    verified: true,
    slidesCovered: [14, 15, 16, 17, 18, 19],
    problemSolved: 'يربط بين ذكاء الـ Control Plane وسرعة الـ Data Plane عبر نسخة محلية من الجدول داخل كل `Input Port` لتحقيق المعالجة بسرعة الخط (`Line Speed`).',
    differences: '**`Destination-based Forwarding`** يعتمد على عنوان الوجهة فقط (تقليدي)؛ أما **`Generalized Forwarding`** (مثل `SDN`) فيمكنه المطابقة على أي مجموعة حقول في الهيدر (`Match + Action`).',
    subConcepts: [
      { title: 'وظائف بوابة الدخول الثلاث (Input Port — سلايد 4-16 → 4-18)', text: '(1) `Line Termination` (طبقة فيزيائية)، (2) `Link Layer Protocol` (مثل Ethernet — استلام الإطار)، (3) `Lookup, Forwarding, Queueing` (`Decentralized Switching` بنمط `Match + Action` بسرعة الخط).' }
    ]
  },
  'longest-prefix-matching': {
    verified: true,
    slidesCovered: [20, 21, 22, 23, 24],
    problemSolved: 'يزيل أي غموض عند تداخل بادئات `CIDR` في جدول التمرير باختيار المسار الأكثر تحديداً في نبضة ساعة واحدة.',
    differences: 'البحث الخطي العادي بطيء على جداول المليون صف؛ بينما ذاكرة **`TCAM`** (`Ternary Content Addressable Memory`) تعيد النتيجة في **نبضة ساعة واحدة (`1 Clock Cycle`)** بغض النظر عن حجم الجدول (مثل `Cisco Catalyst ~1M entries`).'
  },
  'router-architecture-hol': {
    verified: true,
    slidesCovered: [31, 32, 33, 34, 35, 36, 37, 38],
    problemSolved: 'يفسر أسباب التأخير والفقد داخل الراوتر (`HOL Blocking` في الدخول و `Output Queueing` في الخروج) وكيف تختار سياسات الجدولة الحزمة التالية.',
    differences: '**`Buffer Management`** يقرر أي حزمة تُحذف (`Tail Drop / Priority`) أو تُعلَّم (`ECN / RED`)، بينما **`Packet Scheduling`** يقرر أي حزمة تُرسل تالياً (`FCFS/FIFO, Priority, Round Robin, WFQ`).',
    subConcepts: [
      { title: 'Head-of-the-Line (HOL) Blocking (سلايد 4-31)', text: 'يحدث في **طابور الدخول (`Input Port Queueing`)** عندما تنتظر أول حزمة مخرجاً مشغولاً فتحجب الحزمة خلفها رغم أن مخرج الأخيرة فارغ!' },
      { title: 'سياسات الجدولة الأربع (سلايد 4-35 → 4-38)', text: '(1) `FCFS / FIFO` · (2) `Priority` (تصنيف + FIFO داخل كل فئة) · (3) `Round Robin (RR)` (مسح دائري: حزمة كاملة من كل فئة) · (4) **`Weighted Fair Queuing (WFQ)`** (تعميم لـ RR يضمن حداً أدنى للـ Bandwidth بنسبة وزن كل فئة).' }
    ],
    equations: [{ formula: '\\text{WFQ Share}_i = \\frac{w_i}{\\sum_j w_j} \\cdot R', meaning: 'حصة الفئة $i$ المضمونة في جدولة `Weighted Fair Queuing` (سلايد 4-38).' }]
  },
  'ipv4-subnetting-cidr': {
    verified: true,
    slidesCovered: [44, 45, 46, 47, 48, 49, 50, 57],
    problemSolved: 'يقسّم فضاء الـ 32 بت بمرونة كاملة (`/x`) بدلاً من الفئات الجامدة، مما يقلص جداول التمرير العالمية عبر تجميع البادئات (`Route Aggregation`).',
    differences: 'عنوان الـ IP مرتبط بكل **واجهة (`Interface`)** وليس بالجهاز كله (فالراوتر له عدة IPs)؛ و `CIDR (/x)` يسمح بأي طول لبادئة الشبكة وليس مضاعفات 8 فقط.',
    subConcepts: [
      { title: 'تخصيص كتل الـ ISP (سلايد 4-57)', text: 'مثال السلايد: كتلة ISP هي `200.23.16.0/20` ($2^{12} = 4096$ عنوان) تُقسّم إلى **8 مؤسسات** كل منها `/23` ($2^9 = 512$ عنوان: `.16.0/23`, `.18.0/23`, ..., `.30.0/23`)!' },
      { title: 'وصفة استخراج الـ Subnets (سلايد 4-48 و 4-49)', text: 'افصل كل واجهة عن جهازها/راوترها فتتشكل «جزر معزولة» — كل جزيرة هي **`Subnet`** (في سلايد 4-49 توجد **6 Subnets**: ثلاث للشبكات الطرفية وثلاث للروابط بين الراوترات!).' }
    ]
  },
  'dhcp-dora': {
    verified: true,
    slidesCovered: [51, 52, 53, 54, 55, 56],
    problemSolved: 'يلغي الحاجة لإدخال إعدادات IP يدوياً (مثل `/etc/rc.config`) ويعيد استخدام العناوين للأجهزة المتنقلة بأسلوب `Plug-and-Play`.',
    differences: 'الإعداد اليدوي ثابت ودائم، بينما **`DHCP`** ديناميكي بمدة إيجار (`Lifetime = 3600s`) قابلة للتجديد، ويمكن تخطي `Discover` و `Offer` [RFC 2131] إذا تذكّر العميل عنوانه السابق.',
    subConcepts: [
      { title: 'حقول رسائل DORA الدقيقة (سلايد 4-54)', text: 'العميل يبدأ بـ `src: 0.0.0.0:68 → dest: 255.255.255.255:67` (`yiaddr: 0.0.0.0`, `Transaction ID: 654`)، ويكون التغليف `DHCP → UDP → IP → Ethernet Broadcast (FFFFFFFFFFFF)` (سلايد 4-55).' }
    ]
  },
  'nat-translation': {
    verified: true,
    slidesCovered: [59, 60, 61, 62, 63],
    problemSolved: 'يمكّن آلاف الأجهزة في الشبكات المنزلية والمؤسسية والخلوي من الاتصال بالإنترنت باستخدام عنوان `Public IPv4` واحد فقط.',
    differences: 'العناوين الخاصة (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) لا تُوجَّه على الإنترنت العام وتحتاج `NAT` للخروج؛ بينما `IPv6` يلغي الحاجة لـ NAT بفضاء 128 بت.',
    subConcepts: [
      { title: 'المميزات الـ 4 والانتقادات الـ 4 لـ NAT (سلايد 4-60 و 4-63)', text: 'المميزات: IP واحد من ISP + تغيير IPs محلياً بلا إبلاغ الخارج + تغيير ISP بلا تغيير الشبكة الداخلية + أمان (الأجهزة غير مرئية مباشرة). الانتقادات: الراوتر يجب أن يقتصر على Layer 3 + الحل يجب أن يكون IPv6 + ينتهك `End-to-End Argument` (تعديل Port) + مشكلة `NAT Traversal`.' }
    ]
  },
  'ipv6-tunneling': {
    verified: true,
    slidesCovered: [64, 65, 66, 67, 68, 69, 70],
    problemSolved: 'يحل نفاد عناوين `IPv4` (32 بت → 128 بت)، ويسرّع الراوترات بهيدر ثابت `40 bytes`، ويتيح الانتقال التدريجي دون `Flag Days` عبر `Tunneling`.',
    differences: 'أُزيل من `IPv6` مقارنة بـ `IPv4`: **(1) No Checksum، (2) No Fragmentation/Reassembly، (3) No Options** (نُقلت كـ `Next-Header`). وأضيف `Flow Label` و `Priority` و `Hop Limit`.',
    subConcepts: [
      { title: 'التشريح المنطقي والفيزيائي للنفق (سلايد 4-68 و 4-69)', text: 'عبر النفق `B→C→D→E`: الحزمة الخارجية `IPv4` تحمل `src: B, dest: E`، وداخلها كـ Payload توجد حزمة `IPv6` الأصلية بـ `Flow: X, Src: A, Dest: F`! ونسبة التبني: Google ~40% (2023) و NIST ثلث النطاقات الحكومية.' }
    ]
  },
  'routing': {
    verified: true,
    slidesCovered: [71, 72, 73, 74],
    problemSolved: 'يجد أرخص وأسرع مسار عبر شبكة معقدة من الراوترات $G=(N,E)$ ويصنّف الخوارزميات وفق نطاق المعرفة وسرعة التغيّر.',
    differences: '**`Global / Link-State`** (خريطة كاملة) vs **`Decentralized / Distance-Vector`** (جيران فقط)؛ و **`Dynamic`** (تغيّر سريع/دوري) vs **`Static`** (تغيّر بطيء).'
  },
  'link-state-dijkstra': {
    verified: true,
    slidesCovered: [76, 77, 78, 79, 80, 81],
    problemSolved: 'يحسب شجرة أقصر مسار (`Least-Cost-Path Tree`) من عقدة مصدر إلى جميع العقد الأخرى ثم يشتق منها `Forwarding Table` بدقة تامة.',
    differences: 'أسرع تقارباً وأعلى متانة من `Distance-Vector` ولا يعاني `Count-to-Infinity`، لكنه يتطلب بث الخريطة كاملة بتعقيد رسائل $O(n^2)$ وقد يتعرض لتذبذب (`Oscillations`) إذا اعتمدت التكلفة على الازدحام.',
    equations: [
      { formula: 'D(v) = \\min\\big(D(v),\\; D(w) + c(w, v)\\big)', meaning: 'قاعدة تحديث التكلفة في كل دورة لكل جار $v \\notin N\'$ للعقدة المختارة $w$.' },
      { formula: '\\text{Complexity} = \\frac{n(n+1)}{2} = O(n^2) \\;\\text{(or } O(n\\log n)\\text{)}', meaning: 'تعقيد الحسابات ($O(n^2)$ الأساسي أو $O(n\\log n)$ بـ Heap) وتعقيد رسائل البث $O(n^2)$ (سلايد 5-81).' }
    ]
  },
  'distance-vector-bellman-ford': {
    verified: true,
    slidesCovered: [83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103],
    problemSolved: 'يتيح للراوترات حساب أقصر المسارات بطريقة موزعة تماماً وبسيطة عبر تبادل متجهات المسافات مع الجيران المباشرين فقط.',
    differences: 'عكس `Link-State`: لا يعرف الخريطة الكاملة، ويتوقف ذاتياً (`Self-stopping`) عند عدم التغيير، لكنه يعاني بطء الأخبار السيئة (**`Count-to-Infinity`**) وهجوم **`Black-holing`**.',
    subConcepts: [
      { title: 'انتشار المعلومة عبر الزمن (State Diffusion — سلايد 5-100)', text: 'معلومة العقدة `c` عند $t=0$ تنتشر قفزة واحدة في كل جولة ($t=1$: قفزة واحدة، $t=2$: قفزتان، $t=4$: 4 قفزات).' },
      { title: 'Good News vs. Bad News (سلايد 5-101 و 5-102)', text: 'نقصان التكلفة ($4 \\to 1$) ينتشر فوراً (أخبار جيدة سريعة)، أما زيادتها ($4 \\to 60$) فتدخل العقدتان `y, z` في حلقة `6, 7, 8, 9...` (**`Count-to-Infinity`**)!' }
    ],
    equations: [{ formula: 'D_x(y) = \\min_v \\{ c(x, v) + D_v(y) \\}', meaning: 'معادلة **`Bellman-Ford`**: الحد الأدنى عبر جميع الجيران المباشرين $v$ للعقدة $x$.' }]
  },
  'autonomous-system': {
    verified: true,
    slidesCovered: [105, 106, 107, 108],
    problemSolved: 'يحل استحالة التوجيه المسطّح على الإنترنت كله عبر التجميع الهرمي في أنظمة مستقلة لحل مشكلتي **التوسع (`Scale`)** و**الاستقلالية الإدارية (`Administrative Autonomy`)**.',
    differences: '**`Intra-AS`** (داخل نفس الـ AS — كل راوتراته نفس البروتوكول) مقابل **`Inter-AS`** (بين الـ ASes عبر **`Gateway Routers`**).'
  },
  'intra-as-routing': {
    verified: true,
    slidesCovered: [109, 110, 111],
    problemSolved: 'يوفر توجيهاً داخلياً عالي الأداء وموثّقاً أمنياً وقابلاً للتوسع الهرمي (`Hierarchical OSPF`) داخل شبكات الشركات والجامعات والـ ISPs.',
    differences: '`RIP` (`RFC 1723`, DV كل 30s) و `EIGRP` (`RFC 7868`, سابقاً Cisco-proprietary حتى 2013) يعملان بـ DV؛ بينما **`OSPF` (`RFC 2328`)** و **`IS-IS` (معيار ISO)** يعملان بـ `Link-State (Dijkstra)`.',
    subConcepts: [
      { title: 'أنواع الراوترات الأربعة في Hierarchical OSPF (سلايد 5-111)', text: '(1) **`Local / Internal Routers`** (تبث LSAs داخل منطقتها فقط)، (2) **`Area Border Routers (ABRs)`** (تلخّص المسافات للعمود الفقري)، (3) **`Backbone Routers`** (تعمل في الـ Backbone)، (4) **`Boundary Router`** (يربط الـ AS بأنظمة مستقلة أخرى).' }
    ]
  },
  'inter-as-routing': {
    verified: true,
    slidesCovered: [113, 114, 115, 116, 117, 118, 119],
    problemSolved: 'يربط آلاف الأنظمة المستقلة العالمية معاً مع احترام سياسات كل شركة (`Import/Export Policy`) ومنع الحلقات عبر `AS-PATH`.',
    differences: '**`eBGP`** يجلب معلومات الوصول من الأنظمة المجاورة عبر راوترات البوابة؛ أما **`iBGP`** فينشر تلك المعلومات لجميع الراوترات الداخلية داخل نفس الـ AS. والـ `Inter-AS` يضع **السياسة (`Policy`)** فوق الأداء، عكس `Intra-AS`!',
    subConcepts: [
      { title: 'سياسات الاستيراد والتصدير في BGP (سلايد 5-116 → 5-118)', text: 'يقرر راوتر البوابة عبر **`Import Policy`** قبول أو رفض مسار مُعلَن (مثلاً: لا تمر عبر AS Y أبداً)، وتحدد سياسة الـ AS هل تُعيد الإعلان عن المسار لجيرانها الآخرين أم لا.' },
      { title: 'لماذا يختلف Intra-AS عن Inter-AS؟ (سلايد 5-119)', text: 'لـ 3 أسباب: **(1) `Policy`** (حاسمة بين الشركات، أقل أهمية داخل شركة واحدة)، **(2) `Scale`** (التوجيه الهرمي يقلص الجداول والتحديثات)، **(3) `Performance`** (الهدف الأول داخلياً، بينما السياسة تغلب خارجياً).' }
    ]
  },
  'hot-potato-routing': {
    verified: true,
    slidesCovered: [108, 116, 118],
    problemSolved: 'يحل مسألة اختيار بوابة الخروج المثلى للراوتر الداخلي عندما تتوفر عدة بوابات (`Gateway Routers`) تصل لنفس الوجهة الخارجية.',
    differences: 'يهتم **`Hot-Potato Routing`** بأقل تكلفة **داخلية (`Intra-AS`)** لإخراج الحزمة من الشبكة بأسرع وقت، دون النظر للتكلفة الخارجية بعد الخروج!'
  }
};
