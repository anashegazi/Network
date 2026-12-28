/**
 * Revision Center Data (7 Focused Study & Memory Tools — NOT a copy of the old Exam Bank!)
 * 1. Quick Revision (structured chapter cheat-sheets)
 * 2. Active Recall (short conceptual recall prompts)
 * 3. Flashcards (term ↔ intuitive definition)
 * 4. Compare Concepts (spot the exact difference drills)
 * 5. Explain It Yourself (Feynman-method rubrics with self-check criteria)
 * 6. Weak Concepts (dynamically driven from LocalStorage)
 * 7. Spaced Repetition (SM-2 lite scheduler over all concepts)
 */

export const QUICK_REVISION = [
  {
    chapter: 'Ch.1',
    title: 'المقدمة والأداء والطبقات (53 سلايد)',
    bullets: [
      'الإنترنت = شبكة من الشبكات (`ISPs`) تحكمها معايير `RFC` من `IETF`؛ والبروتوكول يحدد `Format + Order + Actions`.',
      'شبكات الوصول: `DSL` مخصص حتى `DSLAM` · `Cable HFC` مشترك بـ `FDM` حتى `CMTS` · `FTTH` ألياف للبيت · `Fiber` محصّن ضد `EM noise`.',
      '`Forwarding` (محلي بالراوتر) ≠ `Routing` (شامل من المصدر للوجهة).',
      'التأخيرات الـ 4: $d_{\\text{proc}} + d_{\\text{queue}} + d_{\\text{trans}}(L/R) + d_{\\text{prop}}(d/s)$. كثافة المرور $La/R > 1 \\Rightarrow$ طابور لا نهائي وفقد.',
      '`Throughput` = أضيق رابط $\\min(R_s, R_c)$ (والمشترك $N$ اتصالات: $\\min(R_s, R_c, R/N)$).',
      'التغليف: `Message → Segment → Datagram → Frame → Bits`. Host (5)، Router (3)، Switch (2). OSI يزيد `Presentation` و `Session`.'
    ]
  },
  {
    chapter: 'Ch.2',
    title: 'طبقة التطبيقات (52 سلايد)',
    bullets: [
      'تُكتب التطبيقات على `End Systems` فقط؛ وتحديد الـ `Process` يحتاج `IP + Port` عبر `Socket`. ميزة `P2P`: `Self-scalability`.',
      '`TCP` (ملفات، إيميل، ويب — بدون فقد) vs `UDP` (فيديو/صوت مباشر، ألعاب، `DNS` — ضد التأخير).',
      '`HTTP` فوق `TCP (80)` وهو `Stateless` و `Pull`: `Non-persistent` ($2\\text{RTT} + \\text{trans}$) مقابل `Persistent` (عدة كائنات على TCP واحد).',
      '`Cookies` (4 مكونات) تعالج كون HTTP `Stateless`؛ `Web Cache (Proxy)` يعمل كـ Client و Server معاً وله 3 فوائد.',
      'الإيميل: `SMTP` (`Push`, `TCP 25`, `7-bit ASCII`, ينتهي بـ `CRLF.CRLF`) بين السيرفرات؛ و `IMAP/HTTP` (`Pull`) لقراءة Bob من صندوقه.',
      '`DNS` (`UDP 53`): موزع هرمياً (`Local → Root [13/ICANN] → TLD → Authoritative`)؛ سجلات `A, NS, CNAME, MX`؛ `NAT` ليست من خدمات DNS.'
    ]
  },
  {
    chapter: 'Ch.3',
    title: 'طبقة النقل (57 سلايد)',
    bullets: [
      '`Transport` = `Process-to-Process` على الأطراف فقط؛ `Network` = `Host-to-Host`.',
      '`UDP` (`RFC 768`): بلا اتصال، هيدر **8 بايت** فقط، بلا مصافحة ولا تحكم ازدحام؛ الـ `Checksum` (جمع + `Wraparound` + `1\'s Complement`) حمايته ضعيفة.',
      'تطور `rdt`: `rdt2.0` فشل في تلف `ACK/NAK` ← حله `rdt2.1` برقمي تسلسل `(0, 1)` لأنه `Stop-and-Wait` ← `rdt3.0` أضاف `Timer` للفقد.',
      '`TCP`: هيدر 20–60B (`HLEN × 4`)، `Seq#` يعد بالبايت، `Cumulative ACK#` يطلب أول بايت ناقص، `Delayed ACK` حتى `500 ms`، و `Fast Retransmit` عند `3 Dup ACKs`.',
      '`Flow Control` يحمي ذاكرة المستقبل عبر `rwnd`؛ و `3-Way Handshake`: `SYN(x) → SYN-ACK(y, x+1) → ACK(y+1)`؛ والإغلاق بـ `FIN=1`.',
      '`TCP Congestion Control`: `Slow Start (×2)` حتى `ssthresh` ← `CA (+1)`. عند `Timeout`: `ssthresh=cwnd/2, cwnd=1`. عند `3 Dup ACKs (Reno)`: `cwnd=ssthresh`.'
    ]
  },
  {
    chapter: 'Ch.4',
    title: 'طبقة الشبكة الكاملة — Data Plane + Control Plane (121 سلايد)',
    bullets: [
      '`Data Plane` (`Forwarding` بالنانوثانية) vs `Control Plane` (`Routing`: `Per-Router` أو `SDN Remote Controller`). خدمة الإنترنت: `Best-Effort`.',
      'الراوتر: `Input Ports` (`LPM` في `TCAM` + `HOL Blocking`) → `Switch Fabric` (`Memory/Bus/Crossbar`) → `Output Ports` (`FIFO/Priority/RR/WFQ` و `Tail drop/ECN`).',
      '`IPv4` (`32-bit`, هيدر `20B` بلا `Port`، التجميع عند المستقبل فقط)، `CIDR (/x)`، `DHCP` (`DORA`, `UDP 67/68`)، `NAT` (مشاركة `Public IP` عبر `NAT Table`).',
      '`IPv6` (`128-bit`, هيدر `40B` ثابت — أُزيل: `No Checksum, No Fragmentation, No Options`) + `Tunneling` (حمل IPv6 داخل IPv4).',
      '`Link-State (Dijkstra)` تعقيد $O(n^2)$ وقت ورسائل، يبني شجرة أقصر مسار و `Forwarding Table`. `Distance-Vector (Bellman-Ford)` يقع في `Count-to-Infinity` و `Black-holing`.',
      '`AS` (`Scale + Autonomy`): `Intra-AS` للأداء (`RIP, EIGRP, OSPF [فوق IP + Areas/ABR], IS-IS`) · `Inter-AS` للسياسة (`BGP` = `Path Vector` فوق `TCP`: `eBGP/iBGP`, `AS-PATH`, `NEXT-HOP`, `Hot-Potato`) · `ICMP` (`8/0 Ping`, `0/0 Reply`, `3 Unreachable`, `11/0 TTL Expired`).'
    ]
  }
];

