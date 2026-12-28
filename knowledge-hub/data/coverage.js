/**
 * Official 283-Slide Curriculum Audit, 9-Category Concept Inventory (A–I)
 * & Exhaustive Slide-by-Slide Coverage Matrix for Chapters 1, 2, 3, and 4.
 * Every single slide (1..53, 1..52, 1..57, 1..121) is accounted for and verified against disk sources.
 */

export const INVENTORY_CATEGORIES = [
  { key: 'mainConcepts', code: 'A', label: 'Main Concepts', ar: 'المفاهيم الرئيسية' },
  { key: 'subConcepts', code: 'B', label: 'Sub Concepts', ar: 'المفاهيم الفرعية' },
  { key: 'technicalTerms', code: 'C', label: 'Technical Terms', ar: 'المصطلحات التقنية' },
  { key: 'mechanisms', code: 'D', label: 'Mechanisms & Processes', ar: 'العمليات وآليات العمل' },
  { key: 'algorithms', code: 'E', label: 'Algorithms', ar: 'الخوارزميات' },
  { key: 'equations', code: 'F', label: 'Equations & Calculations', ar: 'القوانين والمعادلات' },
  { key: 'comparisons', code: 'G', label: 'Comparisons', ar: 'المقارنات' },
  { key: 'diagrams', code: 'H', label: 'Diagrams & Architectures', ar: 'الرسومات والمعماريات' },
  { key: 'importantDetails', code: 'I', label: 'Important Details', ar: 'التفاصيل والملاحظات الدقيقة' }
];

