/**
 * Knowledge Graph (Nodes + Typed Directed Edges),
 * Hierarchical Concept Connections Tree,
 * and "How Concepts Connect" Deep Pedagogical Q&As.
 */

export const KG_GROUPS = {
  routing: { label: 'Routing & Control Plane', ar: 'التوجيه ومستوى التحكم', color: '#38bdf8', bg: '#0c2742' },
  dataplane: { label: 'Network Data Plane', ar: 'الراوتر والـ IP', color: '#34d399', bg: '#0b2d26' },
  transport: { label: 'Transport Layer', ar: 'طبقة النقل', color: '#a78bfa', bg: '#211842' },
  app: { label: 'Application Layer', ar: 'طبقة التطبيقات', color: '#f59e0b', bg: '#38240b' },
  core: { label: 'Core Foundations', ar: 'أساسيات الأداء والطبقات', color: '#94a3b8', bg: '#1a2335' }
};

export const KG_NODES = [
  // Routing & Control Plane (Center Showcase — coordinates carefully placed for crystal-clear reading!)
  { id: 'routing', label: 'Routing', ar: 'التوجيه (Control Plane)', group: 'routing', x: 430, y: 55, link: '#/concept/routing', summary: 'تخطيط المسارات على مستوى الشبكة كلها وبناء جداول التمرير.' },
  { id: 'intra-as', label: 'Intra-AS Routing', ar: 'التوجيه الداخلي', group: 'routing', x: 225, y: 145, link: '#/concept/intra-as-routing', summary: 'التوجيه داخل نفس النظام المستقل (التركيز على الأداء).' },
  { id: 'inter-as', label: 'Inter-AS Routing', ar: 'التوجيه بين الأنظمة', group: 'routing', x: 640, y: 145, link: '#/concept/inter-as-routing', summary: 'التوجيه بين شركات وأنظمة مستقلة مختلفة (التركيز على السياسة).' },
  { id: 'as', label: 'Autonomous System (AS)', ar: 'نظام مستقل', group: 'routing', x: 430, y: 145, link: '#/concept/autonomous-system', summary: 'تجميع الراوترات تحت إدارة واحدة لحل مشكلتي Scale و Autonomy.' },
  { id: 'link-state', label: 'Link-State Routing', ar: 'توجيه حالة الروابط', group: 'routing', x: 110, y: 245, link: '#/concept/link-state-dijkstra', summary: 'يمتلك فيها كل راوتر خريطة الشبكة كاملة عبر البث.' },
  { id: 'distance-vector', label: 'Distance-Vector', ar: 'متجه المسافات', group: 'routing', x: 325, y: 245, link: '#/concept/distance-vector-bellman-ford', summary: 'يسأل فيها كل راوتر جيرانه المباشرين فقط (Bellman-Ford).' },
  { id: 'dijkstra', label: 'Dijkstra Algorithm', ar: 'خوارزمية ديكسترا', group: 'routing', x: 110, y: 350, link: '#/concept/link-state-dijkstra', summary: 'تحسب أقصر/أرخص مسار من عقدة البداية لكل العقد بتعقيد O(n²).' },
  { id: 'ospf', label: 'OSPF', ar: 'بروتوكول OSPF', group: 'routing', x: 265, y: 350, link: '#/protocol/ospf', summary: 'أشهر بروتوكول Intra-AS يعمل فوق IP مباشرة ويستخدم Dijkstra.' },
  { id: 'rip', label: 'RIP', ar: 'بروتوكول RIP', group: 'routing', x: 415, y: 350, link: '#/protocol/rip', summary: 'بروتوكول Intra-AS بسيط يستخدم Distance-Vector كل 30 ثانية.' },
  { id: 'bgp', label: 'BGP (eBGP / iBGP)', ar: 'بروتوكول BGP', group: 'routing', x: 640, y: 245, link: '#/protocol/bgp', summary: '«غراء الإنترنت» — بروتوكول Path Vector يعمل فوق TCP.' },
  { id: 'hot-potato', label: 'Hot-Potato Routing', ar: 'البطاطا السخنة', group: 'routing', x: 785, y: 350, link: '#/concept/hot-potato-routing', summary: 'اختيار بوابة الخروج ذات أقل تكلفة داخلية (Intra-AS).' },
  { id: 'shortest-path', label: 'Shortest Path Tree', ar: 'شجرة أقصر مسار', group: 'routing', x: 110, y: 455, link: '#/visual/dijkstra-sim', summary: 'الشجرة الناتجة من Dijkstra التي تحدد أفضل مسار لكل وجهة.' },

  // Data Plane
  { id: 'forwarding-table', label: 'Forwarding Table', ar: 'جدول التمرير', group: 'dataplane', x: 325, y: 455, link: '#/concept/forwarding-table', summary: 'الجدول الذي يربط بين بادئة الوجهة وبوابة الخروج (Next Hop).' },
  { id: 'forwarding', label: 'Forwarding', ar: 'التمرير المحلي', group: 'dataplane', x: 525, y: 455, link: '#/concept/forwarding', summary: 'نقل الحزمة محلياً داخل الراوتر بالنانوثانية (Data Plane).' },
  { id: 'lpm', label: 'Longest Prefix Match', ar: 'أطول بادئة مطابقة', group: 'dataplane', x: 525, y: 555, link: '#/concept/longest-prefix-matching', summary: 'اختيار الصف الأدق (أكبر عدد بتات مطابقة) داخل ذاكرة TCAM.' },
  { id: 'ipv4-cidr', label: 'IPv4 & Subnets/CIDR', ar: 'العنونة والتقسيم', group: 'dataplane', x: 325, y: 555, link: '#/concept/ipv4-subnetting-cidr', summary: 'عناوين 32 بت وتقسيم الشبكات بصيغة a.b.c.d/x.' },
  { id: 'dhcp', label: 'DHCP (DORA)', ar: 'توزيع الـ IP تلقائياً', group: 'dataplane', x: 110, y: 555, link: '#/concept/dhcp-dora', summary: 'منح IP + Mask + Gateway + DNS تلقائياً فوق UDP (67/68).' },
  { id: 'nat', label: 'NAT', ar: 'ترجمة العناوين', group: 'dataplane', x: 740, y: 555, link: '#/concept/nat-translation', summary: 'مشاركة Public IP واحد لعدة أجهزة داخلية عبر NAT Table.' },
  { id: 'ipv6', label: 'IPv6 & Tunneling', ar: 'الجيل السادس والنفق', group: 'dataplane', x: 740, y: 455, link: '#/concept/ipv6-tunneling', summary: 'عناوين 128 بت وهيدر 40B ثابت + تغليف داخل IPv4.' },

  // Transport, App & Core
  { id: 'tcp', label: 'TCP', ar: 'النقل الموثوق', group: 'transport', x: 640, y: 350, link: '#/protocol/tcp', summary: 'نقل موثوق مرتب مع 3-Way Handshake و Flow & Congestion Control.' },
  { id: 'udp', label: 'UDP', ar: 'النقل السريع الخفيف', group: 'transport', x: 110, y: 655, link: '#/protocol/udp', summary: 'نقل سريع بلا اتصال بهيدر 8 بايت فقط (DNS, DHCP, VoIP).' },
  { id: 'tcp-cc', label: 'TCP Congestion Ctrl', ar: 'التحكم بالازدحام', group: 'transport', x: 785, y: 245, link: '#/concept/tcp-congestion-control', summary: 'ضبط cwnd عبر Slow Start و Congestion Avoidance (Reno vs Tahoe).' },
  { id: 'dns', label: 'DNS', ar: 'دليل الأسماء', group: 'app', x: 325, y: 655, link: '#/concept/dns-system', summary: 'ترجمة أسماء المواقع إلى عناوين IP عبر هرمية Root → TLD → Auth.' },
  { id: 'http', label: 'HTTP & Web Cache', ar: 'الويب والكوكيز', group: 'app', x: 525, y: 655, link: '#/concept/http-web', summary: 'بروتوكول الويب Stateless فوق TCP مع Persistent و Cookies و Proxy.' },
  { id: 'delay-tp', label: 'Delay & Throughput', ar: 'التأخير والسرعة', group: 'core', x: 740, y: 655, link: '#/concept/delay-throughput', summary: 'd_trans = L/R · d_prop = d/s · Bottleneck Throughput.' }
];

