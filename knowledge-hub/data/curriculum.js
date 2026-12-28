/**
 * Official 4-Chapter Curriculum Roadmap (283 Verified Official Slides)
 * Source: Dr. Tahani Allam — Computer Networks (CCE4126, Tanta University)
 * Ordered logically to build intuition from physical bits up to scalable Internet routing.
 */

export const CURRICULUM = [
  {
    id: 'ch1',
    code: 'Ch.1',
    title: 'المقدمة والأداء والطبقات',
    enTitle: 'Introduction, Network Core, Performance & Layers',
    slidesCount: 53,
    slidesFile: 'Chapter 1-Introduction.pdf (Slides 1-1 → 1-53)',
    summary: 'الأساس الذي تبني عليه فهم الشبكة كلها: كيف تتقسم البيانات إلى حزم، لماذا تتأخر أو تضيع، كيف نحسب سرعة النقل الفعلية، ولماذا قسّمنا الإنترنت إلى 5 طبقات.',
    topics: [
      {
        id: 't1-core',
        title: 'حافة الشبكة وقلبها وتبديل الحزم',
        enTitle: 'Edge, Access, Core & Packet Switching',
        slides: 'Slides 1-3 → 1-32',
        prerequisites: [],
        outcomes: [
          'تفرّق بين Network Edge و Access Networks (DSL/HFC/FTTH/WiFi) و Network Core.',
          'تفهم آلية Store-and-Forward ولماذا يحدث الطابور وفقد الحزم (Packet Loss).'
        ],
        conceptIds: ['packet-switching']
      },
      {
        id: 't1-perf',
        title: 'مقاييس الأداء: التأخير والفقد والـ Throughput',
        enTitle: 'Delay, Loss & End-to-End Throughput',
        slides: 'Slides 1-34 → 1-41',
        prerequisites: ['packet-switching'],
        outcomes: [
          'تحسب وتفرّق بدقة بين d_trans = L/R و d_prop = d/s ومصادر التأخير الأربعة.',
          'تحدّد رابط الاختناق (Bottleneck Link) وتحسب الـ Throughput لمسار مفرد أو مشترك.'
        ],
        conceptIds: ['delay-throughput']
      },
      {
        id: 't1-layers',
        title: 'الطبقات الخمسة والتغليف وموديل OSI',
        enTitle: 'Protocol Layering, Encapsulation & OSI',
        slides: 'Slides 1-43 → 1-51',
        prerequisites: ['packet-switching'],
        outcomes: [
          'تتتبع تحول البيانات من Message → Segment → Datagram → Frame → Bits.',
          'تعرف عدد الطبقات في Host (5) و Router (3) و Switch (2)، وطبقتي OSI الإضافيتين.'
        ],
        conceptIds: ['protocol-layering']
      }
    ]
  },
  {
    id: 'ch2',
    code: 'Ch.2',
    title: 'طبقة التطبيقات (Web, Email, DNS)',
    enTitle: 'Application Layer',
    slidesCount: 52,
    slidesFile: 'Chapter 2-Application Layer.pdf (Slides 2-1 → 2-52)',
    summary: 'كيف تتواصل البرامج الفعلية على جهازك مع السيرفرات عبر Sockets و Port Numbers، وكيف يعمل الويب (HTTP) والكوكيز والكاش والإيميل (SMTP/IMAP) ودليل التليفون (DNS).',
    topics: [
      {
        id: 't2-arch',
        title: 'معماريات التطبيقات والـ Sockets والعنونة',
        enTitle: 'Client-Server vs P2P, Sockets & Transport Needs',
        slides: 'Slides 2-3 → 2-14',
        prerequisites: ['protocol-layering'],
        outcomes: [
          'توضح لماذا لا يكفي IP وحده لتحديد البرنامج، وما دور Socket و Port Number.',
          'تحدّد متى يختار التطبيق TCP ومتى يختار UDP حسب متطلبات الفقد والتأخير.'
        ],
        conceptIds: ['sockets-addressing']
      },
      {
        id: 't2-http',
        title: 'الويب وبروتوكول HTTP والكوكيز والويب كاش',
        enTitle: 'HTTP, Non-Persistent vs Persistent, Cookies & Caching',
        slides: 'Slides 2-16 → 2-33',
        prerequisites: ['sockets-addressing'],
        outcomes: [
          'تقارن زمن الاستجابة بين Non-persistent HTTP و Persistent HTTP.',
          'تشرح كيف تحل الـ Cookies مشكلة كون HTTP عديم الحالة (Stateless) وكيف يقلل Web Cache التأخير.'
        ],
        conceptIds: ['http-web']
      },
      {
        id: 't2-dns',
        title: 'نظام أسماء النطاقات DNS والإيميل',
        enTitle: 'DNS Hierarchy, Records & Email (SMTP/IMAP)',
        slides: 'Slides 2-35 → 2-52',
        prerequisites: ['sockets-addressing'],
        outcomes: [
          'تتتبع رحلة ترجمة اسم الموقع عبر Local → Root → TLD → Authoritative DNS.',
          'تفرّق بين Iterated و Recursive، وبين سجلات A / NS / CNAME / MX، وبين SMTP (Push) و IMAP/HTTP (Pull).'
        ],
        conceptIds: ['dns-system']
      }
    ]
  },
  {
    id: 'ch3',
    code: 'Ch.3',
    title: 'طبقة النقل (UDP, TCP & Congestion Control)',
    enTitle: 'Transport Layer',
    slidesCount: 57,
    slidesFile: 'Chapter 3-Transport Layer.pdf (Slides 3-1 → 3-57)',
    summary: 'الطبقة المسؤولة عن توصيل البيانات من برنامج لبرنامج (Process-to-Process): لماذا نحتاج UDP الخفيف، وكيف يبني TCP موثوقية 100% ويحمي المستقبل (Flow Control) ويحمي الشبكة (Congestion Control).',
    topics: [
      {
        id: 't3-udp',
        title: 'بروتوكول UDP وحساب الـ Checksum',
        enTitle: 'UDP Services, 8-Byte Header & 16-bit Checksum',
        slides: 'Slides 3-3 → 3-20',
        prerequisites: ['sockets-addressing'],
        outcomes: [
          'تذكر الأسباب الأربعة لوجود UDP وتطبيقاته العملية (DNS, SNMP, VoIP, HTTP/3).',
          'تحسب Internet Checksum بالـ Wraparound و 1\'s Complement وتعرف لماذا حمايته ضعيفة.'
        ],
        conceptIds: ['udp-checksum']
      },
      {
        id: 't3-tcp-rel',
        title: 'موثوقية TCP والهيدر وأرقام Seq/ACK والمصافحة الثلاثية',
        enTitle: 'rdt Evolution, TCP Header, Seq/ACK, Fast Retransmit & 3-Way Handshake',
        slides: 'Slides 3-22 → 3-49',
        prerequisites: ['udp-checksum'],
        outcomes: [
          'تتتبع Seq# و Cumulative ACK# و Delayed ACK و Fast Retransmit (3 Dup ACKs).',
          'تقرأ هيدر TCP وتفهم الـ 3-Way Handshake (SYN / SYN-ACK / ACK) و Flow Control عبر rwnd.'
        ],
        conceptIds: ['tcp-reliability']
      },
      {
        id: 't3-tcp-cc',
        title: 'التحكم في ازدحام الشبكة (TCP Congestion Control)',
        enTitle: 'Slow Start, Congestion Avoidance, AIMD, Reno vs Tahoe',
        slides: 'Slides 3-51 → 3-57',
        prerequisites: ['tcp-reliability'],
        outcomes: [
          'ترسم وتحلّل منحنى cwnd عبر الجولات وتحدّد Slow Start و Congestion Avoidance.',
          'تفرّق بدقة بين رد فعل TCP عند Timeout (سقوط إلى 1) وعند 3 Duplicate ACKs في Reno (النصف).'
        ],
        conceptIds: ['tcp-congestion-control']
      }
    ]
  },
  {
    id: 'ch4',
    code: 'Ch.4',
    title: 'طبقة الشبكة الكاملة (Data Plane + Control Plane)',
    enTitle: 'Network Layer: Router, IP, DHCP, NAT, Routing, Dijkstra, OSPF & BGP',
    slidesCount: 121,
    slidesFile: 'Chapter 4-Network Layer.pptx (Data Plane 1–70 + Control Plane 71–121)',
    summary: 'قلب المنهج وأكبر شابتر (121 سلايد): يربط بين ما يحدث داخل الراوتر في النانوثانية (Data Plane: التمرير والـ IP والـ NAT) وبين العقل المخطط للشبكة كلها (Control Plane: خوارزميات التوجيه و Dijkstra و OSPF و BGP).',
    topics: [
      {
        id: 't4-data-core',
        title: 'الـ Data Plane: Forwarding و Forwarding Table و Longest Prefix Matching',
        enTitle: 'Forwarding, Router Architecture, LPM & HOL Blocking',
        slides: 'Slides 4-3 → 4-40',
        prerequisites: ['protocol-layering', 'packet-switching'],
        outcomes: [
          'تفرّق بوضوح تام بين Forwarding (محلي بالنانوثانية) و Routing (شامل بالمللي ثانية).',
          'تطبّق Longest Prefix Matching وتفهم مكونات الراوتر (Input, Switch Fabric, Output) و HOL Blocking.'
        ],
        conceptIds: ['forwarding', 'forwarding-table', 'longest-prefix-matching', 'router-architecture-hol']
      },
      {
        id: 't4-ip',
        title: 'العنونة والـ IP: IPv4، Subnets/CIDR، DHCP، NAT، و IPv6/Tunneling',
        enTitle: 'IPv4, Subnetting/CIDR, DHCP (DORA), NAT & IPv6 Tunneling',
        slides: 'Slides 4-42 → 4-70',
        prerequisites: ['forwarding-table'],
        outcomes: [
          'تقرأ صيغة CIDR (/x) وتحسب Subnet Mask وعدد الأجهزة وتكتشف الـ Subnets في أي رسمة.',
          'تتتبع خطوات DHCP (DORA) وجدول NAT Translation وتعرف ما أُزيل في IPv6 وفكرة Tunneling.'
        ],
        conceptIds: ['ipv4-subnetting-cidr', 'dhcp-dora', 'nat-translation', 'ipv6-tunneling']
      },
      {
        id: 't4-routing-algo',
        title: 'الـ Control Plane: Routing وخوارزميتي Link-State (Dijkstra) و Distance-Vector',
        enTitle: 'Routing Algorithms: Link-State (Dijkstra) vs Distance-Vector (Bellman-Ford)',
        slides: 'Slides 5-72 → 5-103',
        prerequisites: ['forwarding', 'forwarding-table'],
        outcomes: [
          'تشغّل خوارزمية Dijkstra خطوة بخطوة وتبني منها جدول التمرير (Forwarding Table).',
          'تقارن Link-State و Distance-Vector وتفهم Count-to-Infinity و Black-holing.'
        ],
        conceptIds: ['routing', 'link-state-dijkstra', 'distance-vector-bellman-ford']
      },
      {
        id: 't4-scalable',
        title: 'التوجيه على نطاق الإنترنت: AS، Intra-AS (OSPF)، Inter-AS (BGP) و Hot-Potato',
        enTitle: 'Scalable Routing: AS, Intra-AS (OSPF/RIP), Inter-AS (BGP) & Hot-Potato',
        slides: 'Slides 5-105 → 4-121',
        prerequisites: ['routing', 'link-state-dijkstra', 'distance-vector-bellman-ford'],
        outcomes: [
          'تشرح لماذا نقسم الإنترنت إلى Autonomous Systems (AS) وكيف يتكامل OSPF مع BGP.',
          'تفرّق بين eBGP و iBGP، وتفهم AS-PATH و NEXT-HOP و Hot-Potato Routing و ICMP.'
        ],
        conceptIds: ['autonomous-system', 'intra-as-routing', 'inter-as-routing', 'hot-potato-routing']
      }
    ]
  }
];

export const EXEMPLAR_PATH = [
  { id: 'routing', label: 'Routing', ar: 'التوجيه' },
  { id: 'intra-as-routing', label: 'Intra-AS Routing', ar: 'التوجيه الداخلي' },
  { id: 'link-state-dijkstra', label: 'Link-State & Dijkstra', ar: 'ديكسترا' },
  { id: 'ospf', type: 'protocol', label: 'OSPF', ar: 'بروتوكول OSPF' },
  { id: 'forwarding-table', label: 'Forwarding Table', ar: 'جدول التمرير' }
];