export const CHAPTER_COVERAGE = {
  'Ch.1': {
    code: 'Ch.1',
    title: 'المقدمة والأداء والطبقات',
    sourceFile: 'Chapter 1-Introduction.pdf (53 Slides)',
    totalSlides: 53,
    structuralSlides: [1, 2, 9, 25, 33, 42, 53],
    previousConceptCount: 3,
    addedConceptCount: 3,
    inventory: {
      mainConcepts: [
        'The Internet (Nuts & Bolts + Services View)',
        'Network Protocols & Standards (IETF/RFC)',
        'Network Edge & Access Networks',
        'Physical Media (Guided vs. Unguided)',
        'Network Core & Packet Switching',
        'Performance Metrics (Delay, Loss, Throughput)',
        'Protocol Layering, Encapsulation & ISO/OSI'
      ],
      subConcepts: [
        'Cable HFC (FDM + CMTS + Shared Asymmetric)',
        'DSL (Dedicated Phone Line + Splitter + DSLAM)',
        'Home Networks (Modem + Router + Firewall + NAT + WiFi)',
        'Wireless Access (WLAN 802.11 vs Cellular 4G/5G)',
        'Enterprise & Data Center Networks',
        'Twisted Pair (Cat 5 / Cat 6) & Coaxial Cable',
        'Fiber Optic Cable (Light Pulses, EM Immune)',
        'Wireless Radio Types (WiFi, 4G/5G, Bluetooth, Microwave, Satellite)',
        'Store-and-Forward Transmission',
        'Queueing Delay & Traffic Intensity (La/R)',
        'Instantaneous vs Average Throughput & Bottleneck Link',
        'ISO/OSI Extra Layers (Presentation & Session)'
      ],
      technicalTerms: [
        'Host / End System', 'Packet Switch', 'ISP', 'RFC', 'IETF', 'Bandwidth', 'FDM',
        'HFC', 'CMTS', 'DSLAM', 'WLAN', 'Guided / Unguided Media', 'Half-Duplex',
        'Forwarding', 'Routing', 'Store-and-Forward', 'Traffic Intensity', 'Bottleneck Link',
        'Encapsulation', 'Message / Segment / Datagram / Frame'
      ],
      mechanisms: [
        'Host Packet Breaking & Transmission (L/R)',
        'Cable Frequency Division Multiplexing (FDM)',
        'Store-and-Forward at Router',
        'Buffer Queueing & Packet Drop (Loss)',
        'Layer-by-Layer Encapsulation & De-encapsulation'
      ],
      algorithms: [
        'Routing Algorithm vs Local Forwarding Lookup (Intro)'
      ],
      equations: [
        'd_trans = L / R',
        'd_prop = d / s  (s ≈ 2×10^8 m/s)',
        'd_nodal = d_proc + d_queue + d_trans + d_prop',
        'Traffic Intensity = (L · a) / R',
        'Throughput = min(Rs, Rc)  &  Shared = min(Rs, Rc, R/N)'
      ],
      comparisons: [
        'Nuts & Bolts View vs. Services View',
        'Cable HFC (Shared/CMTS) vs. DSL (Dedicated/DSLAM)',
        'Guided Media vs. Unguided Media (Fiber vs Copper vs Radio)',
        'Forwarding vs. Routing (Intro)',
        'd_trans vs. d_prop',
        '5-Layer Internet Stack vs. 7-Layer ISO/OSI Model'
      ],
      diagrams: [
        'Internet Structure (Edge + Access + Core)',
        'Cable HFC & DSL Diagrams',
        'Packet Switching Store-and-Forward & Queueing',
        '4 Delay Sources & Bottleneck Pipe Analogy',
        'End-to-End Encapsulation (Host 5, Router 3, Switch 2)'
      ],
      importantDetails: [
        'Protocol = Format + Order + Actions',
        'Fiber Optic is immune to electromagnetic noise',
        'Geostationary Satellite delay ≈ 270 msec; Terrestrial Microwave = 45 Mbps',
        'La/R > 1 → average queueing delay is infinite',
        'Host = 5 layers, Router = 3 layers, Switch = 2 layers'
      ]
    },
    matrix: [
      { slide: '1-1, 1-2', count: 2, topic: 'Title & Chapter Roadmap', concept: 'صفحة العنوان وخريطة الشابتر (هيكلية)', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '1-3 → 1-5', count: 3, topic: 'Internet Nuts & Bolts, IoT, IETF/RFC', concept: 'مكونات الإنترنت (Hosts, Links, Packet Switches, ISPs) ومعايير RFC/IETF', category: 'Main Concepts', conceptId: 'internet-and-protocols', verified: true },
      { slide: '1-6', count: 1, topic: 'Internet Services View', concept: 'نظرة الخدمات والواجهات البرمجية (Hooks / Postal Service Analogy)', category: 'Main Concepts', conceptId: 'internet-and-protocols', verified: true },
      { slide: '1-7 → 1-8', count: 2, topic: 'What is a Protocol?', concept: 'تعريف البروتوكول (Format + Order + Actions) ومقارنة بروتوكول بشري وشبكي', category: 'Main Concepts', conceptId: 'internet-and-protocols', verified: true },
      { slide: '1-9', count: 1, topic: 'Roadmap Divider', concept: 'فاصل خريطة الشابتر', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '1-10 → 1-13', count: 4, topic: 'Internet Structure & Access Intro', concept: 'حافة الشبكة (Clients/Servers/Data Centers) والوصول والقلب', category: 'Main Concepts', conceptId: 'network-edge-access', verified: true },
      { slide: '1-14 → 1-15', count: 2, topic: 'Cable-based Access (HFC)', concept: 'Cable HFC، تقنية FDM، قنوات 1–9، CMTS، سرعة غير متماثلة ومشتركة', category: 'Sub Concepts', conceptId: 'network-edge-access', verified: true },
      { slide: '1-16', count: 1, topic: 'DSL Access', concept: 'DSL عبر خط التليفون المخصص + Splitter + DSLAM', category: 'Sub Concepts', conceptId: 'network-edge-access', verified: true },
      { slide: '1-17 → 1-20', count: 4, topic: 'Home, Wireless, Enterprise & Data Center', concept: 'شبكة المنزل، WiFi (802.11) vs 4G/5G، شبكات الشركات، ومراكز البيانات', category: 'Sub Concepts', conceptId: 'network-edge-access', verified: true },
      { slide: '1-21', count: 1, topic: 'Host Sending Function (L/R)', concept: 'تقطيع الرسالة لحزم L بت ودفعها بمعدل R (d_trans = L/R)', category: 'Equations & Calculations', conceptId: 'physical-media', verified: true },
      { slide: '1-22 → 1-24', count: 3, topic: 'Physical Media (Guided & Unguided)', concept: 'Twisted Pair (Cat5/6)، Coax، Fiber Optic (ضوء + EM immune)، و Radio (WiFi/4G/BT/Microwave/Satellite 270ms)', category: 'Main Concepts', conceptId: 'physical-media', verified: true },
      { slide: '1-25', count: 1, topic: 'Roadmap Divider', concept: 'فاصل خريطة الشابتر', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '1-26 → 1-29', count: 4, topic: 'Network Core: Forwarding & Routing', concept: 'قلب الشبكة وتبديل الحزم والفرق التمهيدي بين Forwarding و Routing', category: 'Main Concepts', conceptId: 'packet-switching', verified: true },
      { slide: '1-30', count: 1, topic: 'Store-and-Forward', concept: 'آلية Store-and-Forward والمثال الرقمي (10 Kbits / 100 Mbps = 0.1 msec)', category: 'Mechanisms & Processes', conceptId: 'packet-switching', verified: true },
      { slide: '1-31 → 1-32', count: 2, topic: 'Queueing & Packet Loss', concept: 'تكوّن الطابور وفقد الحزم عند تجاوز معدل الوصول لسعة الرابط', category: 'Mechanisms & Processes', conceptId: 'packet-switching', verified: true },
      { slide: '1-33', count: 1, topic: 'Roadmap Divider', concept: 'فاصل خريطة الشابتر', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '1-34 → 1-36', count: 3, topic: 'Four Sources of Packet Delay', concept: 'مصادر التأخير الـ 4: d_proc + d_queue + d_trans (L/R) + d_prop (d/s)', category: 'Equations & Calculations', conceptId: 'delay-throughput', verified: true },
      { slide: '1-37 → 1-38', count: 2, topic: 'Traffic Intensity & Packet Loss', concept: 'كثافة المرور La/R (~0, →1, >1 لانهائي) وفقد الحزم عند امتلاء الـ Buffer', category: 'Equations & Calculations', conceptId: 'delay-throughput', verified: true },
      { slide: '1-39 → 1-41', count: 3, topic: 'Throughput & Bottleneck Link', concept: 'الإنتاجية اللحظية والمتوسطة، رابط الاختناق min(Rs, Rc)، والرابط المشترك min(Rc, Rs, R/10)', category: 'Equations & Calculations', conceptId: 'delay-throughput', verified: true },
      { slide: '1-42', count: 1, topic: 'Roadmap Divider', concept: 'فاصل خريطة الشابتر', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '1-43 → 1-45', count: 3, topic: 'Why Layering & 5-Layer Stack', concept: 'أهمية التقسيم الطبقي والهيكل ذو الـ 5 طبقات (App→Physical)', category: 'Main Concepts', conceptId: 'protocol-layering', verified: true },
      { slide: '1-46 → 1-50, 1-52', count: 6, topic: 'Encapsulation & End-to-End View', concept: 'التغليف (Message→Segment→Datagram→Frame / Matryoshka) وطبقات Host(5)/Router(3)/Switch(2)', category: 'Diagrams & Architectures', conceptId: 'protocol-layering', verified: true },
      { slide: '1-51', count: 1, topic: 'ISO/OSI 7-Layer Model', concept: 'طبقتا Presentation (تشفير/ضغط) و Session (مزامنة/استعادة) المفقودتان في الإنترنت', category: 'Comparisons', conceptId: 'protocol-layering', verified: true },
      { slide: '1-53', count: 1, topic: 'Closing Slide', concept: 'سلايد ختامية (Thanks)', category: 'Title / Roadmap', conceptId: null, verified: true }
    ]
  },

  'Ch.2': {
    code: 'Ch.2',
    title: 'طبقة التطبيقات (Web, Email, DNS)',
    sourceFile: 'Chapter 2-Application Layer.pdf (52 Slides)',
    totalSlides: 52,
    structuralSlides: [1, 2, 15, 34, 42],
    previousConceptCount: 3,
    addedConceptCount: 4,
    inventory: {
      mainConcepts: [
        'Network App Architectures (Client-Server vs. P2P)',
        'Processes, Sockets & Addressing (IP + Port)',
        'App-Layer Protocol Rules & Transport Requirements',
        'Web & HTTP (Stateless, Non-Persistent vs. Persistent)',
        'HTTP Messages, Methods & Status Codes',
        'Cookies & Web Caching (Proxy Servers)',
        'Electronic Mail (SMTP, RFC 2822 & IMAP)',
        'Domain Name System (DNS)'
      ],
      subConcepts: [
        'P2P Self-Scalability & Intermittent Peers',
        'Open (RFC) vs. Proprietary Protocols',
        'Elastic vs. Loss-Tolerant Apps',
        'HTTP Methods (GET, POST, HEAD, PUT)',
        'HTTP Status Codes (200, 301, 400, 404, 505)',
        'Cookies 4 Components & 3rd-Party Tracking Privacy',
        'Web Cache Dual Role (Client + Server) & 3 Benefits',
        'Email 3 Components (UA, Mail Servers, SMTP)',
        'SMTP 3 Phases & 6-Step Alice→Bob Trace',
        'DNS 4 Services & Why Not Centralized',
        'DNS Hierarchy (Root 13/ICANN/DNSSEC, TLD, Authoritative, Local)',
        'DNS Resource Records (A, NS, CNAME, MX)'
      ],
      technicalTerms: [
        'Process', 'IPC', 'Socket', 'Port Number', 'Self-Scalability', 'Elastic App',
        'URL', 'Stateless', 'RTT', 'Entity Body', 'Cookie', 'Web Cache / Proxy',
        'Origin Server', 'User Agent', 'Mailbox', '7-bit ASCII', 'CRLF.CRLF',
        'Multipart Message', 'ICANN', 'DNSSEC', 'TLD', 'Authoritative DNS', 'Canonical Name', 'Resource Record (RR)'
      ],
      mechanisms: [
        'Non-Persistent vs. Persistent HTTP Object Fetching',
        'Cookie State Tracking Flow (set-cookie ↔ cookie)',
        'Web Cache Hit / Miss Forwarding',
        'SMTP Handshake (220/HELO/250) & Push Delivery',
        'Iterated vs. Recursive DNS Resolution'
      ],
      algorithms: [
        'DNS Hierarchical Name Resolution'
      ],
      equations: [
        'Non-Persistent HTTP Response Time = 2·RTT + File Transmission Time',
        'Persistent HTTP ≈ 1·RTT for referenced objects'
      ],
      comparisons: [
        'Client-Server vs. Peer-to-Peer (P2P)',
        'TCP vs. UDP Services for Applications',
        'Non-Persistent vs. Persistent HTTP',
        'GET vs. POST vs. HEAD vs. PUT',
        'SMTP (Push / Multipart) vs. HTTP (Pull / Per-Object)',
        'Iterated vs. Recursive DNS Queries'
      ],
      diagrams: [
        'Socket Boundary (App Developer vs. OS)',
        'Non-Persistent HTTP Timeline (2 RTT)',
        'Cookies 4-Component Sequence (Susan/Amazon)',
        'Web Cache Proxy Topology',
        'Email 6-Step Alice → Bob Architecture',
        'DNS Hierarchy + Iterated vs. Recursive Flows'
      ],
      importantDetails: [
        'Apps run ONLY on End Systems (never Network Core)',
        'Neither TCP nor UDP provides Timing, Min Throughput, or Security',
        'IMAP/POP are NEVER used between sender & receiver mail servers (only SMTP!)',
        'NAT / Address Translation is NOT a DNS service',
        'Local DNS does not strictly belong to the 3-tier hierarchy (`ipconfig /all`)'
      ]
    },
    matrix: [
      { slide: '2-1, 2-2', count: 2, topic: 'Title & Overview', concept: 'صفحة العنوان وفهرس طبقة التطبيقات', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '2-3 → 2-6', count: 4, topic: 'Network Apps, Client-Server & P2P', concept: 'التطبيقات على الأطراف فقط + Client-Server vs P2P (Self-scalability)', category: 'Main Concepts', conceptId: 'app-architectures-requirements', verified: true },
      { slide: '2-7 → 2-9', count: 3, topic: 'Processes, Sockets & Addressing', concept: 'IPC vs الرسائل، بوابة الـ Socket (OS vs Dev)، و IP + Port (HTTP 80, Mail 25)', category: 'Main Concepts', conceptId: 'sockets-addressing', verified: true },
      { slide: '2-10 → 2-14', count: 5, topic: 'Protocol Rules, Requirements & TCP/UDP Table', concept: 'البروتوكولات المفتوحة/الخاصة، المتطلبات الـ 4 (Elastic)، جدول التطبيقات وما لا يقدمه TCP/UDP', category: 'Comparisons', conceptId: 'app-architectures-requirements', verified: true },
      { slide: '2-15', count: 1, topic: 'Overview Divider', concept: 'فاصل قسم الويب', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '2-16 → 2-18', count: 3, topic: 'Web Objects, URL & HTTP Stateless', concept: 'مكونات صفحة الويب، URL (host+path)، HTTP فوق TCP 80، ومعنى Stateless', category: 'Main Concepts', conceptId: 'http-web', verified: true },
      { slide: '2-19 → 2-23', count: 5, topic: 'Non-Persistent vs. Persistent HTTP', concept: 'مثال 10 صور JPEG، معادلة 2RTT+trans، الاتصالات المتوازية، و Persistent HTTP/1.1', category: 'Equations & Calculations', conceptId: 'http-web', verified: true },
      { slide: '2-24 → 2-27', count: 4, topic: 'HTTP Request/Response, Methods & Status Codes', concept: 'صيغة الطلب/الرد، GET/POST/HEAD/PUT، والأكواد 200/301(Location)/400/404/505', category: 'Sub Concepts', conceptId: 'http-messages-status', verified: true },
      { slide: '2-28 → 2-31', count: 4, topic: 'HTTP Cookies & Privacy', concept: 'انهيار t\'، المكونات الـ 4 للكوكيز، تتبع Amazon 1678، الاستخدامات الـ 4، و 3rd-party tracking', category: 'Mechanisms & Processes', conceptId: 'cookies-web-caching', verified: true },
      { slide: '2-32 → 2-33', count: 2, topic: 'Web Caches (Proxy Servers)', concept: 'عمل الويب كاش كـ Client + Server معاً والفوائد الـ 3 للـ Caching', category: 'Diagrams & Architectures', conceptId: 'cookies-web-caching', verified: true },
      { slide: '2-34', count: 1, topic: 'Overview Divider', concept: 'فاصل قسم الإيميل', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '2-35 → 2-41', count: 7, topic: 'Email Architecture, SMTP, RFC 2822 & IMAP', concept: 'المكونات الـ 3، مراحل SMTP [RFC 5321]، خطوات Alice→Bob، مقارنة SMTP/HTTP، صيغة RFC 2822، و IMAP [RFC 3501]', category: 'Main Concepts', conceptId: 'email-smtp-imap', verified: true },
      { slide: '2-42', count: 1, topic: 'Overview Divider', concept: 'فاصل قسم DNS', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '2-43 → 2-45', count: 3, topic: 'DNS Services & Decentralization', concept: 'خدمات DNS الأربع، لماذا ليس مركزياً (4 أسباب)، وأرقام Comcast/Akamai', category: 'Main Concepts', conceptId: 'dns-system', verified: true },
      { slide: '2-46 → 2-49', count: 4, topic: 'DNS Hierarchy (Root, TLD, Auth, Local)', concept: '13 سيرفر Root (ICANN/DNSSEC)، TLD (Network Solutions/Educause)، Authoritative، و Local DNS', category: 'Diagrams & Architectures', conceptId: 'dns-system', verified: true },
      { slide: '2-50 → 2-52', count: 3, topic: 'Iterated/Recursive & DNS Records', concept: 'استعلام Iterated vs Recursive، وصيغة Resource Records (A, NS, CNAME, MX)', category: 'Sub Concepts', conceptId: 'dns-system', verified: true }
    ]
  },

  'Ch.3': {
    code: 'Ch.3',
    title: 'طبقة النقل (UDP, rdt, TCP & Congestion Control)',
    sourceFile: 'Chapter 3-Transport Layer.pdf (57 Slides)',
    totalSlides: 57,
    structuralSlides: [1, 2, 8, 21, 31, 41, 50],
    previousConceptCount: 3,
    addedConceptCount: 3,
    inventory: {
      mainConcepts: [
        'Transport Layer Services & Sender/Receiver Actions',
        'UDP (Connectionless Transport) & Internet Checksum',
        'Principles of Reliable Data Transfer (rdt1.0 → rdt2.1)',
        'TCP Overview, Segment Structure, Seq/ACK & Fast Retransmit',
        'TCP Flow Control (rwnd) & Connection Management (3-Way Handshake / FIN)',
        'TCP Congestion Control (AIMD, Slow Start, ssthresh, Reno vs. Tahoe)'
      ],
      subConcepts: [
        'Process-to-Process vs. Host-to-Host',
        'UDP 4 Uses (Streaming, DNS, SNMP, HTTP/3) & 8-Byte Header',
        '16-bit Wraparound Checksum & Why It Is Weak Protection',
        'Stop-and-Wait & rdt2.0 Fatal Flaw (Corrupted ACK/NAK)',
        'rdt2.1 Sequence Numbers (0, 1) & Doubled States',
        'TCP Segment Header Fields (Seq, ACK, HLEN, Flags C/E/U/A/P/R/S/F, rwnd)',
        'Telnet Byte-Stream Seq/ACK Example',
        'RFC 5681 4 Receiver ACK Rules (Delayed ACK 500ms)',
        '3 Retransmission Scenarios (Lost ACK, Premature Timeout, Cumulative ACK)',
        'RcvBuffer (4096B default) & Socket API Calls',
        'TCP Closing with FIN=1'
      ],
      technicalTerms: [
        'Segment', 'Demultiplexing', 'RFC 768', 'Wraparound', '1\'s Complement',
        'Stop-and-Wait', 'ACK / NAK', 'MSS', 'Full Duplex', 'Pipelining',
        'Cumulative ACK', 'Delayed ACK (500ms)', 'Fast Retransmit', 'Triple Duplicate ACK',
        'RcvBuffer', 'rwnd', 'SYN / SYN-ACK / FIN', 'SYNSENT / SYN RCVD / ESTAB',
        'cwnd', 'AIMD', 'Slow Start', 'Congestion Avoidance', 'ssthresh', 'TCP Reno / Tahoe'
      ],
      mechanisms: [
        'Transport Multiplexing & Demultiplexing via Socket',
        '16-bit Internet Checksum Computation & Verification',
        'TCP Simplified Sender (Single Timer for Oldest UnACKed)',
        'TCP Fast Retransmit (3 Dup ACKs)',
        'TCP Flow Control via rwnd Advertisement',
        'TCP 3-Way Handshake & FIN Teardown',
        'TCP AIMD & Slow Start Transition at ssthresh'
      ],
      algorithms: [
        'Internet Checksum Algorithm',
        'rdt1.0 / rdt2.0 / rdt2.1 State Progression',
        'TCP Congestion Control (Reno vs. Tahoe)'
      ],
      equations: [
        'UDP Header = 8 bytes (4 × 16-bit)',
        'TCP Header = HLEN × 4 bytes (20–60 bytes)',
        'LastByteSent − LastByteAcked ≤ min(cwnd, rwnd)',
        'TCP Rate ≈ cwnd / RTT  (bytes/sec)',
        'On Loss: ssthresh = floor(cwnd / 2)'
      ],
      comparisons: [
        'Transport Layer vs. Network Layer',
        'TCP vs. UDP',
        'rdt1.0 vs. rdt2.0 vs. rdt2.1',
        'Flow Control (rwnd) vs. Congestion Control (cwnd)',
        'TCP Reno vs. TCP Tahoe (3 Dup ACKs vs. Timeout)'
      ],
      diagrams: [
        'Transport Sender/Receiver Stack & SNMP-over-UDP',
        'UDP 8-Byte Header & Checksum Bit-Flip Weakness',
        'TCP Header & Telnet Seq/ACK Sequence',
        'TCP Retransmission & Fast Retransmit Timelines',
        'RcvBuffer / rwnd & 3-Way Handshake State Diagram',
        'AIMD Sawtooth & Slow Start → CA Curve'
      ],
      importantDetails: [
        'TCP & UDP guarantee neither Delay nor Bandwidth',
        'HTTP/3 adds reliability & congestion control in the Application Layer over UDP',
        'Two opposite bit flips in the same column produce the exact same UDP Checksum!',
        '3rd segment of TCP 3-Way Handshake MAY carry client-to-server data',
        'Delayed ACK waits up to 500 ms; RcvBuffer typical default = 4096 bytes'
      ]
    },
    matrix: [
      { slide: '3-1, 3-2', count: 2, topic: 'Title & Roadmap', concept: 'صفحة العنوان وفهرس طبقة النقل', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-3 → 3-7', count: 5, topic: 'Transport Services, Actions & TCP/UDP Intro', concept: 'Process-to-Process vs Host-to-Host، أفعال المرسل والمستقبل، وما لا يقدمه TCP/UDP', category: 'Main Concepts', conceptId: 'transport-services-actions', verified: true },
      { slide: '3-8', count: 1, topic: 'Roadmap Divider', concept: 'فاصل قسم UDP', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-9 → 3-15', count: 7, topic: 'UDP Overview, Uses, SNMP Actions & 8B Header', concept: 'أسباب وجود UDP، استخداماته (DNS/SNMP/HTTP3)، أفعال SNMP، وهيدر الـ 8 بايت', category: 'Main Concepts', conceptId: 'udp-checksum', verified: true },
      { slide: '3-16 → 3-20', count: 5, topic: 'UDP 16-bit Checksum & Weak Protection', concept: 'حساب Internet Checksum (Wraparound + 1\'s Complement) ومثال ضعف الحماية مع انقلاب بتين', category: 'Algorithms', conceptId: 'udp-checksum', verified: true },
      { slide: '3-21', count: 1, topic: 'Roadmap Divider', concept: 'فاصل قسم rdt', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-22 → 3-30', count: 9, topic: 'Principles of rdt (1.0 → 2.0 → 2.1)', concept: 'القناة غير الموثوقة، rdt1.0، rdt2.0 (Stop-and-Wait وعيب تلف ACK/NAK)، و rdt2.1 (Seq 0/1)', category: 'Algorithms', conceptId: 'rdt-principles', verified: true },
      { slide: '3-31', count: 1, topic: 'Roadmap Divider', concept: 'فاصل قسم TCP', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-32 → 3-35', count: 4, topic: 'TCP Overview, Header Structure & Telnet Seq/ACK', concept: 'خصائص TCP، جميع حقول هيدر TCP، أرقام البايتات، ومثال Telnet (Seq=42, ACK=79)', category: 'Main Concepts', conceptId: 'tcp-reliability', verified: true },
      { slide: '3-36 → 3-40', count: 5, topic: 'TCP Sender, RFC 5681 ACKs, Retransmissions & Fast Retransmit', concept: 'المؤقت المفرد، قواعد ACK الأربع (Delayed 500ms)، سيناريوهات الفقد الـ 3، و 3 Duplicate ACKs', category: 'Mechanisms & Processes', conceptId: 'tcp-reliability', verified: true },
      { slide: '3-41', count: 1, topic: 'Roadmap Divider', concept: 'فاصل Flow Control & Handshake', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-42 → 3-47', count: 6, topic: 'TCP Flow Control (RcvBuffer & rwnd)', concept: 'حماية ذاكرة الاستقبال (RcvBuffer = 4096B) عبر الإعلان عن rwnd في هيدر TCP', category: 'Mechanisms & Processes', conceptId: 'tcp-flow-and-connection', verified: true },
      { slide: '3-48 → 3-49', count: 2, topic: 'TCP 3-Way Handshake & FIN Closing', concept: 'SYN/SYN-ACK/ACK بحالات LISTEN/SYNSENT/SYN RCVD/ESTAB ودوال Socket + إغلاق FIN=1', category: 'Diagrams & Architectures', conceptId: 'tcp-flow-and-connection', verified: true },
      { slide: '3-50', count: 1, topic: 'Roadmap Divider', concept: 'فاصل Congestion Control', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '3-51 → 3-57', count: 7, topic: 'TCP Congestion Control (AIMD, Slow Start, Reno/Tahoe)', concept: 'منحنى AIMD، معادلة cwnd/RTT، Slow Start (×2)، انتقال ssthresh، ومقارنة Reno و Tahoe والأمثلة', category: 'Algorithms', conceptId: 'tcp-congestion-control', verified: true }
    ]
  },

  'Ch.4': {
    code: 'Ch.4',
    title: 'طبقة الشبكة الكاملة (Data Plane + Control Plane + ICMP)',
    sourceFile: 'Chapter 4-Network Layer.pptx (121 Slides)',
    totalSlides: 121,
    structuralSlides: [1, 2, 13, 41, 58, 71, 75, 82, 104, 112, 120],
    previousConceptCount: 15,
    addedConceptCount: 5,
    inventory: {
      mainConcepts: [
        'Forwarding (Data Plane) vs. Routing (Control Plane)',
        'Per-Router vs. SDN Control Plane & Service Models (Best-Effort)',
        'Router Architecture & Input Port / Forwarding Table',
        'Longest Prefix Matching & TCAM',
        'Switching Fabrics (Memory, Bus, Interconnection Network)',
        'Input/Output Queueing, HOL Blocking, Buffer Management & Scheduling',
        'Network Neutrality (FCC 3 Rules)',
        'IPv4 Datagram Format & Header Fields',
        'IPv4 Addressing, Subnets, CIDR & ISP Block Allocation',
        'DHCP (DORA) Plug-and-Play Configuration',
        'NAT (Network Address Translation)',
        'IPv6 (128-bit, 40B Fixed Header) & Tunneling',
        'Routing Graph Abstraction & Algorithm Classification',
        'Link-State Routing (Dijkstra Algorithm)',
        'Distance-Vector Routing (Bellman-Ford)',
        'Scalable Routing & Autonomous Systems (AS)',
        'Intra-AS Routing (RIP, EIGRP, OSPF, Hierarchical OSPF, IS-IS)',
        'Inter-AS Routing (BGP: eBGP, iBGP, AS-PATH, NEXT-HOP, Policy, Hot-Potato)',
        'ICMP (Internet Control Message Protocol)'
      ],
      subConcepts: [
        'Destination-Based vs. Generalized Forwarding (Match+Action)',
        'ATM CBR/ABR vs. Intserv (RFC 1633) vs. Diffserv (RFC 2475)',
        '4 Reflections on Why Best-Effort Won',
        'Cisco 5600 (Bus 32Gbps) vs. Cisco CRS (8 Parallel Planes, 100s Tbps)',
        'Buffer Drop (Tail/Priority) & Congestion Marking (ECN/RED)',
        '4 Scheduling Policies (FCFS/FIFO, Priority, Round Robin, WFQ)',
        'FCC 2015 Rules (No Blocking, No Throttling, No Paid Prioritization)',
        'IPv4 40-Byte TCP+IP Overhead, ToS (DiffServ/ECN), TTL & Fragmentation',
        'Subnet "Island" Recipe (3-Subnet & 6-Subnet Topologies)',
        'ISP /20 → 8 × /23 Allocation Example',
        'DHCP Optional Discover/Offer Skip [RFC 2131] & Ethernet Broadcast',
        'Private IP Ranges (10/8, 172.16/12, 192.168/16) & 4 NAT Controversies',
        'IPv6 3 Removed Features & Google 40% / NIST 1/3 Adoption',
        'Dijkstra Tie-Breaking & O(n²) Time + Message Complexity',
        'DV 9-Node State Diffusion (t=0..4), Good News Fast vs. Count-to-Infinity & Black-holing',
        'Hierarchical OSPF 4 Router Types (Local, ABR, Backbone, Boundary)',
        'BGP Import/Export Policy & 3 Reasons Why Intra ≠ Inter',
        'ICMP Complete 13-Row Type/Code Table (0/0, 3/x, 4/0, 8/0, 9/0, 10/0, 11/0, 12/0)'
      ],
      technicalTerms: [
        'Data Plane', 'Control Plane', 'SDN', 'Remote Controller', 'Control Agent (CA)',
        'Best-Effort', 'QoS', 'Match+Action', 'Line Speed', 'TCAM', 'Switching Fabric',
        'Crossbar / Clos', 'HOL Blocking', 'Tail Drop', 'ECN / RED', 'WFQ', 'Network Neutrality',
        'TTL', 'CIDR', 'Subnet Mask', 'DORA', 'yiaddr', 'NAT Translation Table', 'NAT Traversal',
        'Tunneling', 'Flag Day', 'Link-State Broadcast', 'Predecessor p(v)', 'Count-to-Infinity',
        'Black-holing', 'Autonomous System (AS)', 'Gateway Router', 'ABR', 'LSA',
        'Path Vector', 'eBGP / iBGP', 'AS-PATH', 'NEXT-HOP', 'Hot-Potato Routing', 'ICMP'
      ],
      mechanisms: [
        'Input Port Decentralized Lookup in TCAM',
        'Memory / Bus / Multistage Crossbar Cell Switching',
        'Packet Scheduling & Buffer Management',
        'DHCP 4-Message DORA & Layer Encapsulation',
        '4-Step NAT Outgoing/Incoming Translation',
        'IPv6-in-IPv4 Tunneling (Logical vs. Physical)',
        'OSPF LSA Flooding & Area Summarization',
        'BGP eBGP Advertisement → iBGP Propagation → Hot-Potato Gateway Choice',
        'ICMP Error Reporting with First 8 Bytes of IP Payload'
      ],
      algorithms: [
        'Longest Prefix Matching (LPM)',
        'Dijkstra\'s Link-State Shortest-Path Algorithm',
        'Bellman-Ford Distance-Vector Algorithm',
        'BGP Path-Vector Policy Selection & Hot-Potato Routing'
      ],
      equations: [
        'Switching Rate Target = N × R',
        'WFQ Class Share = w_i / Σ(w_j)',
        'IPv4 + TCP Overhead = 20B + 20B = 40 bytes',
        'Subnet Hosts = 2^(32 − x)',
        'Dijkstra: D(v) = min(D(v), D(w) + c(w,v)), Complexity O(n²) / O(n log n)',
        'Bellman-Ford: D_x(y) = min_v { c(x,v) + D_v(y) }'
      ],
      comparisons: [
        'Forwarding vs. Routing',
        'Per-Router vs. SDN Control Plane',
        'Internet Best-Effort vs. ATM / Intserv / Diffserv',
        'Switching via Memory vs. Bus vs. Interconnection Network',
        'IPv4 (20B, 32-bit) vs. IPv6 (40B fixed, 128-bit)',
        'Link-State (Dijkstra) vs. Distance-Vector (Bellman-Ford) vs. Path-Vector (BGP)',
        'RIP vs. OSPF vs. EIGRP vs. IS-IS',
        'Intra-AS vs. Inter-AS & eBGP vs. iBGP'
      ],
      diagrams: [
        'Per-Router vs. SDN Architecture',
        'Generic Router Architecture & Roundabout Analogy',
        'Switching Fabrics (Memory, Bus, Crossbar, 8 Parallel Planes)',
        'Input HOL Blocking & Output Scheduling Queues',
        'IPv4 & IPv6 Datagram Headers + IPv6 Tunneling',
        'Subnets (3-Subnet & 6-Subnet), DHCP DORA & NAT 4-Step Trace',
        'Dijkstra 6-Node Worked Graph + Forwarding Table',
        'Distance-Vector 9-Node Diffusion & Count-to-Infinity Triangle',
        'Hierarchical OSPF Areas & Multi-AS eBGP/iBGP Topology'
      ],
      importantDetails: [
        'Data Plane = Hardware (nanoseconds); Control Plane = Software (milliseconds)',
        'Switching via Memory requires 2 system bus crossings per datagram',
        'HOL Blocking occurs at INPUT Port Queueing (not output!)',
        'IPv4 header has NO Port Numbers; Reassembly happens ONLY at destination',
        'IPv6 removes Checksum, Fragmentation, and Options',
        'OSPF runs directly over IP (authenticated); BGP runs over semi-permanent TCP',
        'ICMP 4/0 Source Quench is NOT used; ICMP carries first 8 bytes of offending IP datagram'
      ]
    },
    matrix: [
      { slide: '4-1, 4-2', count: 2, topic: 'Title & Data Plane Roadmap', concept: 'صفحة العنوان وخريطة الـ Data Plane', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '4-3 → 4-5', count: 3, topic: 'Network Layer Services, Forwarding & Routing', concept: 'دور الأجهزة والراوترات، Forwarding (Data Plane) vs Routing (Control Plane)', category: 'Main Concepts', conceptId: 'forwarding', verified: true },
      { slide: '4-6 → 4-12', count: 7, topic: 'Per-Router vs. SDN & Service Models (Best-Effort)', concept: 'Per-Router vs SDN (Remote Controller + CA)، جدول QoS (ATM/Intserv/Diffserv)، و 4 أسباب لنجاح Best-Effort', category: 'Main Concepts', conceptId: 'network-service-and-sdn', verified: true },
      { slide: '4-13', count: 1, topic: 'Roadmap Divider', concept: 'فاصل مكونات الراوتر', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '4-14 → 4-19', count: 6, topic: 'Router Overview & Input Port Functions', concept: 'هاردوير ns vs سوفتوير ms، تشبيه الصينية، وظائف Input Port، و Destination vs Generalized Forwarding', category: 'Diagrams & Architectures', conceptId: 'forwarding-table', verified: true },
      { slide: '4-20 → 4-24', count: 5, topic: 'Longest Prefix Matching & TCAM', concept: 'قاعدة LPM، الأمثلة الثنائية (Interfaces 0–3)، وذاكرة TCAM (نبضة ساعة واحدة / Cisco Catalyst ~1M)', category: 'Algorithms', conceptId: 'longest-prefix-matching', verified: true },
      { slide: '4-25 → 4-30', count: 6, topic: 'Switching Fabrics (Memory, Bus, Crossbar)', concept: 'معدل NR، التبديل عبر Memory (2 bus crossings)، Bus (Cisco 5600)، و Interconnection/Crossbar/CRS 8 planes', category: 'Diagrams & Architectures', conceptId: 'switching-fabrics', verified: true },
      { slide: '4-31 → 4-38', count: 8, topic: 'HOL Blocking, Buffer Management & Scheduling', concept: 'HOL Blocking في الدخول، طوابير الخروج، Tail/Priority Drop و ECN/RED، وجدولة FCFS/Priority/RR/WFQ', category: 'Mechanisms & Processes', conceptId: 'router-architecture-hol', verified: true },
      { slide: '4-39 → 4-40', count: 2, topic: 'Network Neutrality (FCC Rules)', concept: 'مبدأ حيادية الشبكة وقواعد 2015 US FCC الثلاث (No Blocking, No Throttling, No Paid Prioritization)', category: 'Important Details', conceptId: 'network-neutrality', verified: true },
      { slide: '4-41', count: 1, topic: 'Roadmap Divider', concept: 'فاصل بروتوكول IP', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '4-42 → 4-43', count: 2, topic: 'Internet Network Layer & IPv4 Datagram Format', concept: 'ركائز طبقة الشبكة الثلاث + جميع حقول هيدر IPv4 (20B، 40B مع TCP، ToS/DiffServ/ECN، TTL، Fragmentation)', category: 'Diagrams & Architectures', conceptId: 'ipv4-datagram-format', verified: true },
      { slide: '4-44 → 4-50, 4-57', count: 8, topic: 'IPv4 Addressing, Subnets, CIDR & ISP Blocks', concept: 'العنوان للواجهة، Dotted-decimal، وصفة الجزر (3 و 6 Subnets)، صيغة CIDR (/x)، وتقسيم كتلة ISP /20 لـ 8×/23', category: 'Main Concepts', conceptId: 'ipv4-subnetting-cidr', verified: true },
      { slide: '4-51 → 4-56', count: 6, topic: 'DHCP (DORA) Scenario & Encapsulation', concept: 'الثابت vs DHCP، رسائل DORA بحقولها (0.0.0.0:68→255.255.255.255:67, yiaddr, 3600s)، التخطي الاختياري، والتغليف', category: 'Mechanisms & Processes', conceptId: 'dhcp-dora', verified: true },
      { slide: '4-58', count: 1, topic: 'Roadmap Divider', concept: 'فاصل NAT', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '4-59 → 4-63', count: 5, topic: 'NAT Translation, Private IPs & Controversies', concept: 'العناوين الخاصة الـ 3، المميزات الـ 4، جدول NAT وتتبع 10.0.0.1:3345↔138.76.29.7:5001، والانتقادات الـ 4', category: 'Mechanisms & Processes', conceptId: 'nat-translation', verified: true },
      { slide: '4-64 → 4-70', count: 7, topic: 'IPv6 Format, Tunneling & Adoption', concept: 'دوافع IPv6، هيدر 40B الثابت، المحذوفات الـ 3، الانتقال بـ Tunneling (المنطقي والفيزيائي)، وتبني Google/NIST', category: 'Main Concepts', conceptId: 'ipv6-tunneling', verified: true },
      { slide: '5-71', count: 1, topic: 'Control Plane Roadmap', concept: 'فاصل بداية الـ Control Plane', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '5-72 → 5-74', count: 3, topic: 'Routing Goal, Graph G=(N,E) & Classification', concept: 'هدف التوجيه، تجريد الرسم البياني وتكلفة الروابط، وتصنيف Global/Decentralized و Dynamic/Static', category: 'Main Concepts', conceptId: 'routing', verified: true },
      { slide: '5-75', count: 1, topic: 'Roadmap Divider', concept: 'فاصل Link-State', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '5-76 → 5-81', count: 6, topic: 'Dijkstra\'s Link-State Algorithm & Complexity', concept: 'البث، الرموز (D, p, N\')، الكود الكامل، مثالان محلولان + جدول التمرير، وتعقيد O(n²)/O(n log n) وقت ورسائل', category: 'Algorithms', conceptId: 'link-state-dijkstra', verified: true },
      { slide: '5-82', count: 1, topic: 'Roadmap Divider', concept: 'فاصل Distance-Vector', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '5-83 → 5-103', count: 21, topic: 'Distance-Vector (Bellman-Ford), Diffusion, Count-to-Infinity & LS vs DV', concept: 'معادلة Bellman-Ford، المثال المحلول، التتبع اللامركزي وانتشار الحالة (t=0..4)، الأخبار الجيدة vs Count-to-Infinity، و Black-holing', category: 'Algorithms', conceptId: 'distance-vector-bellman-ford', verified: true },
      { slide: '5-104', count: 1, topic: 'Roadmap Divider', concept: 'فاصل التوجيه القابل للتوسع', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '5-105 → 5-108', count: 4, topic: 'Scalable Routing & Autonomous Systems (AS)', concept: 'مشكلة Scale و Administrative Autonomy، تجميع الـ AS، Gateway Routers، وتعاون Intra-AS و Inter-AS', category: 'Main Concepts', conceptId: 'autonomous-system', verified: true },
      { slide: '5-109 → 5-111', count: 3, topic: 'Intra-AS Protocols (RIP, EIGRP, OSPF, IS-IS) & Hierarchical OSPF', concept: 'مقارنة RIP/EIGRP/OSPF/IS-IS، خصائص OSPF (فوق IP، مصادقة)، وتقسيم Areas و ABR و Backbone و Boundary', category: 'Main Concepts', conceptId: 'intra-as-routing', verified: true },
      { slide: '5-112', count: 1, topic: 'Roadmap Divider', concept: 'فاصل BGP', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '5-113 → 5-119', count: 7, topic: 'BGP (eBGP/iBGP, Path Vector, AS-PATH, NEXT-HOP, Policy & Intra vs Inter)', concept: 'غراء الإنترنت، eBGP vs iBGP، جلسات TCP، إعلانات AS-PATH/NEXT-HOP، سياسات Import/Export، و 3 أسباب لاختلاف Intra/Inter', category: 'Main Concepts', conceptId: 'inter-as-routing', verified: true },
      { slide: '5-108, 5-118 (Ext)', count: 0, topic: 'Hot-Potato Gateway Selection', concept: 'اختيار بوابة الخروج بأقل تكلفة داخلية عند تعدد البوابات (مرتبط بسلايدات 108 و 118)', category: 'Algorithms', conceptId: 'hot-potato-routing', verified: true },
      { slide: '5-120', count: 1, topic: 'Roadmap Divider', concept: 'فاصل ICMP', category: 'Title / Roadmap', conceptId: null, verified: true },
      { slide: '4-121', count: 1, topic: 'ICMP Protocol & Full Type/Code Table', concept: 'ICMP فوق IP، أول 8 بايت من الحزمة المسببة، والجدول الرسمي الكامل (0/0, 3/x, 4/0, 8/0, 9/0, 10/0, 11/0, 12/0)', category: 'Main Concepts', conceptId: 'icmp-protocol', verified: true }
    ]
  }
};

export function getChapterCoverageStats(chapterCode, conceptsInChapter, getStatusFn) {
  const meta = CHAPTER_COVERAGE[chapterCode];
  if (!meta) return null;

  const inv = meta.inventory;
  const totalInventoryItems = INVENTORY_CATEGORIES.reduce((acc, cat) => acc + (inv[cat.key]?.length || 0), 0);

  const instructionalRows = meta.matrix.filter(r => r.category !== 'Title / Roadmap');
  const verifiedRows = instructionalRows.filter(r => r.verified && r.conceptId);
  const verifiedCoveragePct = instructionalRows.length
    ? Math.round((verifiedRows.length / instructionalRows.length) * 100)
    : 0;

  const slidesAccounted = meta.matrix.reduce((acc, r) => acc + (r.count || 0), 0);
  const uncoveredSlides = Math.max(0, meta.totalSlides - slidesAccounted);

  let understood = 0;
  let studying = 0;
  let needsReview = 0;
  let notStarted = 0;

  for (const c of conceptsInChapter) {
    const st = getStatusFn(c.id);
    if (st === 'understood') understood++;
    else if (st === 'studying') studying++;
    else if (st === 'needs_review') needsReview++;
    else notStarted++;
  }

  return {
    ...meta,
    totalConcepts: conceptsInChapter.length,
    totalInventoryItems,
    instructionalRowCount: instructionalRows.length,
    verifiedRowCount: verifiedRows.length,
    verifiedCoveragePct,
    slidesAccounted,
    uncoveredSlides,
    understood,
    studying,
    needsReview,
    notStarted,
    remaining: conceptsInChapter.length - understood,
    masteryPct: conceptsInChapter.length ? Math.round((understood / conceptsInChapter.length) * 100) : 0
  };
}