export const ACTIVE_RECALL = [
  { id: 'ar1', chapter: 'Ch.4', conceptId: 'routing', q: 'ما هو الجسر المباشر الذي يربط بين عملية Routing وعملية Forwarding؟ وما دور كل منهما معه؟', a: 'الجسر هو الـ Forwarding Table: عملية Routing (Control Plane) تحسبه وتبنيه، وعملية Forwarding (Data Plane) تقرؤه وتنفذه في النانوثانية لتمرير الحزمة.' },
  { id: 'ar2', chapter: 'Ch.4', conceptId: 'link-state-dijkstra', q: 'ماذا يحدث في خوارزمية Dijkstra بعد اختيار أصغر عقدة w وإضافتها إلى N\'؟', a: 'نحدّث كل جار v للعقدة w ليس في N\' بعد بالمعادلة: D(v) = min(D(v), D(w) + c(w,v))، وإذا صغرت التكلفة نحدّث p(v) = w.' },
  { id: 'ar3', chapter: 'Ch.4', conceptId: 'intra-as-routing', q: 'لماذا يعمل OSPF مباشرةً فوق IP بينما يعمل BGP فوق TCP؟', a: 'OSPF بروتوكول داخلي (Intra-AS) يبث إعلانات LSAs بسرعة ومصادقة مباشرة فوق IP، أما BGP فيتبادل جداول مسارات عالمية ضخمة بين شركات مختلفة عبر جلسات TCP شبه دائمة وموثوقة.' },
  { id: 'ar4', chapter: 'Ch.4', conceptId: 'autonomous-system', q: 'ما السببان الرئيسيان اللذان يمنعان تشغيل Dijkstra على الإنترنت كله كشبكة واحدة مسطحة؟', a: '1) قابلية التوسع (Scale): مليارات الوجهات لا تتسع في جدول أو خريطة واحدة. 2) الاستقلالية الإدارية (Administrative Autonomy): كل شركة تريد إدارة شبكتها وسياستها بحرية.' },
  { id: 'ar5', chapter: 'Ch.4', conceptId: 'hot-potato-routing', q: 'كيف يختار الراوتر بوابة الخروج في Hot-Potato Routing؟', a: 'يختار بوابة الخروج ذات أقل تكلفة داخلية (Least Intra-AS cost — من OSPF مثلاً) لإخراج الحزمة من شبكته بأسرع وقت دون الاهتمام بالتكلفة خارج الـ AS.' },
  { id: 'ar6', chapter: 'Ch.4', conceptId: 'router-architecture-hol', q: 'أين يحدث HOL Blocking داخل الراوتر؟ ولماذا يحصل أصلاً؟', a: 'يحدث في Input Port Queueing عندما تقف أول حزمة في طابور الدخول بانتظار مخرج مشغول، فتحبس الحزمة التي خلفها رغم أن مخرج تلك الحزمة فارغ تماماً!' },
  { id: 'ar7', chapter: 'Ch.4', conceptId: 'longest-prefix-matching', q: 'إذا طابق عنوان IP صفاً بـ 21 بت وصفاً بـ 24 بت في جدول التمرير، أيهما يُختار وما الذاكرة المنفّذة؟', a: 'يُختار صف الـ 24 بت (أطول بادئة مطابقة — Longest Prefix Matching)، وتُنفّذ في نبضة ساعة واحدة عبر ذاكرة TCAM.' },
  { id: 'ar8', chapter: 'Ch.4', conceptId: 'ipv6-tunneling', q: 'ما هي الـ 3 أشياء التي أُزيلت من هيدر IPv6 (40 بايت) مقارنةً بـ IPv4؟', a: '1) لا يوجد Header Checksum، 2) لا يوجد Fragmentation في الراوترات، 3) لا توجد Options داخل الهيدر الثابت.' },
  { id: 'ar9', chapter: 'Ch.4', conceptId: 'dhcp-dora', q: 'ما الرسائل الأربع في DHCP بالترتيب؟ وما الـ 4 معلومات التي يرجّعها السيرفر للعميل؟', a: 'الرسائل (DORA): Discover → Offer → Request → ACK. والمعلومات الـ 4: IP Address + Subnet Mask + First-hop Router (Gateway) + DNS Server.' },
  { id: 'ar10', chapter: 'Ch.4', conceptId: 'distance-vector-bellman-ford', q: 'ما الفرق بين Good News و Bad News في Distance-Vector؟ وما المقصود بـ Black-holing؟', a: 'الأخبار الجيدة (نقص التكلفة) تنتشر بسرعة، أما الأخبار السيئة (انقطاع رابط) فبطيئة وتسبب Count-to-Infinity. و Black-holing يحدث عندما يعلن راوتر مخترق تكلفة 0 لكل العالم فيبتلع حركة الشبكة كلها!' },
  { id: 'ar11', chapter: 'Ch.3', conceptId: 'tcp-congestion-control', q: 'في TCP Reno، ما الفرق بين رد الفعل عند Timeout وعند 3 Duplicate ACKs؟', a: 'في الحالتين ssthresh = floor(cwnd/2)؛ لكن عند Timeout يقع cwnd إلى 1 MSS (Slow Start)، أما عند 3 Dup ACKs فينزل إلى النصف فقط (cwnd = ssthresh) ويكمل Congestion Avoidance (+1).' },
  { id: 'ar12', chapter: 'Ch.3', conceptId: 'tcp-reliability', q: 'ما الفرق الجوهري بين Flow Control و Congestion Control؟', a: 'Flow Control يحمي ذاكرة المستقبل (RcvBuffer) عبر rwnd؛ بينما Congestion Control يحمي راوترات الشبكة عبر cwnd.' },
  { id: 'ar13', chapter: 'Ch.2', conceptId: 'http-web', q: 'لماذا صُمم HTTP كـ Stateless، وكيف تعوض المواقع ذلك لتتذكر عربة التسوق؟', a: 'ليكون بسيطاً وسريعاً وقابلاً للتوسع بدون تعقيد استعادة الجلسات المنهارة عند t\'؛ وتعوض المواقع ذلك باستخدام الـ Cookies (بمكوناتها الأربعة).' },
  { id: 'ar14', chapter: 'Ch.1', conceptId: 'delay-throughput', q: 'إذا ضاعفنا طول السلك (d)، هل يتغير d_trans أم d_prop؟ ولماذا؟', a: 'يتضاعف d_prop فقط (لأن d_prop = d/s يعتمد على المسافة)، بينما d_trans = L/R لا يتغير إطلاقاً لأنه يعتمد على حجم الحزمة وسرعة الرابط فقط!' }
];

