/**
 * Official 4-Chapter Curriculum Roadmap (283 Verified Official Slides — 39 Exhaustive Concepts)
 * Source: Dr. Tahani Allam — Computer Networks (CCE4126, Tanta University)
 * Ordered logically to build intuition from physical bits up to scalable Internet routing.
 */

export const CURRICULUM = [
  {
    id: 'ch1',
    code: 'Ch.1',
    title: 'المقدمة والأداء والطبقات',
    enTitle: 'Introduction, Edge/Access, Physical Media, Core, Performance & Layers',
    slidesCount: 53,
    slidesFile: 'Chapter 1-Introduction.pdf (Slides 1-1 → 1-53)',
    summary: 'الأساس الكامل لفهم الشبكة: تعريف الإنترنت والبروتوكول ومعايير RFC/IETF، شبكات الوصول والوسائط الفيزيائية، قلب الشبكة وتبديل الحزم، مقاييس التأخير والفقد والـ Throughput، والطبقات الخمسة وموديل OSI.',
    topics: [
      {
        id: 't1-intro-access',
        title: 'تعريف الإنترنت، البروتوكولات، شبكات الوصول، والوسائط الفيزيائية',
        enTitle: 'Internet Views, Protocols, Access Networks & Physical Media',
        slides: 'Slides 1-3 → 1-24',
        prerequisites: [],
        outcomes: [
          'تفرّق بين Nuts & Bolts و Services View، وتعرّف البروتوكول (Format + Order + Actions) و IETF/RFC.',
          'تقارن DSL (DSLAM مخصص) و Cable HFC (CMTS/FDM مشترك) و WLAN/4G و Guided vs Unguided Media (Fiber, Coax, TP, Satellite).'
        ],
        conceptIds: ['internet-and-protocols', 'network-edge-access', 'physical-media']
      },
      {
        id: 't1-core-perf',
        title: 'قلب الشبكة وتبديل الحزم ومقاييس الأداء (Delay, Loss, Throughput)',
        enTitle: 'Network Core, Packet Switching, Delay, Loss & Throughput',
        slides: 'Slides 1-26 → 1-41',
        prerequisites: ['internet-and-protocols', 'physical-media'],
        outcomes: [
          'تفهم Store-and-Forward والطوابير وفقد الحزم، والفرق المبدئي بين Forwarding و Routing.',
          'تحسب مصادر التأخير الـ 4 (d_trans = L/R, d_prop = d/s)، كثافة المرور (La/R)، و Throughput للرابط الأضيق والمشترك.'
        ],
        conceptIds: ['packet-switching', 'delay-throughput']
      },
      {
        id: 't1-layers',
        title: 'الطبقات الخمسة والتغليف (Encapsulation) وموديل OSI',
        enTitle: 'Protocol Layering, Encapsulation & ISO/OSI Model',
        slides: 'Slides 1-43 → 1-52',
        prerequisites: ['packet-switching'],
        outcomes: [
          'تتتبع تحول البيانات من Message → Segment → Datagram → Frame → Bits (Matryoshka Dolls).',
          'تعرف عدد الطبقات في Host (5) و Router (3) و Switch (2)، وطبقتي OSI الإضافيتين (Presentation & Session).'
        ],
        conceptIds: ['protocol-layering']
      }
    ]
  },
  {
    id: 'ch2',
    code: 'Ch.2',
    title: 'طبقة التطبيقات (Web, HTTP, Cookies, Cache, Email, DNS)',
    enTitle: 'Application Layer',
    slidesCount: 52,
    slidesFile: 'Chapter 2-Application Layer.pdf (Slides 2-1 → 2-52)',
    summary: 'كل تفاصيل طبقة التطبيقات: معماريات Client-Server و P2P ومتطلبات النقل، الـ Sockets والعنونة، الويب و HTTP (الرسائل، الطرق، الأكواد، الكوكيز، الكاش)، البريد الإلكتروني (SMTP/IMAP)، ونظام DNS بالكامل.',
    topics: [
      {
        id: 't2-arch',
        title: 'معماريات التطبيقات، متطلبات النقل، والـ Sockets والعنونة',
        enTitle: 'Client-Server vs P2P, Transport Needs, Sockets & Addressing',
        slides: 'Slides 2-3 → 2-14',
        prerequisites: ['protocol-layering'],
        outcomes: [
          'تقارن Client-Server و P2P (Self-scalability) وتحدّد متطلبات التطبيقات الأربعة (Integrity, Timing, Throughput/Elastic, Security).',
          'توضح لماذا لا يكفي IP وحده لتحديد العملية، ودور Socket و Port Number.'
        ],
        conceptIds: ['app-architectures-requirements', 'sockets-addressing']
      },
      {
        id: 't2-http',
        title: 'الويب وبروتوكول HTTP، صيغ الرسائل والأكواد، الكوكيز، والويب كاش',
        enTitle: 'HTTP Connections, Request/Response Format, Status Codes, Cookies & Caching',
        slides: 'Slides 2-16 → 2-33',
        prerequisites: ['sockets-addressing'],
        outcomes: [
          'تقارن Non-persistent و Persistent HTTP، وتقرأ رسائل الطلب/الرد وطرق GET/POST/HEAD/PUT وأكواد 200/301/400/404/505.',
          'تشرح مكونات الكوكيز الـ 4 وخصوصيتها، والدور المزدوج والفوائد الـ 3 للويب كاش (Proxy Server).'
        ],
        conceptIds: ['http-web', 'http-messages-status', 'cookies-web-caching']
      },
      {
        id: 't2-mail-dns',
        title: 'البريد الإلكتروني (SMTP / IMAP / RFC 2822) ونظام أسماء النطاقات DNS',
        enTitle: 'Email (SMTP, IMAP) & Domain Name System (DNS)',
        slides: 'Slides 2-35 → 2-52',
        prerequisites: ['sockets-addressing'],
        outcomes: [
          'تتتبع رحلة رسالة Alice → Bob وتفرّق بين SMTP (Push, TCP 25, 7-bit ASCII) و IMAP/HTTP (Pull) و RFC 2822.',
          'تتتبع طبقات DNS (Local → Root [13/ICANN/DNSSEC] → TLD → Authoritative)، و Iterated vs Recursive، وسجلات A/NS/CNAME/MX.'
        ],
        conceptIds: ['email-smtp-imap', 'dns-system']
      }
    ]
  },
  {
    id: 'ch3',
    code: 'Ch.3',
    title: 'طبقة النقل (UDP, rdt, TCP Reliability, Flow & Congestion Control)',
    enTitle: 'Transport Layer',
    slidesCount: 57,
    slidesFile: 'Chapter 3-Transport Layer.pdf (Slides 3-1 → 3-57)',
    summary: 'التغطية الكاملة لطبقة النقل: خدمات وأفعال المرسل/المستقبل، UDP والـ Checksum وضعف حمايته، تطور rdt1.0→2.0→2.1، هيدر وأرقام وموثوقية TCP، الـ Flow Control والمصافحة الثلاثية والإغلاق، والتحكم في الازدحام (AIMD, Slow Start, Reno vs Tahoe).',
    topics: [
      {
        id: 't3-services-udp',
        title: 'خدمات طبقة النقل وبروتوكول UDP والـ Checksum ومبادئ rdt',
        enTitle: 'Transport Services, UDP (8B + Checksum) & rdt1.0 → rdt2.1',
        slides: 'Slides 3-3 → 3-30',
        prerequisites: ['sockets-addressing', 'app-architectures-requirements'],
        outcomes: [
          'تفرّق بين Transport (Process-to-Process) و Network (Host-to-Host) وتذكر ما لا يقدمه TCP/UDP (Delay/Bandwidth).',
          'تحسب UDP Checksum وتفسر ضعفه، وتشرح تطور rdt1.0 و rdt2.0 (عيب تلف ACK/NAK) و rdt2.1 (Seq# 0, 1).'
        ],
        conceptIds: ['transport-services-actions', 'udp-checksum', 'rdt-principles']
      },
      {
        id: 't3-tcp-full',
        title: 'موثوقية TCP، Flow Control، المصافحة الثلاثية، و TCP Congestion Control',
        enTitle: 'TCP Header, Seq/ACK, Fast Retransmit, Flow Control, 3-Way Handshake & AIMD/Reno',
        slides: 'Slides 3-32 → 3-57',
        prerequisites: ['rdt-principles'],
        outcomes: [
          'تتتبع هيدر TCP و Seq/ACK (مثال Telnet) وقواعد RFC 5681 الأربع و Fast Retransmit.',
          'تشرح Flow Control (RcvBuffer 4096B / rwnd) و 3-Way Handshake و FIN=1، وتحلّل منحنيات TCP Reno و Tahoe.'
        ],
        conceptIds: ['tcp-reliability', 'tcp-flow-and-connection', 'tcp-congestion-control']
      }
    ]
  },
  {
    id: 'ch4',
    code: 'Ch.4',
    title: 'طبقة الشبكة الكاملة (Data Plane + Control Plane + ICMP)',
    enTitle: 'Network Layer: SDN, Router Internals, IPv4/CIDR, DHCP, NAT, IPv6, Dijkstra, DV, OSPF, BGP & ICMP',
    slidesCount: 121,
    slidesFile: 'Chapter 4-Network Layer.pptx (Data Plane 1–70 + Control Plane 71–121)',
    summary: 'التغطية الشاملة لـ 121 سلايد: Data Plane vs Control Plane (Per-Router & SDN)، نماذج الخدمة و Best-Effort، مكونات الراوتر (Input/LPM/TCAM، Switching Fabrics، HOL، Buffer Management، Scheduling، Network Neutrality)، IPv4/CIDR/DHCP/NAT/IPv6/Tunneling، ثم خوارزميات Dijkstra و Bellman-Ford و OSPF و BGP و ICMP.',
    topics: [
      {
        id: 't4-data-core',
        title: 'الـ Data Plane، SDN و Best-Effort، مكونات الراوتر، LPM، Switching Fabrics، والجدولة وحيادية الشبكة',
        enTitle: 'Forwarding, SDN & Best-Effort, LPM/TCAM, Switching Fabrics, HOL/WFQ & Network Neutrality',
        slides: 'Slides 4-3 → 4-40',
        prerequisites: ['protocol-layering', 'packet-switching'],
        outcomes: [
          'تفرّق بين Forwarding و Routing، وبين Per-Router و SDN، وتشرح جدول نماذج الخدمة (Best-Effort vs ATM/Intserv/Diffserv).',
          'تشرح LPM/TCAM، وأنواع Switching Fabrics الثلاثة، و HOL Blocking، و Buffer Management، وسياسات الجدولة الأربع (WFQ)، وقواعد Network Neutrality الثلاث.'
        ],
        conceptIds: ['forwarding', 'network-service-and-sdn', 'forwarding-table', 'longest-prefix-matching', 'switching-fabrics', 'router-architecture-hol', 'network-neutrality']
      },
      {
        id: 't4-ip',
        title: 'حزمة IPv4، التقسيم Subnets/CIDR، DHCP (DORA)، NAT، و IPv6/Tunneling',
        enTitle: 'IPv4 Datagram Format, Subnets/CIDR, DHCP (DORA), NAT & IPv6 Tunneling',
        slides: 'Slides 4-42 → 4-70',
        prerequisites: ['forwarding-table', 'longest-prefix-matching'],
        outcomes: [
          'تقرأ جميع حقول هيدر IPv4 (20B, 40B TCP+IP overhead, TTL, ToS, Fragmentation) وتقسّم CIDR (/x) وكتل ISP.',
          'تتتبع DHCP (DORA ورسائله وتغليفه) و NAT Table والجدل حوله، وهيدر IPv6 (40B) و Tunneling.'
        ],
        conceptIds: ['ipv4-datagram-format', 'ipv4-subnetting-cidr', 'dhcp-dora', 'nat-translation', 'ipv6-tunneling']
      },
      {
        id: 't4-routing-algo',
        title: 'الـ Control Plane: Routing وخوارزميتي Link-State (Dijkstra) و Distance-Vector (Bellman-Ford)',
        enTitle: 'Routing Algorithms: Link-State (Dijkstra) vs Distance-Vector (Bellman-Ford)',
        slides: 'Slides 5-71 → 5-103',
        prerequisites: ['forwarding', 'forwarding-table'],
        outcomes: [
          'تشغّل Dijkstra خطوة بخطوة وتبني Forwarding Table وتذكر تعقيدها O(n²) وقت ورسائل.',
          'تشغّل Bellman-Ford وتفهم انتشار الحالة (Diffusion) و Count-to-Infinity و Black-holing.'
        ],
        conceptIds: ['routing', 'link-state-dijkstra', 'distance-vector-bellman-ford']
      },
      {
        id: 't4-scalable',
        title: 'التوجيه القابل للتوسع: AS، Intra-AS (OSPF)، Inter-AS (BGP)، Hot-Potato، و ICMP',
        enTitle: 'AS, Intra-AS (RIP/EIGRP/OSPF/IS-IS), Inter-AS (BGP), Hot-Potato & ICMP',
        slides: 'Slides 5-105 → 4-121',
        prerequisites: ['routing', 'link-state-dijkstra', 'distance-vector-bellman-ford'],
        outcomes: [
          'تشرح AS (Scale + Autonomy) و Hierarchical OSPF (Areas/ABR/Backbone/Boundary) و BGP (eBGP/iBGP, AS-PATH, NEXT-HOP, Policy, Hot-Potato).',
          'تحفظ بنية رسائل ICMP والجدول الرسمي الكامل لأرقام Type/Code (0/0, 3/x, 4/0, 8/0, 11/0, 12/0).'
        ],
        conceptIds: ['autonomous-system', 'intra-as-routing', 'inter-as-routing', 'hot-potato-routing', 'icmp-protocol']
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
