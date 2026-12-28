/**
 * Interactive Core Layers SVG Diagrams (5 Diagrams):
 * 6. tcp-handshake (TCP 3-Way Handshake)
 * 7. dns-resolution (DNS Resolution Hierarchy)
 * 8. dhcp-dora (DHCP DORA Process)
 * 9. nat-translation (NAT Translation Table — Slide 4-62)
 * 10. encapsulation (Packet Encapsulation across 5 Layers)
 */

export const CORE_DIAGRAMS = [
  {
    id: 'tcp-handshake',
    title: 'TCP Three-Way Handshake',
    arTitle: 'المصافحة الثلاثية لفتح اتصال TCP (اضغط على أي خطوة)',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-48 & 3-49',
    desc: 'اضغط على أي رسالة أو حالة اتصال لفهم كيف يتفق العميل والسيرفر على أرقام البداية قبل نقل البيانات.',
    svg: `<svg viewBox="0 0 640 198" width="640">
      <defs><marker id="v_arrTCP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#38bdf8"/></marker></defs>
      <rect x="46" y="12" width="140" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/><text x="116" y="32" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">TCP Client</text>
      <rect x="454" y="12" width="140" height="32" rx="8" fill="#172554" stroke="#34d399" stroke-width="1.6"/><text x="524" y="32" fill="#6ee7b7" font-size="12" font-weight="700" text-anchor="middle">TCP Server (LISTEN)</text>
      <line x1="116" y1="44" x2="116" y2="188" stroke="#475569" stroke-width="2"/>
      <line x1="524" y1="44" x2="524" y2="188" stroke="#475569" stroke-width="2"/>
      <g class="diagram-clickable" data-part="syn">
        <line x1="116" y1="66" x2="520" y2="86" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#v_arrTCP)"/>
        <rect x="200" y="50" width="240" height="22" rx="6" fill="#0c2742" stroke="#38bdf8"/>
        <text x="320" y="65" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">1) SYN = 1,  Seq = x   (SYNSENT)</text>
      </g>
      <g class="diagram-clickable" data-part="synack">
        <line x1="524" y1="104" x2="120" y2="124" stroke="#34d399" stroke-width="2.4" marker-end="url(#v_arrTCP)"/>
        <rect x="175" y="92" width="290" height="22" rx="6" fill="#0b2d26" stroke="#34d399"/>
        <text x="320" y="107" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">2) SYN = 1, Seq = y, ACK = 1, ACKnum = x+1</text>
      </g>
      <g class="diagram-clickable" data-part="ack">
        <line x1="116" y1="142" x2="520" y2="162" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#v_arrTCP)"/>
        <rect x="185" y="132" width="270" height="22" rx="6" fill="#38240b" stroke="#f59e0b"/>
        <text x="320" y="147" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">3) ACK = 1, ACKnum = y+1  (+ Data ok!)</text>
      </g>
      <g class="diagram-clickable" data-part="estab">
        <rect x="44" y="164" width="144" height="24" rx="6" fill="#064e3b" stroke="#34d399"/><text x="116" y="180" fill="#ecfdf5" font-size="10.5" font-weight="700" text-anchor="middle">ESTAB (متصل ✓)</text>
        <rect x="452" y="164" width="144" height="24" rx="6" fill="#064e3b" stroke="#34d399"/><text x="524" y="180" fill="#ecfdf5" font-size="10.5" font-weight="700" text-anchor="middle">ESTAB (متصل ✓)</text>
      </g>
    </svg>`,
    parts: {
      syn: { title: 'الخطوة 1: SYN = 1, Seq = x', text: 'العميل يطلب فتح الاتصال ويختار رقم بداية عشوائي x، ويدخل حالة SYNSENT. (ملحوظة: SYN=1 مجرد علم/لمبة Flag وليست عداداً!).', link: '#/concept/tcp-reliability' },
      synack: { title: 'الخطوة 2: SYN-ACK', text: 'السيرفر يوافق، يخصّص ذاكرة (Buffers)، يختار رقم بدايته y، ويرد بـ ACKnum = x+1 تأكيداً لاستلام SYN العميل، ويدخل حالة SYN RCVD.', link: '#/concept/tcp-reliability' },
      ack: { title: 'الخطوة 3: ACK = 1, ACKnum = y+1', text: 'العميل يؤكد استلام SYN السيرفر — وهذه الرسالة الثالثة يمكنها حمل بيانات التطبيق فوراً (مثل طلب HTTP GET)!', link: '#/concept/tcp-reliability' },
      estab: { title: 'حالة ESTAB (وإغلاق الاتصال بـ FIN)', text: 'أصبح الاتصال مفتوحاً ثنائي الاتجاه (Full-Duplex). وعند الانتهاء يغلق كل طرف جهته بإرسال علم FIN = 1.', link: '#/protocol/tcp' }
    }
  },

  {
    id: 'dns-resolution',
    title: 'DNS Hierarchy & Name Resolution',
    arTitle: 'هرمية DNS ورحلة ترجمة اسم الموقع إلى IP',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-46 → 2-52',
    desc: 'اضغط على أي طبقة من طبقات DNS الأربع لفهم دورها في ترجمة الاسم (مثل gaia.cs.umass.edu) إلى عنوان IP.',
    svg: `<svg viewBox="0 0 640 205" width="640">
      <defs><marker id="v_arrDNS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#38bdf8"/></marker></defs>
      <g class="diagram-clickable" data-part="client">
        <rect x="20" y="136" width="128" height="50" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
        <text x="84" y="158" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Requesting Host</text>
        <text x="84" y="175" fill="#93c5fd" font-size="9.2" text-anchor="middle">يحتاج IP لموقع</text>
      </g>
      <g class="diagram-clickable" data-part="local">
        <rect x="218" y="136" width="150" height="50" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/>
        <text x="293" y="158" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Local DNS (ISP)</text>
        <text x="293" y="175" fill="#a7f3d0" font-size="9.2" text-anchor="middle">يعمل كـ Proxy + Cache</text>
      </g>
      <g class="diagram-clickable" data-part="root">
        <rect x="218" y="14" width="150" height="48" rx="8" fill="#1d4ed8" fill-opacity="0.7" stroke="#60a5fa" stroke-width="1.8"/>
        <text x="293" y="35" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Root DNS</text>
        <text x="293" y="51" fill="#bae6fd" font-size="9.2" text-anchor="middle">13 Logical / ICANN</text>
      </g>
      <g class="diagram-clickable" data-part="tld">
        <rect x="448" y="62" width="170" height="48" rx="8" fill="#4c1d95" fill-opacity="0.7" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="533" y="83" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">TLD DNS Server</text>
        <text x="533" y="99" fill="#ddd6fe" font-size="9.2" text-anchor="middle">.com · .edu · .org · .eg</text>
      </g>
      <g class="diagram-clickable" data-part="auth">
        <rect x="448" y="136" width="170" height="50" rx="8" fill="#0f766e" fill-opacity="0.75" stroke="#2dd4bf" stroke-width="1.8"/>
        <text x="533" y="158" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Authoritative DNS</text>
        <text x="533" y="175" fill="#99f6e4" font-size="9.2" text-anchor="middle">صاحب السجل النهائي (A)</text>
      </g>
      <line x1="148" y1="161" x2="214" y2="161" stroke="#38bdf8" stroke-width="2" marker-end="url(#v_arrDNS)"/>
      <text x="181" y="153" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">1) Query</text>
      <line x1="293" y1="136" x2="293" y2="66" stroke="#60a5fa" stroke-width="2" marker-end="url(#v_arrDNS)"/>
      <text x="255" y="102" fill="#93c5fd" font-size="9.2" font-weight="700">2) Root</text>
      <line x1="368" y1="144" x2="444" y2="96" stroke="#a78bfa" stroke-width="2" marker-end="url(#v_arrDNS)"/>
      <text x="412" y="110" fill="#ddd6fe" font-size="9.2" font-weight="700">3) TLD</text>
      <line x1="368" y1="161" x2="444" y2="161" stroke="#2dd4bf" stroke-width="2" marker-end="url(#v_arrDNS)"/>
      <text x="406" y="153" fill="#99f6e4" font-size="9.2" font-weight="700">4) Auth</text>
    </svg>`,
    parts: {
      client: { title: 'الجهاز الطالب (Host)', text: 'يرسل استعلام DNS فوق UDP (منفذ 53) إلى الـ Local DNS الخاص بشركة الإنترنت.', link: '#/concept/dns-system' },
      local: { title: 'Local DNS Server (الوسيط والكاش)', text: 'إذا كان العنوان محفوظاً في الـ Cache يرد فوراً! وإلا يقوم بالاستعلام التكراري (Iterated) نيابة عن العميل.', link: '#/concept/dns-system' },
      root: { title: 'Root DNS (13 سيرفر جذر منطقي)', text: 'تديرها منظمة ICANN مع حماية DNSSEC، وتوجه الاستعلام إلى سيرفر الامتداد (TLD) المناسب.', link: '#/protocol/dns' },
      tld: { title: 'Top-Level Domain (TLD)', text: 'مسؤول عن الامتدادات مثل .com و .edu و .eg ويوجه الاستعلام لسيرفر المؤسسة نفسها (Authoritative).', link: '#/protocol/dns' },
      auth: { title: 'Authoritative DNS Server', text: 'السيرفر الرسمي للمؤسسة، وهو الذي يعيد سجل type=A بالـ IP الحقيقي (أو CNAME للاسم المستعار أو MX للإيميل).', link: '#/concept/dns-system' }
    }
  },

  {
    id: 'dhcp-dora',
    title: 'DHCP Process (D-O-R-A)',
    arTitle: 'عملية الحصول على IP تلقائياً عبر DHCP (DORA)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-51 → 4-56',
    desc: 'اضغط على أي رسالة من الرسائل الأربع لتفهم العناوين والمنافذ وما الذي يستلمه جهازك.',
    svg: `<svg viewBox="0 0 640 185" width="640">
      <defs><marker id="v_arrDHCP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#38bdf8"/></marker></defs>
      <rect x="38" y="10" width="166" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/><text x="121" y="30" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Client (UDP :68)</text>
      <rect x="436" y="10" width="166" height="32" rx="8" fill="#172554" stroke="#34d399" stroke-width="1.6"/><text x="519" y="30" fill="#6ee7b7" font-size="11" font-weight="700" text-anchor="middle">DHCP Server (UDP :67)</text>
      <line x1="121" y1="42" x2="121" y2="176" stroke="#475569" stroke-width="2"/>
      <line x1="519" y1="42" x2="519" y2="176" stroke="#475569" stroke-width="2"/>
      <g class="diagram-clickable" data-part="discover">
        <line x1="121" y1="62" x2="515" y2="74" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#v_arrDHCP)"/>
        <rect x="175" y="48" width="290" height="20" rx="5" fill="#0c2742" stroke="#38bdf8"/>
        <text x="320" y="62" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">1) D — Discover (0.0.0.0 → 255.255.255.255)</text>
      </g>
      <g class="diagram-clickable" data-part="offer">
        <line x1="519" y1="92" x2="125" y2="104" stroke="#34d399" stroke-width="2.2" marker-end="url(#v_arrDHCP)"/>
        <rect x="195" y="79" width="250" height="20" rx="5" fill="#0b2d26" stroke="#34d399"/>
        <text x="320" y="93" fill="#a7f3d0" font-size="10" font-weight="700" text-anchor="middle">2) O — Offer (yiaddr: 223.1.2.4, 3600s)</text>
      </g>
      <g class="diagram-clickable" data-part="request">
        <line x1="121" y1="122" x2="515" y2="134" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#v_arrDHCP)"/>
        <rect x="200" y="109" width="240" height="20" rx="5" fill="#38240b" stroke="#f59e0b"/>
        <text x="320" y="123" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">3) R — Request ("احجز 223.1.2.4!")</text>
      </g>
      <g class="diagram-clickable" data-part="ack">
        <line x1="519" y1="152" x2="125" y2="164" stroke="#a78bfa" stroke-width="2.2" marker-end="url(#v_arrDHCP)"/>
        <rect x="170" y="139" width="300" height="20" rx="5" fill="#211842" stroke="#a78bfa"/>
        <text x="320" y="153" fill="#ddd6fe" font-size="10" font-weight="700" text-anchor="middle">4) A — ACK (IP + Mask + Gateway + DNS)</text>
      </g>
    </svg>`,
    parts: {
      discover: { title: '1) DHCP Discover (Broadcast)', text: 'العميل ليس لديه IP بعد فيرسل من 0.0.0.0:68 إلى 255.255.255.255:67 بحثاً عن أي سيرفر DHCP.', link: '#/concept/dhcp-dora' },
      offer: { title: '2) DHCP Offer', text: 'يرد السيرفر بعرض IP مؤقت (yiaddr) ومدة إيجار (Lease Lifetime مثل 3600 ثانية).', link: '#/concept/dhcp-dora' },
      request: { title: '3) DHCP Request', text: 'يوافق العميل على العرض ويطلب تثبيته. (ولو كان العميل يجدّد IP سابقاً يمكنه البدء مباشرة من خطوة Request!).', link: '#/protocol/dhcp' },
      ack: { title: '4) DHCP ACK (الـ 4 معلومات)', text: 'يؤكد السيرفر العنوان ويسلّم العميل 4 حاجات: IP + Subnet Mask + First-hop Router (Gateway) + DNS Server!', link: '#/concept/dhcp-dora' }
    }
  },

  {
    id: 'nat-translation',
    title: 'NAT Translation Table (Slide 4-62)',
    arTitle: 'آلية ترجمة العناوين NAT بخطواتها الأربع',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-59 → 4-63',
    desc: 'اضغط على أي جهاز أو خطوة (1–4) أو جدول NAT لتتبع تبديل (IP, Port) ذهاباً وإياباً.',
    svg: `<svg viewBox="0 0 650 178" width="650">
      <defs><marker id="v_arrNAT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#38bdf8"/></marker></defs>
      <g class="diagram-clickable" data-part="host">
        <rect x="14" y="42" width="136" height="92" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="82" y="68" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Home LAN Host</text>
        <text x="82" y="90" fill="#fde68a" font-size="10.2" font-family="JetBrains Mono, monospace" text-anchor="middle">10.0.0.1:3345</text>
        <text x="82" y="114" fill="#94a3b8" font-size="9" text-anchor="middle">Private IP (10/8)</text>
      </g>
      <g class="diagram-clickable" data-part="table">
        <rect x="218" y="20" width="216" height="136" rx="10" fill="#172554" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="326" y="40" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">NAT Router (138.76.29.7)</text>
        <rect x="230" y="50" width="192" height="94" rx="7" fill="#090d16" stroke="#475569"/>
        <text x="326" y="68" fill="#bae6fd" font-size="9.8" font-weight="700" text-anchor="middle">NAT Translation Table</text>
        <line x1="230" y1="75" x2="422" y2="75" stroke="#334155"/>
        <text x="278" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">WAN Side</text>
        <text x="374" y="93" fill="#94a3b8" font-size="9" text-anchor="middle">LAN Side</text>
        <text x="278" y="115" fill="#6ee7b7" font-size="9" font-weight="700" text-anchor="middle">138.76.29.7, 5001</text>
        <text x="374" y="115" fill="#fde68a" font-size="9" font-weight="700" text-anchor="middle">10.0.0.1, 3345</text>
        <text x="326" y="135" fill="#64748b" font-size="8.5" text-anchor="middle">اضغط للتفاصيل</text>
      </g>
      <g class="diagram-clickable" data-part="server">
        <rect x="502" y="42" width="134" height="92" rx="9" fill="#064e3b" fill-opacity="0.55" stroke="#34d399" stroke-width="1.6"/>
        <text x="569" y="68" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Web Server</text>
        <text x="569" y="90" fill="#a7f3d0" font-size="9.8" font-family="JetBrains Mono, monospace" text-anchor="middle">128.119.40.186</text>
        <text x="569" y="112" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Port 80 (HTTP)</text>
      </g>
      <g class="diagram-clickable" data-part="out">
        <line x1="150" y1="70" x2="214" y2="70" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#v_arrNAT)"/>
        <text x="182" y="61" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">(1) Out</text>
        <line x1="434" y1="70" x2="498" y2="70" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#v_arrNAT)"/>
        <text x="466" y="61" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">(2) :5001</text>
      </g>
      <g class="diagram-clickable" data-part="in">
        <line x1="502" y1="112" x2="438" y2="112" stroke="#34d399" stroke-width="2.2" stroke-dasharray="4,2" marker-end="url(#v_arrNAT)"/>
        <text x="468" y="130" fill="#a7f3d0" font-size="9.5" font-weight="700" text-anchor="middle">(3) Reply</text>
        <line x1="218" y1="112" x2="154" y2="112" stroke="#34d399" stroke-width="2.2" stroke-dasharray="4,2" marker-end="url(#v_arrNAT)"/>
        <text x="184" y="130" fill="#fde68a" font-size="9.5" font-weight="700" text-anchor="middle">(4) LAN</text>
      </g>
    </svg>`,
    parts: {
      host: { title: 'الجهاز الداخلي (Private IP)', text: 'يحمل عنواناً داخلياً من النطاق الخاص (10/8 أو 172.16/12 أو 192.168/16) ولا يراه العالم الخارجي مباشرة.', link: '#/concept/nat-translation' },
      table: { title: 'NAT Translation Table', text: 'يربط كل (Public WAN IP, Port) بـ (Private LAN IP, Port) حتى يميّز الراوتر بين عشرات الأجهزة الداخلية المشاركة لنفس العنوان العام!', link: '#/concept/nat-translation' },
      server: { title: 'سيرفر الويب الخارجي', text: 'يرى الحزمة وكأنها قادمة من 138.76.29.7:5001 فقط، ولا يعرف شيئاً عن 10.0.0.1 بالداخل.', link: '#/concept/nat-translation' },
      out: { title: 'الذهاب (خطوتا 1 و 2)', text: 'يبدّل الراوتر المصدر (Src) من 10.0.0.1:3345 إلى 138.76.29.7:5001 ويحفظ القيد في الجدول، بينما تبقى الوجهة 128.119.40.186:80 ثابتة.', link: '#/concept/nat-translation' },
      in: { title: 'الرجوع (خطوتا 3 و 4)', text: 'يرد السيرفر إلى 138.76.29.7:5001 ← يبحث الراوتر في الجدول ويبدّل الوجهة (Dest) مجدداً إلى 10.0.0.1:3345!', link: '#/concept/nat-translation' }
    }
  },

  {
    id: 'encapsulation',
    title: 'Packet Encapsulation Across the 5 Internet Layers',
    arTitle: 'التغليف عبر الطبقات الخمسة وطبقات كل جهاز',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-45 → 1-51',
    desc: 'اضغط على أي طبقة أو جهاز لتفهم اسم وحدة البيانات (PDU) وما الذي تضيفه كل طبقة.',
    svg: `<svg viewBox="0 0 650 198" width="650">
      <g class="diagram-clickable" data-part="app">
        <rect x="20" y="14" width="330" height="30" rx="6" fill="#1d4ed8" fill-opacity="0.55" stroke="#60a5fa"/><text x="185" y="34" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">5. Application (HTTP, DNS, SMTP) → Message (M)</text>
      </g>
      <g class="diagram-clickable" data-part="trans">
        <rect x="20" y="50" width="330" height="30" rx="6" fill="#6d28d9" fill-opacity="0.55" stroke="#a78bfa"/><text x="185" y="70" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">4. Transport (TCP, UDP) → Segment (Ht + M)</text>
      </g>
      <g class="diagram-clickable" data-part="net">
        <rect x="20" y="86" width="330" height="30" rx="6" fill="#047857" fill-opacity="0.55" stroke="#34d399"/><text x="185" y="106" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">3. Network (IP, OSPF, BGP) → Datagram (Hn + Ht + M)</text>
      </g>
      <g class="diagram-clickable" data-part="link">
        <rect x="20" y="122" width="330" height="30" rx="6" fill="#b45309" fill-opacity="0.55" stroke="#fbbf24"/><text x="185" y="142" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2. Link (Ethernet, WiFi) → Frame (Hl + Hn + Ht + M)</text>
      </g>
      <g class="diagram-clickable" data-part="phy">
        <rect x="20" y="158" width="330" height="30" rx="6" fill="#334155" stroke="#94a3b8"/><text x="185" y="178" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1. Physical (Copper / Fiber / Radio) → Bits</text>
      </g>
      <g class="diagram-clickable" data-part="devices">
        <rect x="378" y="14" width="252" height="174" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="504" y="38" fill="#bae6fd" font-size="11.5" font-weight="700" text-anchor="middle">طبقات كل جهاز في الشبكة</text>
        <text x="504" y="72" fill="#fff" font-size="11" font-weight="600" text-anchor="middle">• Host (End System): 5 Layers</text>
        <text x="504" y="104" fill="#6ee7b7" font-size="11" font-weight="600" text-anchor="middle">• Router: 3 Layers (Net/Link/Phy)</text>
        <text x="504" y="136" fill="#fde68a" font-size="11" font-weight="600" text-anchor="middle">• Switch: 2 Layers (Link/Phy)</text>
        <text x="504" y="168" fill="#fda4af" font-size="10" text-anchor="middle">OSI (7) = + Presentation + Session</text>
      </g>
    </svg>`,
    parts: {
      app: { title: 'طبقة التطبيقات (Application → Message)', text: 'تعمل على الأجهزة الطرفية فقط وتنتج رسائل التطبيقات (HTTP, SMTP, IMAP, DNS).', link: '#/concept/http-web' },
      trans: { title: 'طبقة النقل (Transport → Segment)', text: 'تضيف هيدر النقل (Port Numbers + Seq/ACK) لتوصيل البيانات من Process لـ Process عبر TCP أو UDP.', link: '#/concept/tcp-reliability' },
      net: { title: 'طبقة الشبكة (Network → Datagram)', text: 'تضيف هيدر IP (عناوين المصدر والوجهة) لتوصيل الحزم من Host لـ Host عبر الراوترات.', link: '#/concept/ipv4-subnetting-cidr' },
      link: { title: 'طبقة الربط (Link → Frame)', text: 'تغلف الحزمة داخل Frame لنقلها قفزة واحدة بين جهازين متجاورين (Ethernet / WiFi).', link: '#/concept/protocol-layering' },
      phy: { title: 'الطبقة الفيزيائية (Physical → Bits)', text: 'تحوّل البتات إلى إشارات كهربائية (نحاس) أو ضوئية (فايبر) أو راديوية (لاسلكي).', link: '#/concept/protocol-layering' },
      devices: { title: 'لماذا لا يحتوي الراوتر على طبقة التطبيق؟', text: 'لأن الراوتر يكتفي بقراءة عنوان IP في الطبقة الثالثة لتمرير الحزمة بسرعة، بينما تُكتب التطبيقات على الـ End Systems فقط!', link: '#/concept/protocol-layering' }
    }
  }
];