export const KG_EDGES = [
  // Exact exemplar Dijkstra relationships requested by the user!
  { from: 'dijkstra', to: 'link-state', label: 'موجودة في', detail: 'خوارزمية Dijkstra هي المحرك الأساسي داخل عائلة Link-State Routing.' },
  { from: 'ospf', to: 'dijkstra', label: 'يستخدمها', detail: 'بروتوكول OSPF يشغّل خوارزمية Dijkstra على خريطة الروابط الكاملة (LSAs).' },
  { from: 'dijkstra', to: 'shortest-path', label: 'تحسب', detail: 'تساعد Dijkstra في حساب شجرة أقصر/أرخص مسار (Shortest Path Tree) لكل عقدة.' },
  { from: 'shortest-path', to: 'forwarding-table', label: 'ناتجها يبني', detail: 'ناتج شجرة أقصر مسار يُستخدم مباشرةً في بناء جدول التمرير (Forwarding Table) باختيار أول رابط (Next Hop).' },

  // Routing hierarchy & connections
  { from: 'routing', to: 'intra-as', label: 'ينقسم إلى', detail: 'التوجيه داخل نفس النظام المستقل (التركيز على الأداء).' },
  { from: 'routing', to: 'inter-as', label: 'ينقسم إلى', detail: 'التوجيه بين أنظمة مستقلة مختلفة (التركيز على السياسة).' },
  { from: 'routing', to: 'as', label: 'يتوسع عبر', detail: 'تقسيم الإنترنت إلى Autonomous Systems يجعل التوجيه قابلاً للتوسع.' },
  { from: 'intra-as', to: 'link-state', label: 'يدعم عائلة', detail: 'تستخدم أنظمة Intra-AS الحديثة Link-State مثل OSPF و IS-IS.' },
  { from: 'intra-as', to: 'distance-vector', label: 'يدعم عائلة', detail: 'تستخدم أنظمة Intra-AS البسيطة Distance-Vector مثل RIP.' },
  { from: 'link-state', to: 'ospf', label: 'يطبّقها', detail: 'OSPF هو أشهر تطبيق عملي لـ Link-State Routing.' },
  { from: 'distance-vector', to: 'rip', label: 'يطبّقها', detail: 'RIP يطبّق معادلة Bellman-Ford (Distance-Vector) كل 30 ثانية.' },
  { from: 'inter-as', to: 'bgp', label: 'بروتوكوله الوحيد', detail: 'BGP هو البروتوكول القياسي الوحيد للـ Inter-AS Routing في الإنترنت.' },
  { from: 'as', to: 'bgp', label: 'يربطها ببعض', detail: 'BGP هو «غراء الإنترنت» الذي يربط الـ ASes المختلفة عبر eBGP و iBGP.' },
  { from: 'bgp', to: 'tcp', label: 'يعمل فوق', detail: 'تُرسل رسائل BGP فوق اتصال TCP شبه دائم لضمان الموثوقية.' },
  { from: 'bgp', to: 'hot-potato', label: 'يستخدم', detail: 'عند تعدد البوابات، يختار الراوتر أقرب بوابة خروج داخلية عبر Hot-Potato.' },
  { from: 'ospf', to: 'hot-potato', label: 'يزوّد بالتكلفة', detail: 'OSPF يحسب التكلفة الداخلية (Intra-AS) التي يعتمد عليها Hot-Potato Routing.' },
  { from: 'ospf', to: 'forwarding-table', label: 'يملأ', detail: 'OSPF يبني صفوف الوجهات الداخلية في الـ Forwarding Table.' },
  { from: 'bgp', to: 'forwarding-table', label: 'يملأ', detail: 'BGP يزود الـ Forwarding Table ببوابات الوجهات الخارجية خارج الـ AS.' },

  // Data plane connections
  { from: 'forwarding-table', to: 'forwarding', label: 'يقرؤه', detail: 'يقرأ الـ Data Plane جدول التمرير لتمرير كل حزمة في النانوثانية.' },
  { from: 'forwarding', to: 'lpm', label: 'يطبّق قاعدة', detail: 'عند تطابق أكثر من صف في الجدول، يُختار أطول تطابق (LPM في ذاكرة TCAM).' },
  { from: 'ipv4-cidr', to: 'lpm', label: 'تستلزم', detail: 'التقسيم الهرمي CIDR (/x) يجعل قاعدة Longest Prefix Matching ضرورية.' },
  { from: 'dhcp', to: 'ipv4-cidr', label: 'يوزع عناوين', detail: 'يمنح DHCP الأجهزة عناوين IPv4 و Subnet Mask و Gateway و DNS تلقائياً.' },
  { from: 'dhcp', to: 'udp', label: 'يعمل فوق', detail: 'تُرسل رسائل DHCP DORA فوق UDP (بورت 67/68).' },
  { from: 'ipv4-cidr', to: 'nat', label: 'أطال عمرها', detail: 'NAT يسمح لعدة أجهزة بمشاركة عنوان IPv4 عام واحد.' },
  { from: 'ipv4-cidr', to: 'ipv6', label: 'تتطور إلى', detail: 'نفاد عناوين IPv4 (32-bit) دفع لتطوير IPv6 (128-bit) والتعايش عبر Tunneling.' },

  // Transport & App connections
  { from: 'tcp', to: 'tcp-cc', label: 'يدير الازدحام بـ', detail: 'TCP يحمي راوترات الشبكة من الاختناق عبر Slow Start و AIMD.' },
  { from: 'http', to: 'tcp', label: 'يعمل فوق', detail: 'HTTP/1.1 و HTTP/2 يعملان فوق TCP (منفذ 80) للموثوقية.' },
  { from: 'dns', to: 'udp', label: 'يعمل فوق', detail: 'DNS يستخدم UDP (منفذ 53) لسرعة الاستعلامات القصيرة بلا مصافحة.' },
  { from: 'http', to: 'dns', label: 'يستعلم أولاً من', detail: 'قبل فتح اتصال HTTP، يستعلم المتصفح من DNS لتحويل اسم الموقع إلى IP.' },
  { from: 'tcp-cc', to: 'delay-tp', label: 'يؤثر على', detail: 'معدل إرسال TCP التقريبي يرتبط بزمن الرحلة: cwnd / RTT.' }
];