export const FLASHCARDS = [
  { term: 'Routing', back: 'تحديد المسار الكامل (Source → Dest) على مستوى الشبكة كلها (Control Plane) لبناء Forwarding Table.', chapter: 'Ch.4', link: '#/concept/routing' },
  { term: 'Forwarding', back: 'نقل الحزمة محلياً داخل راوتر واحد (Input → Output) في النانوثانية (Data Plane).', chapter: 'Ch.4', link: '#/concept/forwarding' },
  { term: 'Forwarding Table', back: 'جدول داخل الراوتر يربط Destination Prefix بالبوابة التالية (Outgoing Link / Next Hop).', chapter: 'Ch.4', link: '#/concept/forwarding-table' },
  { term: 'Longest Prefix Matching', back: 'اختيار الصف صاحب أكبر عدد من البتات المطابقة من اليسار — يُنفَّذ في نبضة واحدة عبر TCAM.', chapter: 'Ch.4', link: '#/concept/longest-prefix-matching' },
  { term: 'Dijkstra\'s Algorithm', back: 'خوارزمية Link-State لحساب أقصر مسار بمعادلة D(v) = min(D(v), D(w) + c(w,v)) — تعقيدها O(n²).', chapter: 'Ch.4', link: '#/concept/link-state-dijkstra' },
  { term: 'OSPF', back: 'بروتوكول Intra-AS مفتوح يستخدم Link-State (Dijkstra) مباشرةً فوق IP مع مصادقة أمنية ودعم Hierarchical Areas.', chapter: 'Ch.4', link: '#/protocol/ospf' },
  { term: 'BGP', back: '«غراء الإنترنت» — بروتوكول Inter-AS الوحيد بنظام Path Vector فوق TCP (eBGP خارجي + iBGP داخلي) يركز على السياسة.', chapter: 'Ch.4', link: '#/protocol/bgp' },
  { term: 'AS-PATH & NEXT-HOP', back: 'أهم صفتين في إعلانات BGP: قائمة الـ ASes (لمنع الدوران) وعنوان راوتر البوابة التالي.', chapter: 'Ch.4', link: '#/concept/inter-as-routing' },
  { term: 'Hot-Potato Routing', back: 'اختيار بوابة الخروج ذات أقل تكلفة داخلية (Intra-AS) للتخلص من الحزمة بأسرع ما يمكن.', chapter: 'Ch.4', link: '#/concept/hot-potato-routing' },
  { term: 'Bellman-Ford (DV)', back: 'D_x(y) = min_v { c(x,v) + D_v(y) } — أساس Distance-Vector (RIP)، تعاني من Count-to-Infinity و Black-holing.', chapter: 'Ch.4', link: '#/concept/distance-vector-bellman-ford' },
  { term: 'HOL Blocking', back: 'حجب مقدمة الطابور في Input Port Queueing عندما تحبس أول حزمة الحزم خلفها رغم فراغ مخارجها.', chapter: 'Ch.4', link: '#/concept/router-architecture-hol' },
  { term: 'DHCP (DORA)', back: 'Discover → Offer → Request → ACK فوق UDP (67/68) لمنح IP + Mask + Gateway + DNS تلقائياً.', chapter: 'Ch.4', link: '#/concept/dhcp-dora' },
  { term: 'NAT', back: 'مشاركة عنوان Public IP واحد لعدة أجهزة داخلية (Private IPs) عبر جدول ترجمة (IP, Port).', chapter: 'Ch.4', link: '#/concept/nat-translation' },
  { term: 'IPv6 Tunneling', back: 'تغليف حزمة IPv6 (128-bit, 40B) كـ Payload داخل حزمة IPv4 لعبور راوترات قديمة.', chapter: 'Ch.4', link: '#/concept/ipv6-tunneling' },
  { term: 'ICMP', back: 'بروتوكول إبلاغ الأخطاء والتشخيص فوق IP مباشرة: 8/0 (Ping Req)، 0/0 (Reply)، 3 (Unreachable)، 11/0 (TTL Expired).', chapter: 'Ch.4', link: '#/protocol/icmp' },
  { term: 'TCP 3-Way Handshake', back: 'SYN(x) → SYN-ACK(y, ACK=x+1) → ACK(y+1) لفتح الاتصال قبل نقل البيانات (والإغلاق بـ FIN=1).', chapter: 'Ch.3', link: '#/concept/tcp-reliability' },
  { term: 'Fast Retransmit', back: 'إعادة إرسال الحزمة المفقودة فوراً عند استلام 3 Duplicate ACKs بدون انتظار الـ Timeout.', chapter: 'Ch.3', link: '#/concept/tcp-reliability' },
  { term: 'TCP Reno vs. Tahoe', back: 'عند 3 Dup ACKs: Reno ينزل إلى النصف (ssthresh) ويكمل +1؛ Tahoe يقع إلى 1 MSS كالـ Timeout.', chapter: 'Ch.3', link: '#/concept/tcp-congestion-control' },
  { term: 'UDP Header & Checksum', back: 'هيدر 8 بايت فقط (4 حقول × 16 بت)؛ Checksum = جمع + Wraparound + 1\'s Complement (حماية ضعيفة).', chapter: 'Ch.3', link: '#/concept/udp-checksum' },
  { term: 'DNS Records (A, NS, CNAME, MX)', back: 'A: اسم→IP · NS: Authoritative server · CNAME: اسم مستعار→حقيقي · MX: سيرفر إيميل.', chapter: 'Ch.2', link: '#/concept/dns-system' },
  { term: 'SMTP vs. HTTP', back: 'SMTP = Push + 7-bit ASCII + CRLF.CRLF + Multipart؛ HTTP = Pull + كل كائن في رد منفصل.', chapter: 'Ch.2', link: '#/protocol/smtp' },
  { term: 'Non-persistent vs. Persistent HTTP', back: 'Non-persistent يفتح TCP لكل ملف (2RTT+trans)؛ Persistent يرسل عدة ملفات عبر TCP واحد مفتوح.', chapter: 'Ch.2', link: '#/concept/http-web' },
  { term: 'd_trans vs. d_prop', back: 'd_trans = L/R (دفع البتات على السلك) · d_prop = d/s (سفر الإشارة عبر المسافة).', chapter: 'Ch.1', link: '#/concept/delay-throughput' },
  { term: 'Encapsulation Order', back: 'Message (App) → Segment (Transport) → Datagram (Network) → Frame (Link) → Bits (Physical).', chapter: 'Ch.1', link: '#/concept/protocol-layering' }
];

export const COMPARE_DRILLS = [
  {
    prompt: 'أي مصطلح يصف نقل الحزمة محلياً داخل راوتر واحد من بوابة الدخول إلى بوابة الخروج بالنانوثانية؟',
    options: ['Forwarding (Data Plane)', 'Routing (Control Plane)'],
    correct: 0,
    why: 'Forwarding محلي وسريع داخل الراوتر الواحد، بينما Routing شامل لتخطيط المسار وبناء الجدول.'
  },
  {
    prompt: 'أي بروتوكول يعمل مباشرةً فوق IP (بدون TCP/UDP) ويستخدم خوارزمية Dijkstra؟',
    options: ['OSPF', 'BGP', 'RIP'],
    correct: 0,
    why: 'OSPF يعمل مباشرة فوق IP (Link-State / Dijkstra)، بينما BGP فوق TCP (Path-Vector) و RIP فوق UDP (Distance-Vector).'
  },
  {
    prompt: 'في التوجيه عبر الإنترنت، أيهما يضع السياسة والعقود التجارية (Policy) فوق الأداء؟',
    options: ['Intra-AS Routing (OSPF / RIP)', 'Inter-AS Routing (BGP)'],
    correct: 1,
    why: 'داخل الشركة الواحدة (Intra-AS) نركز على الأداء، أما بين الشركات (Inter-AS / BGP) فالسياسة هي الأولوية الأولى.'
  },
  {
    prompt: 'أي جزء من BGP ينشر المعلومات الخارجية إلى الراوترات الداخلية داخل نفس الـ AS؟',
    options: ['eBGP (External BGP)', 'iBGP (Internal BGP)'],
    correct: 1,
    why: 'eBGP يجلب الأخبار من الـ ASes المجاورة، و iBGP ينشرها داخلياً لكل راوترات نفس الـ AS.'
  },
  {
    prompt: 'أي عائلة خوارزميات توجيه تعاني من Count-to-Infinity و Black-holing عند أعطال الروابط أو راوتر مخترق؟',
    options: ['Link-State (Dijkstra)', 'Distance-Vector (Bellman-Ford)'],
    correct: 1,
    why: 'في Distance-Vector يصدق كل راوتر جداول جيرانه مباشرة، فتنتشر الأخبار السيئة ببطء وتنتشر أكاذيب الراوتر المخترق للشبكة كلها.'
  },
  {
    prompt: 'في TCP، أي آلية تحمي ذاكرة المستقبل (RcvBuffer) باستخدام الحقل rwnd؟',
    options: ['Flow Control', 'Congestion Control'],
    correct: 0,
    why: 'Flow Control يحمي المستقبل عبر rwnd، بينما Congestion Control يحمي راوترات الشبكة عبر cwnd.'
  },
  {
    prompt: 'عند استلام 3 Duplicate ACKs، أيهما يُخفّض cwnd إلى النصف فقط (ssthresh) ولا يسقط إلى 1؟',
    options: ['TCP Reno', 'TCP Tahoe'],
    correct: 0,
    why: 'TCP Reno يميّز بين 3 Dup ACKs (النصف) والـ Timeout (إلى 1)، بينما TCP Tahoe يسقط إلى 1 في الحالتين.'
  },
  {
    prompt: 'أي بروتوكول بريد يُستخدم لنقل الرسالة بين سيرفر Alice وسيرفر Bob (Push)؟',
    options: ['SMTP', 'IMAP'],
    correct: 0,
    why: 'SMTP هو بروتوكول الدفع بين السيرفرات (TCP 25)، بينما IMAP لقراءة Bob من صندوقه فقط!'
  },
  {
    prompt: 'في استعلام DNS، في أي نمط يتولى السيرفر مهمة السؤال بالنيابة عنك ويعيد لك الإجابة النهائية؟',
    options: ['Iterated Query', 'Recursive Query'],
    correct: 1,
    why: 'في Recursive يحمل السيرفر عبء الاستعلام بالنيابة عنك، أما في Iterated فيعطيك اسم السيرفر التالي لتسأله بنفسك.'
  },
  {
    prompt: 'أي تأخير يعتمد فقط على المسافة d وسرعة الإشارة s ولا يتأثر بحجم الحزمة L؟',
    options: ['Transmission Delay (d_trans)', 'Propagation Delay (d_prop)'],
    correct: 1,
    why: 'd_prop = d/s يعتمد على طول السلك وسرعة الانتشار فقط؛ أما d_trans = L/R فيعتمد على حجم الحزمة وسرعة الرابط.'
  }
];