export const CONCEPT_TREE = [
  {
    label: 'Routing (Control Plane)',
    ar: 'التوجيه ومستوى التحكم',
    link: '#/concept/routing',
    children: [
      {
        label: 'Intra-AS Routing (IGP)',
        ar: 'التوجيه داخل النظام المستقل',
        link: '#/concept/intra-as-routing',
        children: [
          { label: 'RIP (Distance-Vector / Bellman-Ford)', ar: 'كل 30 ثانية', link: '#/protocol/rip' },
          {
            label: 'OSPF',
            ar: 'مباشر فوق IP + أمان',
            link: '#/protocol/ospf',
            children: [
              { label: 'Link-State Routing', ar: 'خريطة كاملة للروابط', link: '#/concept/link-state-dijkstra' },
              { label: 'Dijkstra Algorithm', ar: 'حساب أقصر مسار O(n²)', link: '#/concept/link-state-dijkstra' },
              { label: 'Hierarchical OSPF (Local Areas · Backbone · ABR)', ar: 'التقسيم الهرمي للمناطق', link: '#/visual/ospf-areas' }
            ]
          },
          { label: 'EIGRP', ar: 'بروتوكول Cisco المتطور', link: '#/protocol/eigrp' },
          { label: 'IS-IS', ar: 'معيار ISO (Link-State)', link: '#/protocol/isis' }
        ]
      },
      {
        label: 'Inter-AS Routing (EGP)',
        ar: 'التوجيه بين الأنظمة المستقلة',
        link: '#/concept/inter-as-routing',
        children: [
          {
            label: 'BGP (Border Gateway Protocol)',
            ar: 'غراء الإنترنت — فوق TCP',
            link: '#/protocol/bgp',
            children: [
              { label: 'Path Vector', ar: 'توجيه بمتجه المسار', link: '#/compare/dv-vs-ls-vs-pv' },
              { label: 'AS-PATH & NEXT-HOP', ar: 'منع الدوران وتحديد البوابة', link: '#/concept/inter-as-routing' },
              { label: 'eBGP vs. iBGP', ar: 'خارجي بين الـ ASes وداخلي داخل الـ AS', link: '#/compare/ebgp-vs-ibgp' },
              { label: 'Hot-Potato Routing', ar: 'أقرب بوابة خروج بأقل تكلفة داخلية', link: '#/concept/hot-potato-routing' }
            ]
          }
        ]
      }
    ]
  },
  {
    label: 'Network Data Plane (Inside the Router & IP)',
    ar: 'مستوى البيانات وجوه الراوتر والـ IP',
    link: '#/concept/forwarding',
    children: [
      { label: 'Forwarding & Forwarding Table', ar: 'التمرير المحلي في النانوثانية', link: '#/concept/forwarding-table' },
      { label: 'Longest Prefix Matching & TCAM', ar: 'أطول بادئة مطابقة في نبضة واحدة', link: '#/concept/longest-prefix-matching' },
      { label: 'Router Architecture (Input · Switch Fabric · HOL · WFQ)', ar: 'معمارية الراوتر والجدولة', link: '#/concept/router-architecture-hol' },
      { label: 'IPv4, Subnets & CIDR (/x)', ar: 'العنونة وتقسيم الشبكات', link: '#/concept/ipv4-subnetting-cidr' },
      { label: 'DHCP (DORA) & NAT Table', ar: 'التوزيع التلقائي ومشاركة الـ IP', link: '#/concept/dhcp-dora' },
      { label: 'IPv6 (128-bit, 40B) & Tunneling', ar: 'الجيل السادس والنفق عبر IPv4', link: '#/concept/ipv6-tunneling' }
    ]
  },
  {
    label: 'Transport & Application Layers',
    ar: 'طبقتا النقل والتطبيقات',
    link: '#/concept/protocol-layering',
    children: [
      { label: 'TCP (Reliability, Seq/ACK, 3-Way Handshake, Flow & Congestion Control)', ar: 'النقل الموثوق والتحكم بالازدحام', link: '#/concept/tcp-reliability' },
      { label: 'UDP & 16-bit Checksum', ar: 'النقل السريع الخفيف (8B)', link: '#/concept/udp-checksum' },
      { label: 'HTTP (Persistent / Non-persistent, Cookies, Web Cache)', ar: 'الويب والكوكيز والكاش', link: '#/concept/http-web' },
      { label: 'DNS Hierarchy & Email (SMTP / IMAP)', ar: 'دليل الأسماء والإيميل', link: '#/concept/dns-system' }
    ]
  }
];