export const EXPLAIN_IT_YOURSELF = [
  {
    id: 'eiy-routing-chain',
    conceptId: 'link-state-dijkstra',
    title: 'اشرح بكلماتك: كيف تتحول خريطة الشبكة عبر OSPF و Dijkstra إلى Forwarding Table؟',
    prompt: 'تخيّل بتشرح لزميلك لأول مرة العلاقة بين OSPF و Link-State و Dijkstra و Forwarding Table و Forwarding.',
    checklist: [
      'ذكرت أن OSPF يعمل داخل نفس النظام المستقل (Intra-AS) ويبث حالة الروابط (LSAs) مباشرة فوق IP.',
      'وضّحت أن كل راوتر يصبح لديه خريطة الشبكة كاملة، ثم يشغّل خوارزمية Dijkstra لحساب أقصر مسار لكل عقدة.',
      'شرحت أن ناتج Dijkstra (شجرة أقصر مسار) يُستخدم لبناء جدول التمرير (Forwarding Table) بتسجيل أول بوابة/قفزة (Next Hop) فقط لكل وجهة.',
      'فرّقت بين دور Routing (بناء الجدول بالمللي ثانية) ودور Forwarding (قراءة الجدول وتمرير الحزمة بالنانوثانية).'
    ]
  },
  {
    id: 'eiy-bgp-as',
    conceptId: 'inter-as-routing',
    title: 'اشرح بكلماتك: لماذا نحتاج Autonomous Systems (AS) وبروتوكول BGP معاً؟',
    prompt: 'اشرح لماذا لم نكتفِ بـ OSPF للإنترنت كله، وما الفرق بين eBGP و iBGP ودور AS-PATH و Hot-Potato.',
    checklist: [
      'ذكرت سببي وجود الـ AS: قابلية التوسع (Scale) والاستقلالية الإدارية (Administrative Autonomy).',
      'وضّحت أن BGP هو بروتوكول Inter-AS الوحيد ويعمل بنظام Path Vector فوق TCP ويركز على السياسة (Policy).',
      'فرّقت بين eBGP (جلب أخبار الشبكات من الأنظمة المجاورة) و iBGP (نشرها للراوترات الداخلية داخل نفس الـ AS).',
      'ذكرت دور AS-PATH في منع الدوران، وفكرة Hot-Potato Routing (اختيار أقرب بوابة خروج داخلية).'
    ]
  },
  {
    id: 'eiy-lpm-hol',
    conceptId: 'router-architecture-hol',
    title: 'اشرح بكلماتك: ماذا يحدث لحزمة IP من لحظة دخولها الراوتر حتى خروجها؟',
    prompt: 'صف رحلة الحزمة عبر Input Port و Switch Fabric و Output Port، مع توضيح LPM و HOL Blocking.',
    checklist: [
      'ذكرت الأجزاء الثلاثة: Input Ports، Switch Fabric (Memory/Bus/Crossbar)، و Output Ports.',
      'شرحت قاعدة Longest Prefix Matching (اختيار أكبر عدد بتات مطابقة من اليسار) وتنفيذها في TCAM.',
      'وضّحت أن HOL Blocking يحدث في Input Port Queueing عندما تحبس أول حزمة من خلفها رغم فراغ مخرجهم.',
      'ذكرت سياسات الجدولة عند الخروج (FIFO, Priority, Round Robin, WFQ) وأن ECN ليس سياسة جدولة.'
    ]
  },
  {
    id: 'eiy-nat-dhcp',
    conceptId: 'nat-translation',
    title: 'اشرح بكلماتك: كيف يحصل جهازك على IP بـ DHCP وكيف يتصل بالإنترنت عبر NAT؟',
    prompt: 'احكِ القصة الكاملة من لحظة فتح الواي فاي حتى وصول رد موقع ويب لجهازك.',
    checklist: [
      'ذكرت خطوات DHCP الأربع (DORA: Discover, Offer, Request, ACK) فوق UDP (67/68) والمعلومات الأربعة التي يعيدها.',
      'وضّحت أن NAT يسمح لعدة أجهزة داخلية (Private IPs) بمشاركة عنوان Public IP واحد.',
      'شرحت كيف يبدّل راوتر NAT المصدر (Src IP, Port) في الذهاب ويسجله في NAT Translation Table ثم يبدّل الوجهة (Dest) في الرجوع.'
    ]
  },
  {
    id: 'eiy-tcp-cc',
    conceptId: 'tcp-congestion-control',
    title: 'اشرح بكلماتك: كيف يضبط TCP سرعته (cwnd) في Slow Start و Congestion Avoidance؟',
    prompt: 'اشرح القواعد الأربع لـ TCP Reno والفرق بينها وبين TCP Tahoe، وكيف تحسب معدل الإرسال.',
    checklist: [
      'ذكرت أن cwnd يبدأ بـ 1 MSS ويتضاعف (×2) في Slow Start حتى يصل إلى ssthresh (دون تجاوزه).',
      'ذكرت أنه بعد ssthresh يزيد خطياً (+1 MSS كل RTT) في Congestion Avoidance.',
      'فرّقت بين Timeout (ssthresh = cwnd/2 و cwnd = 1) وبين 3 Dup ACKs في Reno (cwnd = ssthresh) مقارنةً بـ Tahoe (1 في الحالتين).',
      'ذكرت معادلة معدل الإرسال التقريبي: Rate ≈ cwnd / RTT.'
    ]
  },
  {
    id: 'eiy-dns',
    conceptId: 'dns-system',
    title: 'اشرح بكلماتك: كيف يترجم DNS اسم موقع إلى IP ولماذا ليس مركزياً؟',
    prompt: 'اذكر طبقات DNS الأربع، الفرق بين Iterated و Recursive، والسجلات الأربعة (A, NS, CNAME, MX).',
    checklist: [
      'ذكرت أسباب عدم المركزية (نقطة فشل وحيدة، الزحمة، المسافة، الصيانة).',
      'ذكرت التسلسل الهرمي: Local DNS → Root (13/ICANN) → TLD → Authoritative.',
      'فرّقت بين Iterated (يرد بعنوان السيرفر التالي) و Recursive (يسأل بالنيابة عنك).',
      'ميّزت بين السجلات الأربع A / NS / CNAME / MX وتذكّرت أن NAT ليست من خدمات DNS.'
    ]
  }
];