export const HOW_CONCEPTS_CONNECT = [
  {
    id: 'conn-ospf-dijkstra',
    question: 'What is the relationship between OSPF and Dijkstra?',
    arQuestion: 'ما هي العلاقة بين بروتوكول OSPF وخوارزمية Dijkstra؟',
    answer: 'بروتوكول **`OSPF`** هو البروتوكول العملي الذي يعمل على الراوترات داخل نفس النظام المستقل (`Intra-AS`)، ووظيفته الأولى جمع «خريطة الروابط» عبر بث إعلانات (`LSAs`) فوق `IP` مباشرة لكل راوترات المنطقة. بمجرد ما يمتلك كل راوتر الخريطة الكاملة، يُشغّل **`Dijkstra\'s Algorithm`** كمحرك حسابي رياضي لحساب أقصر مسار من نفسه إلى كل العقد، ثم يترجم الشجرة الناتجة إلى **`Forwarding Table`**! يعني باختصار: `OSPF` هو **«السواق والنظام»** الذي يجمع الخريطة، و `Dijkstra` هي **«الحاسبة الرياضية»** التي تطلّع أقصر طريق من الخريطة!',
    links: [
      { label: 'OSPF Protocol', href: '#/protocol/ospf' },
      { label: 'Link-State & Dijkstra', href: '#/concept/link-state-dijkstra' },
      { label: 'Forwarding Table', href: '#/concept/forwarding-table' }
    ]
  },
  {
    id: 'conn-bgp-not-dijkstra',
    question: 'Why does BGP use Path Vector instead of running Dijkstra across the entire Internet?',
    arQuestion: 'لماذا يستخدم BGP نظام Path Vector بدلاً من تشغيل Dijkstra على الإنترنت كله؟',
    answer: 'لـ **3 أسباب قاتلة** تجعل تشغيل `Dijkstra` على كوكب الأرض كله مستحيلاً: (1) **الحجم (`Scale`)**: الإنترنت فيه مئات الملايين من الشبكات الفرعية — لا يمكن لكل راوتر الاحتفاظ بخريطة كل لينك في العالم! (2) **الخصوصية الإدارية (`Administrative Autonomy`)**: شركة مثل WE أو فودافون لن تكشف خريطتها الداخلية وتكاليف وصلاتها لمنافسيها! (3) **السياسة فوق الأداء (`Policy over Performance`)**: في الإنترنت العالمي القرار تحكمه العقود والاتفاقيات التجارية (`Policy`) وليس أقصر مسافة! لذلك نستخدم **`BGP (Path Vector)`** الذي يعلن فقط عن الشبكات القابلة للوصول مع قائمة الـ ASes (`AS-PATH`) لمنع الدوران وتطبيق السياسات.',
    links: [
      { label: 'Autonomous Systems (AS)', href: '#/concept/autonomous-system' },
      { label: 'BGP Protocol', href: '#/protocol/bgp' },
      { label: 'DV vs LS vs PV', href: '#/compare/dv-vs-ls-vs-pv' }
    ]
  },
  {
    id: 'conn-routing-forwarding',
    question: 'What is the exact difference and connection between Routing and Forwarding?',
    arQuestion: 'ما الفرق الدقيق وما الرابط المشترك بين Routing و Forwarding؟',
    answer: '**`Routing`** (في الـ `Control Plane`) هو التخطيط الشامل على مستوى الشبكة كلها (بالمللي ثانية في السوفتوير) لتحديد أفضل مسار من المصدر إلى الوجهة. أما **`Forwarding`** (في الـ `Data Plane`) فهو التنفيذ اللحظي داخل راوتر واحد (بالنانوثانية في الهاردوير) لنقل الحزمة من بوابة الدخول إلى بوابة الخروج المناسبة. والرابط الجوهري الذي يصل بينهما هو الـ **`Forwarding Table`**: الـ `Routing` **يكتبه ويبنيه**، والـ `Forwarding` **يقرؤه وينفّذه**!',
    links: [
      { label: 'Routing', href: '#/concept/routing' },
      { label: 'Forwarding', href: '#/concept/forwarding' },
      { label: 'Forwarding vs Routing', href: '#/compare/forwarding-vs-routing' }
    ]
  },
  {
    id: 'conn-as-bgp-ospf',
    question: 'How are AS, BGP, OSPF, and Hot-Potato Routing related to build one Forwarding Table?',
    arQuestion: 'كيف يتعاون AS و BGP و OSPF و Hot-Potato معاً لبناء جدول تمرير واحد؟',
    answer: 'تخيّل راوتر داخلي جوه شركة (`AS1`) ووصلته حزمة رايحة لوجهة خارجية في `AS3`: (1) راوترات البوابة في `AS1` عرفت عبر **`eBGP`** أن الوجهة موجودة في `AS3`، (2) نشرت الخبر ده لكل الراوترات جوه `AS1` عبر **`iBGP`**، (3) لو فيه بوابتين خروج متاحتين، بيسأل الراوتر الداخلي بروتوكول **`OSPF`** (الداخلي) عن أقل تكلفة داخلية لكل بوابة ويختار الأقرب بقاعدة **`Hot-Potato Routing`**، (4) أخيراً يكتب الرابط الأول نحو تلك البوابة داخل الـ **`Forwarding Table`**! كل الأربعة يشتغلون كفريق واحد متكامل!',
    links: [
      { label: 'Autonomous Systems', href: '#/concept/autonomous-system' },
      { label: 'Hot-Potato Routing', href: '#/concept/hot-potato-routing' },
      { label: 'BGP Visual Diagram', href: '#/visual/bgp-as' }
    ]
  },
  {
    id: 'conn-cidr-lpm',
    question: 'Why does CIDR addressing require Longest Prefix Matching in routers?',
    arQuestion: 'لماذا أدّت عنونة CIDR إلى ضرورة استخدام قاعدة Longest Prefix Matching؟',
    answer: 'في `CIDR` نجمع الشبكات في بادئات بأطوال مختلفة (`/20`, `/23`, `/24`). أحياناً تنتقل مؤسسة صغيرة (`/24`) من شركة ISP إلى أخرى، فيصبح في جدول الراوتر صف عام (`/20` للشركة الأولى) وصف أدق (`/24` للمؤسسة المنتقلة). عند وصول حزمة للمؤسسة، عنوانها يطابق الصفين معاً! بدون **`Longest Prefix Matching`** (المنفّذة في ذاكرة `TCAM`) كانت الحزمة ستذهب للـ ISP القديم بالخطأ!',
    links: [
      { label: 'Subnets & CIDR', href: '#/concept/ipv4-subnetting-cidr' },
      { label: 'Longest Prefix Matching', href: '#/concept/longest-prefix-matching' }
    ]
  },
  {
    id: 'conn-flow-vs-congestion',
    question: 'How do TCP Flow Control and TCP Congestion Control differ, and how do they work together?',
    arQuestion: 'ما الفرق بين Flow Control و Congestion Control في TCP وكيف يعملان معاً؟',
    answer: 'الاثنان يحدّان من سرعة المرسل، لكن **لسببين مختلفين تماماً**: **`Flow Control`** يحمي **ذاكرة المستقبل (`RcvBuffer`)** عبر الحقل الصريح **`rwnd`** في هيدر TCP حتى لا يغرق جهاز المستقبل. أما **`Congestion Control`** فيحمي **راوترات الشبكة في الطريق** عبر عداد **`cwnd`** الذي يضبطه المرسل بنفسه (بـ Slow Start و AIMD). وفعلياً يلتزم المرسل دائماً بالأصغر بينهما: `LastByteSent − LastByteAcked ≤ min(cwnd, rwnd)`!',
    links: [
      { label: 'TCP Reliability & Flow Control', href: '#/concept/tcp-reliability' },
      { label: 'TCP Congestion Control', href: '#/concept/tcp-congestion-control' }
    ]
  },
  {
    id: 'conn-http-dns-tcp',
    question: 'What happens across DNS, TCP, IP, and HTTP when you type a URL in your browser?',
    arQuestion: 'ما الرحلة المترابطة بين DNS و TCP و IP و HTTP عندما تكتب رابط موقع في المتصفح؟',
    answer: '(1) أولاً: جهازك (الذي أخذ عنوانه من **`DHCP`**) يسأل **`DNS`** (فوق **`UDP`** منفذ 53) ليحول اسم الموقع إلى **`IP`**، (2) ثانياً: يفتح المتصفح اتصال **`TCP`** مع السيرفر عبر **`3-Way Handshake`** على منفذ `80`، (3) ثالثاً: يرسل طلب **`HTTP GET`**، (4) رابعاً: تتغلف الرسالة عبر الطبقات (`Message → Segment → Datagram → Frame`) وتمشي عبر راوترات **`IP`** باستخدام **`Forwarding Tables`** حتى تصل للسيرفر ويعود الرد `200 OK`!',
    links: [
      { label: 'DNS Resolution', href: '#/visual/dns-resolution' },
      { label: 'TCP 3-Way Handshake', href: '#/visual/tcp-handshake' },
      { label: 'Packet Encapsulation', href: '#/visual/encapsulation' }
    ]
  },
  {
    id: 'conn-nat-ipv6',
    question: 'How are IPv4 exhaustion, NAT, and IPv6 connected?',
    arQuestion: 'كيف ترتبط مشكلة نفاد عناوين IPv4 بكل من NAT و IPv6؟',
    answer: 'عناوين `IPv4` (32 بت) تكفي ~4 مليار عنوان فقط، وهو رقم لم يعد يكفي مليارات الهواتف والأجهزة الذكية. فكان **`NAT`** هو **«الحل المؤقت السريع»** (السماح لكل أجهزة البيت بمشاركة `Public IP` واحد عبر `NAT Table`)، بينما **`IPv6`** (128 بت وهيدر ثابت 40 بايت) هو **«الحل الجذري الدائم»** — ولكي يعمل `IPv6` تدريجياً وسط راوترات `IPv4` الحالية نستخدم **`Tunneling`**!',
    links: [
      { label: 'NAT Translation', href: '#/concept/nat-translation' },
      { label: 'IPv6 & Tunneling', href: '#/concept/ipv6-tunneling' }
    ]
  }
];
