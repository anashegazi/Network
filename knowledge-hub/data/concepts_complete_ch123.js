/**
 * Complete Curriculum Expansion — Chapters 1, 2 & 3 (10 New Exhaustive Concepts)
 * Fills every single slide gap found in the 283-slide official audit:
 *   Ch.1: internet-and-protocols, network-edge-access, physical-media
 *   Ch.2: app-architectures-requirements, http-messages-status, cookies-web-caching, email-smtp-imap
 *   Ch.3: transport-services-actions, rdt-principles, tcp-flow-and-connection
 */

export const CONCEPTS_COMPLETE_CH123 = [
  // ==================== CH.1 NEW 1 ====================
  {
    id: 'internet-and-protocols',
    title: 'The Internet & Network Protocols',
    arTitle: 'تعريف الإنترنت (البنية والخدمات) والبروتوكولات ومعايير RFC/IETF',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-3 → 1-8',
    slidesCovered: [3, 4, 5, 6, 7, 8],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'النظرتان الرسميتان للإنترنت (مكونات مادية vs خدمات للتطبيقات)، وتعريف البروتوكول، ومعايير IETF/RFC.',
    definition: 'يُعرَّف الإنترنت بطريقتين متكاملتين: **(1) نظرة المكونات (`Nuts and Bolts`):** مليارات الأجهزة المتصلة (`Hosts / End Systems`) وروابط الاتصال (`Communication Links`) ومبدّلات الحزم (`Packet Switches`: راوترات وسويتشات) وشبكة من الشبكات (`Network of Networks` عبر `ISPs`). **(2) نظرة الخدمات (`Services View`):** بنية تحتية تقدم خدمات وواجهات برمجية (`Hooks / Programming Interface`) للتطبيقات الموزعة. أما **البروتوكول (`Protocol`)** فيحدد صيغة الرسائل وترتيبها والأفعال المتخذة عند الإرسال والاستقبال.',
    simpleExplanation: 'تخيّل الإنترنت زي **شبكة البريد والطرق في العالم**: لو بصيتله من ناحية «المكونات» (`Nuts & Bolts`) هتشوف بيوت (الأجهزة `Hosts`) وطرق (الكابلات والواي فاي `Links`) وتقاطعات/مكاتب فرز (`Routers & Switches`) وشركات شحن متصلة ببعض (`ISPs`). ولو بصيتله من ناحية «الخدمة» (`Services`) فهو مجرد خدمة بتدي البرامج «خطاطيف/واجهات» (`Hooks`) عشان تبعت وتستقبل بيانات زي خدمة البريد! وعشان أي جهازين يفهموا بعض لازم يلتزموا بقواعد حوار ثابتة اسمها **البروتوكول (`Protocol`)**.',
    whyNeeded: 'لأن الإنترنت يربط مليارات الأجهزة من شركات مختلفة (موبايل، لابتوب، سيرفر، كاميرا، سيارة)؛ بدون تعريف موحّد للبنية والخدمات ومعايير عالمية (`RFC`) لن يتمكن جهاز واحد من التفاهم مع غيره.',
    problemSolved: 'يحل مشكلة الفوضى وعدم التوافق بين الأجهزة والتطبيقات المختلفة بوضع معايير مفتوحة موحّدة (`IETF` / `RFC`) وقواعد تواصل صارمة (`Protocols`).',
    analogy: '<strong>تشبيه السؤال عن الساعة بين شخصين (سلايد 1-8):</strong> أنت تقول «أهلاً» ← يرد «أهلاً» ← تسأل «الساعة كام؟» ← يرد «2:00». لو نطّيت وسألته قبل ما يرد، أو اتكلمت بلغة تانية، التواصل هيفشل! نفس الفكرة في الشبكات: `TCP connection request` ← `TCP connection response` ← `GET URL` ← `<file>`.',
    howItWorks: [
      '<strong>مكوّنات `Nuts & Bolts` (سلايد 1-3 و 1-5):</strong> `Hosts/End Systems` على حافة الشبكة + `Communication Links` (ألياف/نحاس/راديو/قمر صناعي بسرعة تسمى `Bandwidth`) + `Packet Switches` (`Routers` و `Link-layer Switches`) + شبكات مدارة من منظمات (`ISPs`).',
      '<strong>نظرة الخدمات `Services View` (سلايد 1-6):</strong> الإنترنت بنية تحتية تخدم تطبيقات (Web, Video, Email, Games) وتوفر واجهة برمجية (`Hooks`) شبيهة بخدمات البريد.',
      '<strong>معايير الإنترنت (سلايد 1-5):</strong> منظمة **`IETF`** (`Internet Engineering Task Force`) تصدر وثائق المعايير المسماة **`RFC`** (`Request for Comments`).',
      '<strong>عناصر البروتوكول الثلاثة (سلايد 1-7):</strong> (1) صيغة الرسائل (`Format`)، (2) ترتيب الرسائل المرسلة والمستقبلة (`Order`)، (3) الأفعال المتخذة عند الإرسال أو الاستقبال أو حدوث حدث (`Actions`).'
    ],
    subConcepts: [
      { title: 'Hosts / End Systems', text: 'أي جهاز حوسبة متصل بحافة الإنترنت ويشغّل تطبيقات شبكة (كمبيوتر، هاتف، سيرفر، كاميرا، سيارة، أجهزة IoT — سلايد 1-3 و 1-4).' },
      { title: 'Packet Switches (Routers vs Switches)', text: 'أجهزة تمرر الحزم (`Chunks of data`): السويتشات غالباً داخل شبكات الوصول، والراوترات في قلب الشبكة (`Network Core`).' },
      { title: 'IETF & RFC', text: '`IETF` هي الهيئة الهندسية المسؤولة عن معايير الإنترنت، و `RFC` (`Request for Comments`) هي الوثائق الرسمية التي تعرّف البروتوكولات (مثل RFC 768 لـ UDP و RFC 793 لـ TCP).' },
      { title: 'Services View ("Hooks")', text: 'تقديم واجهة برمجية (`Sockets`) تسمح للتطبيقات بالاتصال واستخدام خدمات النقل بالإنترنت كخدمة البريد (سلايد 1-6).' }
    ],
    technicalExample: 'عند فتح صفحة ويب (سلايد 1-8): يرسل المتصفح `TCP connection request` ← يرد السيرفر `TCP connection response` ← يرسل المتصفح `GET http://gaia.cs.umass.edu/kurose_ross` ← يرد السيرفر بملف الصفحة `<file>`.',
    relatedConcepts: ['network-edge-access', 'packet-switching', 'protocol-layering', 'sockets-addressing'],
    differences: 'نظرة **`Nuts & Bolts`** تصف المكونات الفيزيائية والهيكلية للإنترنت، بينما نظرة **`Services View`** تصف ما يقدمه الإنترنت للمبرمجين والتطبيقات (الخدمات والواجهات البرمجية).',
    commonConfusions: [
      '<strong>اختصار RFC:</strong> هو `Request for Comments` (وليس Routing File Control!).',
      '<strong>تعريف البروتوكول:</strong> لازم يشمل الثلاث كلمات معاً: **`Format` + `Order` + `Actions`**.'
    ],
    whatToRemember: [
      'الإنترنت = **`Network of Networks`** (مجموعات `ISPs` مترابطة).',
      'البروتوكول يحدد: `Format`, `Order`, `Actions`.',
      'المعايير تصدر كـ `RFC` عن منظمة `IETF`.',
      '`Packet Switches` تشمل `Routers` و `Link-layer Switches`، و `End Systems` = `Hosts`.'
    ]
  },

  // ==================== CH.1 NEW 2 ====================
  {
    id: 'network-edge-access',
    title: 'Network Edge & Access Networks',
    arTitle: 'حافة الشبكة وشبكات الوصول (DSL, Cable HFC, Home, WiFi/4G, Enterprise, Data Center)',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-10 → 1-20',
    slidesCovered: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'كيف تتصل الأجهزة الطرفية (Clients/Servers) بأول راوتر (Edge Router) عبر شبكات الوصول المنزلية واللاسلكية والمؤسسية ومراكز البيانات.',
    definition: '**حافة الشبكة (`Network Edge`)** تضم الأجهزة الطرفية (`Hosts`: `Clients` و `Servers` التي غالباً تكون في `Data Centers`). و**شبكة الوصول (`Access Network`)** هي الشبكة التي تربط الجهاز الطرفي بأول راوتر على مساره (`Edge Router`)، وتشمل الوصول المنزلي (`DSL`, `Cable HFC`, `Home Network`) واللاسلكي (`WLAN/WiFi`, `4G/5G`) والمؤسسي (`Enterprise`) ومراكز البيانات (`Data Center`).',
    simpleExplanation: 'لابتوبك أو موبايلك في البيت عايز يوصل لقلب الإنترنت (`Network Core`) — بس إزاي يطلع من شقتك لحد أول راوتر تابع لشركة الإنترنت (`Edge Router`)؟ الوصلة الأولى دي هي **شبكة الوصول (`Access Network`)**! يا إما عن طريق خط التليفون الأرضي (`DSL` — خط خاص بيك)، أو كابل التلفزيون المشترك مع الجيران (`Cable HFC`)، أو شبكة الموبايل (`4G/5G`)، أو شبكة الجامعة (`Enterprise Ethernet + WiFi`).',
    whyNeeded: 'لأن طرق توصيل المستخدمين تختلف حسب المكان (بيت، شارع، جامعة، مركز بيانات ضخم)، فاحتجنا تقنيات وصول متنوعة توازن بين التكلفة والسرعة والتغطية.',
    problemSolved: 'يحل مشكلة توصيل ملايين الأجهزة المتنوعة في المنازل والشركات والهواتف إلى حافة قلب الإنترنت (`Edge Router`).',
    analogy: '<strong>تشبيه الشوارع الجانبية والطريق السريع:</strong> الطريق السريع هو قلب الإنترنت (`Network Core`)، وبيتك هو الـ `Host`، والشارع اللي بيوصّلك من باب البيت لمدخل الطريق السريع هو الـ **`Access Network`** — ممكن يكون حارة خاصة بيك لوحدك (`DSL`) أو شارع مشترك مع العمارة كلها (`Cable HFC`)!',
    howItWorks: [
      '<strong>Cable-based Access (`HFC` — سلايد 1-14 و 1-15):</strong> يستخدم **`FDM` (Frequency Division Multiplexing)** لنقل قنوات الفيديو والبيانات والتحكم على ترددات مختلفة عبر شبكة **مشتركة (`Shared`)** من الكابلات والألياف (`Hybrid Fiber Coax`) تنتهي عند **`CMTS`** (`Cable Modem Termination System`). سرعة غير متماثلة (`Asymmetric`: 40 Mbps–1.2 Gbps تنزيل / 30–100 Mbps رفع).',
      '<strong>DSL (`Digital Subscriber Line` — سلايد 1-16):</strong> يستخدم خط التليفون الأرضي **المخصص (`Dedicated`)** حتى السنترال **`DSLAM`** (`DSL Access Multiplexer`). الـ `Splitter` يفصل الصوت لشبكة التليفون والبيانات للإنترنت (24–52 Mbps تنزيل / 3.5–16 Mbps رفع).',
      '<strong>Home Network (سلايد 1-17):</strong> صندوق واحد غالباً يدمج `Modem + Router + Firewall + NAT + WiFi AP` مع Ethernet سلكي (1 Gbps) و WiFi (54, 450 Mbps).',
      '<strong>Wireless Access (سلايد 1-18):</strong> نوعان عبر محطة أساسية (`Base Station / Access Point`): **`WLAN` (WiFi `802.11b/g/n`)** لمسافة ~100 قدم بسرعات 11/54/450 Mbps، و **Wide-area Cellular (`4G/5G`)** لمسافة عشرات الكيلومترات (عشرات Mbps).',
      '<strong>Enterprise & Data Center Networks (سلايد 1-19 و 1-20):</strong> الجامعات والشركات تستخدم خليطاً من `Ethernet Switches` (100M/1G/10G) و `WiFi APs` و `Institutional Router`؛ ومراكز البيانات تستخدم وصلات فائقة `10s–100s Gbps` لربط آلاف السيرفرات.'
    ],
    subConcepts: [
      { title: 'FDM (Frequency Division Multiplexing)', text: 'تقسيم الكابل الواحد لقنوات ترددية مختلفة (فيديو + بيانات + تحكم) تُرسل معاً في نفس الوقت في شبكة الكابل HFC (سلايد 1-14).' },
      { title: 'CMTS vs. DSLAM', text: '`CMTS` في نهاية شبكة الكابل المشتركة (`Cable Headend`)، بينما `DSLAM` في السنترال (`Central Office`) لاستقبال خطوط الـ `DSL` المخصصة.' },
      { title: 'Dedicated vs. Shared Access', text: 'الـ `DSL` خط **مخصص (`Dedicated`)** حتى السنترال فلا يتأثر بزحمة الجيران، بينما `Cable HFC` **مشترك (`Shared`)** بين البيوت حتى الـ `Headend`.' }
    ],
    technicalExample: 'شقة متصلة بـ `DSL`: يوجد `Splitter` يفصل التليفون عن الـ `DSL Modem`، ويمشي السلك النحاسي مخصصاً إلى `DSLAM` في السنترال، ومنه للـ ISP. بينما في `Cable HFC` تتشارك عدة منازل نفس الكابل حتى `CMTS`.',
    relatedConcepts: ['internet-and-protocols', 'physical-media', 'packet-switching'],
    differences: '**`DSL`** = خط تليفون **مخصص** ينتهي بـ `DSLAM`؛ **`Cable HFC`** = كابل تلفزيون **مشترك** بـ `FDM` ينتهي بـ `CMTS`. و **`WLAN (WiFi)`** مدى ~100 قدم مقابل **`Cellular (4G/5G)`** مدى عشرات الكيلومترات.',
    commonConfusions: [
      '<strong>الخلط بين CMTS و DSLAM:</strong> احفظ حرف **C** في `CMTS` مع **C**able، وحرف **D** في `DSLAM` مع **D**SL!',
      '<strong>مَن المشترك ومَن المخصص؟</strong> `Cable HFC` و `WiFi` **مشتركان (`Shared`)**؛ أما `DSL` فـ **مخصص (`Dedicated`)** حتى السنترال.'
    ],
    whatToRemember: [
      '`HFC` = Hybrid Fiber Coax + `FDM` + `Shared` + `CMTS` + Asymmetric.',
      '`DSL` = Existing phone line + `Dedicated` + `DSLAM` + `Splitter` + Asymmetric.',
      '`WLAN` (`802.11b/g/n`) ≈ 100 ft؛ `Cellular 4G/5G` ≈ 10s km؛ `Data Center` = 10s–100s Gbps.'
    ]
  },

  // ==================== CH.1 NEW 3 ====================
  {
    id: 'physical-media',
    title: 'Physical Media & Host Packet Transmission',
    arTitle: 'الوسائط الفيزيائية (Guided vs. Unguided) ودفع الحزم (L/R)',
    chapter: 'Ch.1',
    slideRef: 'Ch.1 · Slides 1-21 → 1-24',
    slidesCovered: [21, 22, 23, 24],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'كيف يقطّع الجهاز الرسالة ويدفعها على السلك بزمن L/R، ومقارنة الوسائط السلكية (Twisted Pair, Coax, Fiber) واللاسلكية (Radio, WiFi, Cellular, Satellite).',
    definition: '**الوسيط الفيزيائي (`Physical Link`)** هو ما يقع بين المرسل والمستقبل وتنتقل عبره البتات، وينقسم إلى: **وسائط موجَّهة (`Guided Media`)** تنتقل فيها الإشارة داخل وسط صلب (نحاس، كواكسيال، ألياف ضوئية)، و**وسائط غير موجَّهة (`Unguided Media`)** تنتشر فيها الإشارة حرة في الهواء (موجات الراديو). ويُحسب زمن دفع الحزمة على الرابط بالمعادلة $d_{\\text{trans}} = L/R$.',
    simpleExplanation: 'البيانات قبل ما تطير على الشبكة بتتقسم لحزم طول كل حزمة $L$ بت، وكارت الشبكة بيدفعها على الكابل بسرعة $R$ بت/ثانية (عشان كده زمن الدفع $L/R$). طب الحزمة دي هتمشي في إيه؟ يا إما في **سلك ملموس (`Guided`)**: سلك نحاس مجدول (`Twisted Pair` زي سلك النت Cat5/Cat6)، أو كابل دش (`Coaxial`)، أو **ألياف زجاجية (`Fiber Optic`)** بتبعت نبضات ضوء بسرعة جبارة ومبتتأثرش بالتشويش الكهربائي! يا إما في **الهواء (`Unguided`)**: موجات راديو زي WiFi و 4G/5G والبلوتوث والأقمار الصناعية!',
    whyNeeded: 'فهم خصائص كل وسيط (السرعة، المسافة، مقاومة التشويش، التأخير) هو الأساس لتصميم الشبكات واختيار الكابل أو التقنية اللاسلكية المناسبة لكل مسافة.',
    problemSolved: 'يوضح كيف تنتقل البتات فعلياً على الطبقة الفيزيائية وما القيود العملية لكل وسيط (كالتشويش في النحاس والانعاكس والتداخل في الراديو وتأخير 270ms في الأقمار الثابتة).',
    analogy: '<strong>تشبيه الصوت في الأنبوب مقابل الصوت في الهواء:</strong> الـ `Guided Media` زي الكلام جوه أنبوب محكم (يوصل أوضح وأبعد وخصوصاً الألياف الضوئية كأنها ليزر في مرآة)، أما `Unguided Media` فزي الكلام في ميدان مفتوح: الكل يسمعه (`Broadcast`) لكنه يتأثر بالصدى (`Reflection`) والحوائط (`Obstruction`) والضوضاء (`Interference`)!',
    howItWorks: [
      '<strong>وظيفة الإرسال في الـ Host (سلايد 1-21):</strong> يأخذ رسالة التطبيق ← يقسمها إلى حزم بطول $L$ بت ← يدفعها على رابط الوصول بسرعة $R$ (`Link Transmission Rate / Capacity / Bandwidth`) بزمن دفع $= L / R$.',
      '<strong>Twisted Pair (TP — سلايد 1-22):</strong> سلكان نحاسيان معزولان ومجدولان: **`Cat 5`** (100 Mbps, 1 Gbps Ethernet) و **`Cat 6`** (10 Gbps Ethernet).',
      '<strong>Coaxial Cable (سلايد 1-23):</strong> موصلان نحاسيان متحدان المركز (`Concentric`)، ثنائي الاتجاه (`Bidirectional`) وواسع النطاق (`Broadband` — عدة قنوات ترددية بمئات Mbps لكل قناة).',
      '<strong>Fiber Optic Cable (سلايد 1-23):</strong> ليف زجاجي يحمل **نبضات ضوء (`Light Pulses`)**؛ سرعة فائقة (`10s–100s Gbps`)، معدل خطأ منخفض جداً، مكررات إشارة متباعدة، **محصّن تماماً ضد التشويش الكهرومغناطيسي (`Immune to EM noise`)**.',
      '<strong>Wireless Radio (سلايد 1-24):</strong> بلا أسلاك، **بث عام (`Broadcast`)** و **`Half-Duplex`**؛ يتأثر بـ 3 عوامل بيئية: الانعكاس (`Reflection`)، العوائق (`Obstruction`)، والتداخل/الضوضاء (`Interference/Noise`).'
    ],
    subConcepts: [
      { title: 'الأنواع الـ 5 لروابط الراديو (سلايد 1-24)', text: '(1) **WiFi (WLAN)**: 10–100s Mbps لعشرات الأمتار. (2) **Cellular (4G/5G)**: عشرات Mbps لمسافة ~10 km. (3) **Bluetooth**: بديل كابلات لمسافات قصيرة. (4) **Terrestrial Microwave**: نقطة لنقطة بـ 45 Mbps. (5) **Satellite**: Starlink حتى <100 Mbps، والأقمار الثابتة (`Geostationary`) تأخيرها **270 msec**!' }
    ],
    equations: [
      { formula: 'd_{\\text{trans}} = \\frac{L \\text{ (bits)}}{R \\text{ (bits/sec)}}', meaning: 'زمن دفع الحزمة على الرابط: $L$ حجم الحزمة بالبت، و $R$ سرعة/سعة الرابط (`Bandwidth`) بالبت/ثانية.' }
    ],
    technicalExample: 'لنقل حزمة حجمها $L = 10\\text{ Kbits}$ عبر رابط سرعته $R = 100\\text{ Mbps}$: زمن الدفع $= \\frac{10 \\times 10^3}{100 \\times 10^6} = 0.1\\text{ msec}$. ولو عبر قمر صناعي ثابت (`Geostationary`) سيُضاف **270 msec** تأخير انتشار!',
    relatedConcepts: ['network-edge-access', 'packet-switching', 'delay-throughput'],
    differences: '**`Fiber Optic`** يحمل ضوءاً ومحصّن ضد `EM noise` وسرعته `10s–100s Gbps`، بينما **`Twisted Pair`** نحاس أرخص (Cat5 حتى 1G، Cat6 حتى 10G) ويتأثر بالتشويش، و **`Wireless Radio`** غير موجّه (`Unguided`) ويعمل `Half-Duplex`.',
    commonConfusions: [
      '<strong>تأخير القمر الصناعي:</strong> القمر الجغرافي الثابت (`Geostationary`) تأخيره **`270 msec`** (من أرقام السلايدات الشهيرة!).',
      '<strong>الحصانة ضد EM Noise:</strong> ميزة حصرية للألياف الضوئية (`Fiber Optic`) لأنها تستخدم ضوءاً لا كهرباء.'
    ],
    whatToRemember: [
      '`Guided`: Twisted Pair (`Cat5`: 100M/1G, `Cat6`: 10G), Coax (concentric, broadband), Fiber (light pulses, `10s-100s Gbps`, **immune to EM noise**).',
      '`Unguided (Radio)`: Broadcast, Half-duplex، يتأثر بـ `Reflection + Obstruction + Interference`.',
      '`Terrestrial Microwave` = 45 Mbps · `Geostationary Satellite` = 270 msec delay.'
    ]
  },

  // ==================== CH.2 NEW 1 ====================
  {
    id: 'app-architectures-requirements',
    title: 'App Architectures, Protocol Rules & Transport Requirements',
    arTitle: 'معماريات التطبيقات (Client-Server vs P2P) ومتطلبات خدمات النقل',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-3 → 2-6, 2-10 → 2-14',
    slidesCovered: [3, 4, 5, 6, 10, 11, 12, 13, 14],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'لماذا تُكتب التطبيقات على الأطراف فقط، مقارنة Client-Server و P2P، البروتوكولات المفتوحة والخاصة، ومتطلبات التطبيقات الأربعة لاختيار TCP أو UDP.',
    definition: 'تعمل تطبيقات الشبكة على **الأجهزة الطرفية فقط (`End Systems`)** دون الحاجة لكتابة كود على أجهزة قلب الشبكة، وتُبنى وفق معماريتين رئيسيتين: **العميل-السيرفر (`Client-Server`)** أو **الندّ للندّ (`Peer-to-Peer / P2P`)**. ويختار كل تطبيق بروتوكول النقل (`TCP` أو `UDP`) حسب 4 متطلبات: **سلامة البيانات (`Data Integrity`)، التوقيت (`Timing`)، الإنتاجية (`Throughput`)، والأمان (`Security`)**.',
    simpleExplanation: 'لما تيجي تعمل تطبيق زي واتساب أو يوتيوب، أنت بتكتب الكود على موبايل المستخدم والسيرفر بس — عمرك ما بتروح تبرمج راوترات شركة WE! (وده سر سرعة انتشار التطبيقات). وعندك طريقتين لتصميم التطبيق: يا إما **سيرفر مركزي شغال 24 ساعة (`Client-Server`)** زي مواقع الويب، يا إما **الأجهزة تساعد بعضها مباشرة (`P2P`)** وكل جهاز جديد بيزود سعة الشبكة (`Self-scalability`). وبعدين بتسأل نفسك: تطبيقي لو ضاع فيه حرف هيبوظ؟ (يبقى `TCP`) ولا يهمني السرعة ومفيش مشكلة لو فريم وقع؟ (يبقى `UDP`).',
    whyNeeded: 'فهم المعمارية والمتطلبات هو الخطوة الأولى قبل اختيار بروتوكول النقل (`TCP` vs `UDP`) أو تصميم أي بروتوكول في طبقة التطبيقات.',
    problemSolved: 'يحدد أين يوضع ذكاء التطبيق (على الأطراف لا في قلب الشبكة)، وكيف يتوسع مع ملايين المستخدمين، وأي خدمة نقل تلائم طبيعة بياناته.',
    analogy: '<strong>تشبيه المطعم مقابل وليمة الأصدقاء:</strong> في `Client-Server` الكل يطلب من مطبخ واحد ثابت (لو الزبائن كثروا لازم تكبّر المطبخ وتعمل Data Center). في `P2P` كل صديق جاي ومعاه طبق أكل، فكل ما العدد زاد، الأكل بيزيد معاه (`Self-scalability`) بس التنظيم أصعب!',
    howItWorks: [
      '<strong>التطبيقات على الأطراف فقط (سلايد 2-4):</strong> أجهزة الـ `Network Core` لا تشغّل تطبيقات المستخدم — هذا يسمح بتطوير ونشر تطبيقات جديدة بسرعة هائلة.',
      '<strong>Client-Server (سلايد 2-5):</strong> سيرفر يعمل دائماً (`Always-on`) بـ `Permanent IP` (غالباً في `Data Centers` للتوسع)، وعملاء يتصلون به فقط ولا يتصلون ببعضهم مباشرة (أمثلة: `HTTP, IMAP, FTP`).',
      '<strong>P2P (سلايد 2-6):</strong> لا يوجد سيرفر دائم؛ الأنداد يطلبون ويقدمون الخدمة معاً. الميزة الذهبية: **`Self-scalability`** (كل ندّ جديد يضيف سعة خدمة بجانب طلبه). العيب: اتصال متقطع و IPs متغيرة ← إدارة معقدة.',
      '<strong>عناصر بروتوكول التطبيق (سلايد 2-10):</strong> (1) أنواع الرسائل (`Request/Response`)، (2) `Syntax` (الحقول وفواصلها)، (3) `Semantics` (معنى الحقول)، (4) قواعد التوقيت والرد. وتنقسم إلى **`Open` (في RFCs مثل HTTP/SMTP)** و **`Proprietary` (مثل Skype/Zoom)**.',
      '<strong>المتطلبات الـ 4 (سلايد 2-11 و 2-12):</strong> `Data Integrity` (ملفات/ويب/إيميل: 0% فقد؛ صوت/فيديو: `Loss-tolerant`)، `Timing` (ألعاب/مكالمات: عشرات ms)، `Throughput` (`Elastic apps` ترضى بأي سرعة vs وسائط متعددة تحتاج حداً أدنى)، و `Security` (تشفير — لا يقدمه TCP ولا UDP افتراضياً!).'
    ],
    subConcepts: [
      { title: 'Elastic Applications', text: 'تطبيقات مرنة تستفيد من أي سرعة متاحة دون اشتراط حد أدنى (مثل نقل الملفات، الإيميل، الويب، الرسائل النصية — سلايد 2-11 و 2-12).' },
      { title: 'ما لا يقدمه TCP ولا UDP (سلايد 2-13)', text: 'لا `TCP` ولا `UDP` يقدمان: ضمان تأخير (`Timing`)، ولا ضمان سرعة دنيا (`Minimum Throughput`)، ولا تشفير/أمان (`Security`) — لذلك نستخدم `TLS` فوق `TCP` عند الحاجة للأمان!' },
      { title: 'جدول ربط التطبيقات بالبروتوكولات (سلايد 2-14)', text: '`FTP [RFC 959] → TCP` · `SMTP [RFC 5321] → TCP` · `HTTP/1.1 [RFC 7320] → TCP` · `Streaming (HTTP/DASH) → TCP` · `Telephony (SIP/RTP) → TCP or UDP` · `Games → UDP or TCP`.' }
    ],
    technicalExample: 'مكالمة صوتية عبر الإنترنت (`VoIP`): تتحمل فقداً بسيطاً (`Loss-tolerant`) لكنها حساسة للتأخير (`10s msec`) وتحتاج `5 Kbps–1 Mbps`، بينما تنزيل ملف بـ `FTP` لا يتحمل فقد بت واحد (`No loss`) لكنه مرن في السرعة (`Elastic`) وغير حساس للتوقيت.',
    relatedConcepts: ['sockets-addressing', 'http-web', 'transport-services-actions', 'udp-checksum'],
    differences: '**`Client-Server`** يعتمد على سيرفر دائم بـ IP ثابت وسهل الإدارة، بينما **`P2P`** بلا سيرفر دائم ويتميز بالـ **`Self-scalability`** لكن إدارته أصعب.',
    commonConfusions: [
      '<strong>هل يُوفر TCP الأمان أو ضمان التأخير؟</strong> **لا!** `TCP` يوفر `Reliability + Flow Control + Congestion Control + Connection Setup` فقط — لا `Timing` ولا `Throughput guarantee` ولا `Security`!',
      '<strong>أين تعمل برامج التطبيقات؟</strong> على الـ **`End Systems`** فقط، ولا تعمل على راوترات قلب الشبكة.'
    ],
    whatToRemember: [
      'ميزة `P2P` الأشهر في الامتحانات: **`Self-scalability`**.',
      'التطبيقات المرنة (`Elastic`) = File transfer, Email, Web, Text messaging.',
      'لا `TCP` ولا `UDP` يضمنان `Timing` أو `Min Throughput` أو `Security`.',
      'بروتوكولات مفتوحة (`Open / RFC`): `HTTP, SMTP` · خاصة (`Proprietary`): `Skype, Zoom`.'
    ]
  },

  // ==================== CH.2 NEW 2 ====================
  {
    id: 'http-messages-status',
    title: 'HTTP Request/Response Messages, Methods & Status Codes',
    arTitle: 'صيغة رسائل HTTP والطرق الأربع (GET/POST/HEAD/PUT) وأكواد الحالة',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-24 → 2-27',
    slidesCovered: [24, 25, 26, 27],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'التشريح الكامل لرسالة طلب HTTP ورد السيرفر، والفرق بين GET و POST و HEAD و PUT، وأكواد الحالة الخمسة الأساسية.',
    definition: 'تتبادل المتصفحات وسيرفرات الويب رسائل نصية (`ASCII`) منظّمة: تتكون **رسالة الطلب (`HTTP Request`)** من `Request Line` ثم `Header Lines` ثم سطر فارغ (`CR LF`) ثم `Entity Body`؛ وتتكون **رسالة الرد (`HTTP Response`)** من `Status Line` (الإصدار + كود الحالة + العبارة) ثم `Header Lines` ثم البيانات المطلوبة.',
    simpleExplanation: 'لما تكتب عنوان موقع في المتصفح، المتصفح بيبعت للسيرفر «جواب نصي» بسيط جداً أول سطر فيه بيقول هو عايز إيه (`GET /index.html HTTP/1.1`) وبعده سطور معلومات إضافية (`Headers`)، والسيرفر يرد عليه بأول سطر فيه النتيجة بكود رقمي زي `200 OK` (تمام لقيته!) أو `404 Not Found` (مش موجود!) وتحته ملف الصفحة نفسه!',
    whyNeeded: 'لأن كل تفاعلات الويب (تصفح، تسجيل دخول، رفع ملفات، إعادة توجيه) تعتمد على هذه البنية النصية الواضحة وعلى كود الحالة الذي يخبر المتصفح كيف يتصرف.',
    problemSolved: 'يوفّر لغة قياسية موحدة بين أي متصفح وأي سيرفر ويب لطلب الموارد وإرسال بيانات النماذج ومعرفة نجاح أو سبب فشل الطلب.',
    analogy: '<strong>تشبيه طلب استمارة في مصلحة حكومية:</strong> `GET` بتطلب ورقة وتكتب بياناتك على الظرف من بره (`URL?data`)، و `POST` بتحط بياناتك جوه الظرف (`Entity Body`)، و `HEAD` بتسأل عن تاريخ الورقة وحجمها بس من غير ما تاخد الورقة نفسها، و `PUT` بتسلم نسخة جديدة تستبدل الملف القديم كله!',
    howItWorks: [
      '<strong>هيكل `HTTP Request` (سلايد 2-24):</strong> (1) `Request Line`: `method` + مسافة (`sp`) + `URL` + `sp` + `version` + `cr lf`، (2) `Header Lines`: `field name: value`، (3) سطر فارغ (`cr lf`)، (4) `Entity Body` (يُستخدم مثلاً في `POST` و `PUT`).',
      '<strong>طرق الطلب الأربع (سلايد 2-25):</strong> **`GET`** (جلب مورد، ويمكن إرسال بيانات بسيطة في الـ URL بعد علامة `?`)، **`POST`** (إرسال مدخلات النماذج `Form Input` داخل الـ `Entity Body`)، **`HEAD`** (يطلب الـ Headers فقط دون جسم الصفحة — مفيد للتشخيص والكاش)، **`PUT`** (يرفع ملفاً جديداً ويستبدل الموجود بالكامل في هذا الـ URL).',
      '<strong>هيكل `HTTP Response` (سلايد 2-26):</strong> (1) `Status Line` مثل `HTTP/1.1 200 OK`، (2) `Header Lines` مثل `Date`, `Server`, `Last-Modified`, `ETag`, `Accept-Ranges`, `Content-Length`, `Content-Type`، (3) سطر فارغ `\\r\\n`، (4) البيانات (`HTML/Image`).',
      '<strong>أكواد الحالة الخمسة المقررة (سلايد 2-27):</strong> `200 OK` · `301 Moved Permanently` (العنوان الجديد في حقل `Location:`) · `400 Bad Request` · `404 Not Found` · `505 HTTP Version Not Supported`.'
    ],
    subConcepts: [
      { title: 'GET vs. POST لإرسال البيانات', text: 'في `GET` توضع البيانات في سطر العنوان بعد `?` (مثل `animalsearch?monkeys&banana`)، بينما في `POST` توضع داخل جسم الرسالة (`Entity Body`) — سلايد 2-25.' },
      { title: 'أكواد الحالة الخمسة (سلايد 2-27)', text: '`200` نجاح · `301` نُقل نهائياً (ويحدد مكانه الجديد في `Location:`) · `400` طلب غير مفهوم للسيرفر · `404` الصفحة غير موجودة · `505` إصدار HTTP غير مدعوم.' }
    ],
    technicalExample: 'مثال رد سيرفر حقيقي (سلايد 2-26): السطر الأول `HTTP/1.1 200 OK`، يليه `Content-Length: 2651` و `Content-Type: text/html; charset=UTF-8` ثم `\\r\\n` ثم كود الـ HTML.',
    relatedConcepts: ['http-web', 'cookies-web-caching', 'email-smtp-imap'],
    differences: '**`HEAD`** يطلب الهيدرز فقط بدون جسم المورد (عكس `GET`)، و **`PUT`** يرفع/يستبدل ملفاً كاملاً عند URL محدد بينما **`POST`** يرسل مدخلات نموذج للمعالجة.',
    commonConfusions: [
      '<strong>الفرق بين 400 و 404:</strong> `400 Bad Request` يعني صيغة الطلب نفسه غير مفهومة للسيرفر، أما `404 Not Found` فمعناه الطلب مفهوم لكن الملف غير موجود!',
      '<strong>أين يُوضع العنوان الجديد مع 301؟</strong> في حقل **`Location:`** داخل الـ Response Headers.'
    ],
    whatToRemember: [
      'أجزاء الطلب: `Request Line` + `Header Lines` + `cr lf` + `Entity Body`.',
      'الطرق الأربع: `GET` (`?` في URL)، `POST` (في `Entity Body`)، `HEAD` (Headers فقط)، `PUT` (استبدال كامل).',
      'الأكواد الخمسة: `200`, `301 (Location:)`, `400`, `404`, `505`.'
    ]
  },

  // ==================== CH.2 NEW 3 ====================
  {
    id: 'cookies-web-caching',
    title: 'HTTP Cookies & Web Caching (Proxy Servers)',
    arTitle: 'ملفات تعريف الارتباط (Cookies) والويب كاش (Proxy Servers)',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-28 → 2-33',
    slidesCovered: [28, 29, 30, 31, 32, 33],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'كيف تحل الكوكيز (بمكوناتها الأربعة) مشكلة كون HTTP عديم الحالة، وكيف يعمل الويب كاش كعميل وسيرفر معاً لتسريع الإنترنت وتقليل الضغط.',
    definition: '**الكوكيز (`Cookies`)** آلية لحفظ حالة المستخدم عبر رسائل `HTTP` عديمة الحالة (`Stateless`) وتتكون من **4 مكونات**. أما **الويب كاش (`Web Cache / Proxy Server`)** فهو جهاز وسيط يلبّي طلبات `HTTP` نيابةً عن السيرفر الأصلي (`Origin Server`) ويعمل **كسيرفر للعميل وكعميل للسيرفر الأصلي** في الوقت نفسه.',
    simpleExplanation: 'عندنا مشكلتين في الويب بنحلهم هنا: **(1)** `HTTP` «بينسى» (`Stateless`) — فلو حطيت منتج في عربة التسوق وعملت Refresh الموقع مش هيعرفك! الحل؟ السيرفر يديك «تذكرة برقم» (`set-cookie: 1678`) متصفحك يحفظها ويبعتها مع كل طلب بعد كده (`cookie: 1678`) فيفتكرك من قاعدة بياناته! **(2)** لو 1000 طالب في الجامعة فتحوا نفس موقع الأخبار، ليه نسحبه 1000 مرة من بره مصر؟ نحط **كاش محلي (`Proxy Server`)** في الجامعة يحفظ نسخة أول مرة، والـ 999 طالب ياخدوها من جوه الجامعة في لمح البصر!',
    whyNeeded: 'الكوكيز ضرورية لتسجيل الدخول وعربات التسوق والتخصيص؛ والويب كاش ضروري لتقليل زمن الاستجابة وتوفير سعة خط الإنترنت للمؤسسة.',
    problemSolved: 'الكوكيز تحل مشكلة تذكّر هوية وجلسة المستخدم فوق بروتوكول `Stateless` دون تعقيد البروتوكولات ذات الحالة؛ والويب كاش يحل بطء التحميل وازدحام رابط الوصول (`Access Link`).',
    analogy: '<strong>تشبيه الكوكيز:</strong> رقم إيصال الأمانات في المول (بتوريه للعامل فيرجعلك شنطتك فوراً). <strong>تشبيه الويب كاش:</strong> مكتبة تصوير جنب الكلية بتصوّر المحاضرة مرة واحدة من الدكتور وتوزع نسخها على الدفعة كلها بدل ما كل طالب يروح للدكتور بنفسه!',
    howItWorks: [
      '<strong>المكونات الـ 4 للكوكيز (سلايد 2-29):</strong> (1) سطر `set-cookie:` في `HTTP Response`، (2) سطر `cookie:` في `HTTP Request` التالي، (3) ملف كوكيز على جهاز المستخدم يديره المتصفح، (4) قاعدة بيانات خلفية (`Back-end Database`) عند الموقع.',
      '<strong>سيناريو سوسن وأمازون (سلايد 2-30):</strong> أول زيارة ← ينشئ السيرفر رقماً فريداً `1678` في قاعدة بياناته ويرد بـ `set-cookie: 1678` ← المتصفح يحفظه ← بعد أسبوع يرسل المتصفح تلقائياً `cookie: 1678` فيتعرّف عليها الموقع!',
      '<strong>عمل الويب كاش (سلايد 2-32 و 2-33):</strong> يرسل المتصفح كل طلباته إلى الـ `Web Cache`: لو الملف موجود (Hit) يرده فوراً؛ ولو غير موجود (Miss) يتحول الكاش إلى **عميل** ويطلبه من الـ `Origin Server` ويحفظ نسخة منه ثم يرده للمتصفح!',
      '<strong>الدور المزدوج والفوائد الـ 3 للكاش (سلايد 2-33):</strong> يعمل كـ **`Server`** للعميل الأصلي وكـ **`Client`** للـ `Origin Server`. فوائده: (1) تقليل زمن الاستجابة (`Response time`) لقربه، (2) تقليل الترافيك على رابط وصول المؤسسة (`Access link`)، (3) تمكين مزودي المحتوى الصغار («الفقراء») من إيصال محتواهم بكفاءة عبر كثافة الكاشات بالإنترنت.'
    ],
    subConcepts: [
      { title: 'استخدامات الكوكيز ومخاطر الخصوصية (سلايد 2-31)', text: 'الاستخدامات الـ 4: `Authorization`، `Shopping carts`، `Recommendations`، و `User session state (Web e-mail)`. والخطر: **كوكيز الطرف الثالث الدائمة (`Third-party persistent / tracking cookies`)** تتتبع نفس الهوية عبر عدة مواقع مختلفة!' },
      { title: 'لماذا HTTP عديم الحالة؟ (سلايد 2-28)', text: 'في البروتوكولات ذات الحالة (`Stateful`) لو انقطع الاتصال عند اللحظة $t\'$ في منتصف معاملة من خطوتين، يصبح تعافي واستعادة التطابق بين العميل والسيرفر معقداً جداً.' }
    ],
    technicalExample: 'عميل يفتح موقع `amazon.com` ← السيرفر يرد بـ `set-cookie: 1678` ← يُسجل في ملف المتصفح بجانب `ebay 8734` ← في الطلب القادم يضيف المتصفح الهيدر `cookie: 1678` فيسترجع السيرفر سجل العميل من الـ Backend DB.',
    relatedConcepts: ['http-web', 'http-messages-status', 'dns-system'],
    differences: 'الحفاظ على الحالة في البروتوكول نفسه يكون عند الطرفين (`Protocol Endpoints`)، بينما الكوكيز تحمل الحالة داخل **الرسائل نفسها (`In Messages`)** مع الاحتفاظ بـ `HTTP` كـ `Stateless`!',
    commonConfusions: [
      '<strong>هل الويب كاش عميل أم سيرفر؟</strong> **الاثنان معاً!** سيرفر بالنسبة لمتصفحك، وعميل بالنسبة للـ `Origin Server`!',
      '<strong>كم عدد مكونات الكوكيز؟</strong> **4 مكونات** (سطر في الرد + سطر في الطلب + ملف بالمتصفح + قاعدة بيانات عند السيرفر).'
    ],
    whatToRemember: [
      'مكونات الكوكيز الـ 4 + استخداماتها الـ 4 + خطر `Third-party tracking cookies`.',
      'الويب كاش (`Proxy Server`) = `Client` للـ Origin Server + `Server` للمستخدم.',
      'فوائد الويب كاش الـ 3: تقليل زمن الاستجابة + تقليل حمل الـ Access Link + دعم مزودي المحتوى الصغار.'
    ]
  },

  // ==================== CH.2 NEW 4 ====================
  {
    id: 'email-smtp-imap',
    title: 'Electronic Mail Architecture, SMTP & IMAP',
    arTitle: 'نظام البريد الإلكتروني: User Agents، Mail Servers، SMTP و IMAP',
    chapter: 'Ch.2',
    slideRef: 'Ch.2 · Slides 2-35 → 2-41',
    slidesCovered: [35, 36, 37, 38, 39, 40, 41],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'المكونات الثلاثة للإيميل، رحلة رسالة Alice إلى Bob في 6 خطوات، بروتوكول SMTP (Push) مقارنة بـ HTTP، صيغة RFC 2822، وبروتوكول السحب IMAP.',
    definition: 'يتكون نظام البريد الإلكتروني من **3 مكونات رئيسية**: وكلاء المستخدم (`User Agents` مثل Outlook)، سيرفرات البريد (`Mail Servers` التي تضم `Mailbox` للوارد و `Message Queue` للصادر)، وبروتوكول **`SMTP` [RFC 5321]** الذي يدفع (`Push`) الرسائل عبر **`TCP Port 25`** بين سيرفرات البريد، بينما يُستخدم **`IMAP` [RFC 3501]** أو `HTTP` لسحب (`Pull`) الرسائل من سيرفر المستقبل إلى جهازه.',
    simpleExplanation: 'لما «أليس» تبعت إيميل لـ «بوب»، جهاز أليس **مش بيتصل بجهاز بوب مباشرة** (عشان جهاز بوب ممكن يكون مقفول!). بدل كده: (1) أليس تكتب الرسالة على تطبيقها (`User Agent`)، (2) ترفعها لسيرفر البريد بتاعها بـ `SMTP` فتتحط في طابور الصادر (`Outgoing Queue`)، (3) سيرفر أليس يفتح اتصال `TCP` على بورت `25` ويدفع الرسالة لسيرفر بوب بـ **`SMTP`**، (4) سيرفر بوب يحطها في صندوق بوب (`Mailbox`)، (5) لما بوب يفتح تطبيقه بيسحبها بـ **`IMAP`** أو **`HTTP`**!',
    whyNeeded: 'لأن البريد الإلكتروني غير متزامن (`Asynchronous`): لا يُشترط أن يكون المرسل والمستقبل متصلين بالإنترنت في نفس اللحظة.',
    problemSolved: 'يضمن تسليم وتخزين الرسائل بشكل موثوق عبر سيرفرات دائمة العمل مع فصل عملية التسليم (`SMTP Push`) عن عملية القراءة وإدارة المجلدات (`IMAP Pull`).',
    analogy: '<strong>تشبيه ساعي البريد وصندوق البريد:</strong> `SMTP` هو ساعي البريد اللي «يزق» الجواب جوه صندوق مكتب بريد بوب (`Push`)، و `IMAP` هو المفتاح اللي بوب بيفتح بيه صندوقه في أي وقت يناسبه عشان يقرأ جواباته ويرتبها في ملفات (`Pull`)!',
    howItWorks: [
      '<strong>المكونات الثلاثة (سلايد 2-35 و 2-36):</strong> `User Agent` (قارئ البريد)، `Mail Server` (يحتوي على `User Mailbox` و `Outgoing Message Queue`)، و `SMTP`.',
      '<strong>مراحل SMTP الثلاث [RFC 5321] (سلايد 2-37):</strong> فوق `TCP Port 25` بشكل مباشر من السيرفر المرسل (`Client`) للمستقبل (`Server`): (1) المصافحة والتحية (`Handshaking`: `220 → HELO → 250 Hello`)، (2) نقل الرسائل (`Transfer`)، (3) الإغلاق (`Closure`).',
      '<strong>سيناريو Alice → Bob في 6 خطوات (سلايد 2-38):</strong> (1) Alice تكتب في UA ← (2) UA يرسل لسيرفر Alice بـ SMTP في الـ Queue ← (3) سيرفر Alice يفتح TCP مع سيرفر Bob ← (4) يرسل الرسالة عبر TCP ← (5) سيرفر Bob يضعها في Mailbox ← (6) Bob يفتح UA لقراءتها (عبر IMAP/HTTP).',
      '<strong>ملاحظات SMTP وصيغة RFC 2822 (سلايد 2-39 و 2-40):</strong> يستخدم `Persistent TCP`، يشترط **`7-bit ASCII`** للهيدر والجسم، ينهي الرسالة بـ **`CRLF.CRLF`**، و `RFC 2822` يعرّف صيغة الرسالة نفسها (`To:`, `From:`, `Subject:` + سطر فارغ + الجسم) وهي تختلف عن أوامر SMTP (`MAIL FROM:`, `RCPT TO:`).',
      '<strong>بروتوكولات السحب (سلايد 2-41):</strong> **`IMAP [RFC 3501]`** يبقي الرسائل على السيرفر ويدعم المجلدات والحذف والسحب؛ و **`HTTP`** (مثل Gmail/Hotmail) يوفر واجهة ويب فوق `SMTP` للإرسال و `IMAP/POP` للاسترجاع.'
    ],
    subConcepts: [
      { title: 'مقارنة SMTP مع HTTP (سلايد 2-39)', text: '(1) `HTTP` = **Client Pull**، بينما `SMTP` = **Client Push**. (2) كلاهما أوامر/ردود ASCII وأكواد حالة. (3) في `HTTP` كل كائن في رسالة رد منفصلة، أما في `SMTP` فتُرسل عدة كائنات معاً في **رسالة متعددة الأجزاء (`Multipart Message`)**.' },
      { title: 'الفرق بين أوامر SMTP وهيدرات RFC 2822 (سلايد 2-40)', text: '`MAIL FROM:` و `RCPT TO:` هي أوامر حوار `SMTP` (مثل عنوان الظرف الخارجي)، أما `To:` و `From:` و `Subject:` فهي هيدرات داخل الرسالة نفسها وفق `RFC 2822` (مثل الترويسة داخل الورقة).' }
    ],
    technicalExample: 'في سؤال امتحان متكرر: «تُستخدم `IMAP` و `POP` بين سيرفر المرسل وسيرفر المستقبل» ← **خطأ (False)**! بين السيرفرين نستخدم **`SMTP`** فقط، بينما `IMAP` بين سيرفر المستقبل وجهاز المستقبل فقط!',
    relatedConcepts: ['http-web', 'http-messages-status', 'dns-system'],
    differences: '**`SMTP`** بروتوكول دفع (`Push`, `TCP 25`) لتوصيل الرسالة للسيرفر، بينما **`IMAP`** بروتوكول سحب (`Pull`) لقراءة وتنظيم الرسائل من السيرفر.',
    commonConfusions: [
      '<strong>متى نستخدم SMTP ومتى نستخدم IMAP؟</strong> `SMTP` من Alice → سيرفرها → سيرفر Bob؛ `IMAP/HTTP` فقط من سيرفر Bob → جهاز Bob!',
      '<strong>نهاية رسالة SMTP:</strong> تُحدَّد بسطر يحتوي على نقطة واحدة **`CRLF.CRLF`**، والرسالة تكون بترميز **`7-bit ASCII`**.'
    ],
    whatToRemember: [
      'مكونات الإيميل الـ 3: `User Agents` + `Mail Servers (Mailbox + Queue)` + `SMTP`.',
      '`SMTP` (`RFC 5321`, `TCP 25`, `Persistent`, `Push`, `7-bit ASCII`, `CRLF.CRLF`, `Multipart`).',
      '`RFC 2822` = صيغة الرسالة نفسها (`To/From/Subject`) ≠ أوامر SMTP (`MAIL FROM/RCPT TO`).',
      '`IMAP` (`RFC 3501`) = سحب ومجلدات على السيرفر.'
    ]
  },

  // ==================== CH.3 NEW 1 ====================
  {
    id: 'transport-services-actions',
    title: 'Transport Layer Services, Actions & Layer Comparison',
    arTitle: 'خدمات طبقة النقل وأفعال المرسل والمستقبل والفرق عن طبقة الشبكة',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-3 → 3-8',
    slidesCovered: [3, 4, 5, 6, 7, 8],
    scope: 'syllabus',
    verified: true,
    diagramId: 'encapsulation',
    shortSummary: 'التواصل المنطقي بين العمليات (Process-to-Process)، خطوات المرسل والمستقبل في طبقة النقل، والفرق الجوهري بين Transport و Network Layer.',
    definition: 'توفّر **طبقة النقل (`Transport Layer`)** تواصلاً منطقياً بين **عمليات التطبيقات (`Processes`)** التي تعمل على أجهزة مختلفة (`Process-to-Process`)، وتنفذ أفعالها على **الأجهزة الطرفية فقط (`End Systems`)** (لا تعمل على الراوترات!)، معتمدةً على خدمات **طبقة الشبكة (`Host-to-Host`)** ومعزِّزةً لها عبر `TCP` أو `UDP`.',
    simpleExplanation: 'طبقة الشبكة (`IP`) بتوصل الجواب من **عمارة لعمارة** (`Host-to-Host`) بس مبتعرفش الجواب ده لشقة مين! هنا تيجي **طبقة النقل (`Transport Layer`)** على جهازك وجهاز المستقبل عشان توصّل الرسالة من **شخص لشخص / برنامج لبرنامج** (`Process-to-Process`)! عند المرسل بتقطّع الرسالة لقطع (`Segments`) وتحط عليها هيدر النقل وتنزلها لـ `IP`، وعند المستقبل بتستلمها من `IP` وتفحص الهيدر وتوزّعها (`Demultiplex`) للبرنامج الصح عبر الـ `Socket`!',
    whyNeeded: 'لأن الجهاز الواحد يشغّل عشرات البرامج في نفس الوقت (متصفح، واتساب، لعبة)، وطبقة الشبكة لا تضمن الموثوقية ولا تفرّق بين البرامج.',
    problemSolved: 'يحل مشكلة توجيه الرسائل إلى العملية الصحيحة (`Multiplexing / Demultiplexing`) وإضافة خدمات مثل الموثوقية والتحكم بالازدحام فوق خدمة `IP` غير المضمونة.',
    analogy: '<strong>تشبيه العمارتين والبوّابين:</strong> خدمة البريد العام (`Network Layer / IP`) توصل الجواب من عمارة أليس إلى عمارة بوب؛ أما البواب (`Transport Layer`) فيأخذ الجوابات من شقق العمارة، يكتب رقم الشقة (`Port`)، وعند عمارة بوب يفرزها ويسلم كل جواب للشقة الصح!',
    howItWorks: [
      '<strong>أفعال طبقة النقل عند المرسل (سلايد 3-5):</strong> (1) تستلم رسالة التطبيق (`App. msg`)، (2) تحدد قيم حقول هيدر النقل (`Th`)، (3) تُنشئ قطعة (`Segment = Th + App. msg`)، (4) تمررها إلى طبقة الشبكة (`IP`).',
      '<strong>أفعال طبقة النقل عند المستقبل (سلايد 3-6):</strong> (1) تستلم الـ `Segment` من `IP`، (2) تفحص قيم الهيدر (`Check header values`)، (3) تستخرج رسالة التطبيق، (4) توزّعها (`Demultiplexes`) صعوداً للتطبيق الصحيح عبر الـ `Socket`.',
      '<strong>مقارنة سريعة (سلايد 3-7):</strong> **`TCP`** (موثوق ومرتب + `Congestion Control` + `Flow Control` + `Connection Setup`) مقابل **`UDP`** (غير موثوق، غير مرتب، امتداد بسيط لـ `Best-Effort IP`).',
      '<strong>الخدمات غير المتاحة في كليهما (سلايد 3-7):</strong> لا يوجد ضمان للتأخير (**`Delay guarantees`**) ولا ضمان لعرض النطاق (**`Bandwidth guarantees`**).'
    ],
    subConcepts: [
      { title: 'Process-to-Process vs. Host-to-Host (سلايد 3-4)', text: '`Network Layer` = تواصل منطقي بين الأجهزة (`Hosts`)، بينما `Transport Layer` = تواصل منطقي بين العمليات (`Processes`) وتعتمد على طبقة الشبكة وتُحسّنها.' },
      { title: 'Multiplexing & Demultiplexing', text: 'تجميع الرسائل من عدة Sockets في جهاز المرسل داخل Segments (Multiplexing)، وفكّها وتوزيعها على الـ Socket الصحيح في جهاز المستقبل باستخدام أرقام البورتات (Demultiplexing).' }
    ],
    technicalExample: 'متصفحك فاتح تبويبين وتطبيق بريد على نفس اللابتوب (نفس IP): طبقة النقل تضع `Dest Port` و `Source Port` في هيدر كل `Segment` حتى ترجع كل صفحة ويب للتبويب الصحيح عند الاستقبال.',
    relatedConcepts: ['sockets-addressing', 'udp-checksum', 'rdt-principles', 'tcp-reliability'],
    differences: '**`Transport Layer`** تعمل على الأطراف فقط (`End Systems`) وتخدم العمليات (`Processes`)، بينما **`Network Layer`** تعمل على الأطراف **والراوترات** وتخدم الأجهزة (`Hosts`).',
    commonConfusions: [
      '<strong>هل تعمل طبقة النقل في الراوترات؟</strong> **لا!** الراوترات تعمل حتى الطبقة الثالثة (`Network Layer`) فقط؛ طبقة النقل على `End Systems` فقط.',
      '<strong>الخدمات غير المتاحة في TCP:</strong> `TCP` لا يضمن `Delay` ولا `Bandwidth`!'
    ],
    whatToRemember: [
      '`Transport` = `Process-to-Process` (End systems only) · `Network` = `Host-to-Host`.',
      'وحدة بيانات طبقة النقل = **`Segment`** (المرسل يجزئ `breaks` والمستقبل يجمع `reassembles`).',
      'أفعال المرسل الـ 4 وأفعال المستقبل الـ 4 (خصوصاً `Demultiplexes via socket`).',
      'الخدمات غير المتاحة في TCP و UDP: `Delay guarantees` و `Bandwidth guarantees`.'
    ]
  },

  // ==================== CH.3 NEW 2 ====================
  {
    id: 'rdt-principles',
    title: 'Principles of Reliable Data Transfer (rdt1.0 → rdt2.0 → rdt2.1)',
    arTitle: 'مبادئ نقل البيانات الموثوق وتطور بروتوكولات rdt',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-22 → 3-30',
    slidesCovered: [22, 23, 24, 25, 26, 27, 28, 29, 30],
    scope: 'syllabus',
    verified: true,
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف نبني قناة نقل موثوقة 100% فوق قناة غير موثوقة: تطور rdt1.0 و rdt2.0 (عيب تلف ACK/NAK) و rdt2.1 (أرقام التسلسل 0 و 1).',
    definition: 'توضح مبادئ **النقل الموثوق للبيانات (`Reliable Data Transfer — rdt`)** كيف تنشئ طبقة النقل تجريداً لقناة موثوقة فوق قناة شبكة غير موثوقة قد تُتلف البتات أو تُضيّع الحزم أو تعيد ترتيبها، وذلك بالتدرج من `rdt1.0` (قناة مثالية) إلى `rdt2.0` (`Checksum + ACK/NAK + Stop-and-Wait`) إلى `rdt2.1` (إضافة رقمي تسلسل `0, 1` لكشف التكرار عند تلف الـ `ACK/NAK`).',
    simpleExplanation: 'تخيّل بتتكلم في تليفون خطّه بيقطع ويوشوش (`Unreliable Channel`) بس لازم الطرف التاني يسمع كل كلمة صح! في الأول (`rdt1.0`) افترضنا إن الخط مثالي فبنبعت ونستلم وخلاص. بعدين (`rdt2.0`) الخط بقى يبوظ الحروف، فقولنا المستقبل يفحص بـ `Checksum` ويرد بـ **`ACK`** (سمعتك تمام) أو **`NAK`** (عيد تاني) ونستناه (`Stop-and-Wait`). بس ظهر **عيب قاتل (`Fatal Flaw`)**: طب لو كلمة `ACK` أو `NAK` نفسها اتشوهت في الطريق؟ المرسل هيعيد الجملة، والمستقبل مش هيعرف دي جملة جديدة ولا مكررة! فجاء **`rdt2.1`** وحلها بإننا نرقّم الجمل **`0` و `1`** بالتبادل!',
    whyNeeded: 'هذه التدرجات هي الأساس النظري الذي بُنيت عليه آليات الموثوقية داخل `TCP` (الـ Checksum، والـ ACK، وأرقام التسلسل، وإعادة الإرسال).',
    problemSolved: 'يحل مشكلة عدم معرفة المرسل والمستقبل بحالة بعضهما البعض فوق قناة معرضة لتلف البتات (`Bit Errors`) وازدواجية الحزم (`Duplicates`).',
    analogy: '<strong>تشبيه الإملاء في التليفون:</strong> `rdt2.0` كأنك تقول «السطر خلص» وصاحبك يقول «تمام (`ACK`)» أو «عيد (`NAK`)». لو صوته «تمام» قطع، هتعيد السطر فيكتبه مرتين! في `rdt2.1` بترقّم كل سطر «رقم 0» ثم «رقم 1»، فلو سمع «رقم 0» تاني يعرف فوراً إنه مكرر ويرميه!',
    howItWorks: [
      '<strong>التحدي الأساسي (سلايد 3-24 و 3-25):</strong> تعقيد `rdt` يعتمد على خصائص القناة غير الموثوقة (تلف، فقد، لخبطة ترتيب)، ولا يعرف المرسل أو المستقبل حالة الآخر إلا عبر الرسائل.',
      '<strong>`rdt1.0` (سلايد 3-26):</strong> قناة مثالية 100% (لا تلف بتات ولا فقد حزم) ← إرسال مباشر واستلام مباشر.',
      '<strong>`rdt2.0` (سلايد 3-27 و 3-28):</strong> قناة بها تلف بتات (`Bit Errors`) ← نستخدم 3 آليات: (1) `Checksum` لاكتشاف التلف، (2) إشارات رد **`ACK`** (وصلت سليمة) و **`NAK`** (وصلت تالفة)، (3) إعادة الإرسال بنمط **`Stop-and-Wait`** (يرسل حزمة واحدة وينتظر الرد).',
      '<strong>العيب القاتل في `rdt2.0` (سلايد 3-29):</strong> ماذا لو تلف الـ `ACK` أو `NAK` نفسه؟ المرسل لا يعرف هل وصلت الحزمة أم لا! وإذا أعاد إرسالها مباشرة فقد تصل **مكررة (`Duplicate`)** للتطبيق!',
      '<strong>`rdt2.1` (سلايد 3-30):</strong> يضيف **رقم تسلسل (`Sequence Number`)** لكل حزمة؛ ويكفي رقمان فقط **`(0, 1)`** لأنه `Stop-and-Wait` (حزمة واحدة في الطريق)! يضاعف عدد الحالات (`Twice as many states`) ليتذكر الطرفان هل المتوقع `0` أم `1`، ويرفض المستقبل أي حزمة مكررة.'
    ],
    subConcepts: [
      { title: 'لماذا يكفي رقما التسلسل (0, 1) في rdt2.1؟ (سلايد 3-30)', text: 'لأن البروتوكول يعمل بنمط **`Stop-and-Wait`** (المرسل لا يرسل الحزمة التالية قبل التأكد من وصول الحالية)، فيكفي التمييز بين «الحزمة الحالية» و«الحزمة الجديدة» برقمي `0` و `1` فقط!' },
      { title: 'ملاحظة مهمة عن المستقبل في rdt2.1 (سلايد 3-30)', text: 'المستقبل لا يمكنه أبداً معرفة هل آخر `ACK/NAK` أرسله قد وصل سليماً إلى المرسل أم لا!' }
    ],
    technicalExample: 'إذا أرسل المرسل `pkt(seq=0)` ووصلت سليمة، يرد المستقبل بـ `ACK` ويتحول لانتظار `seq=1`. لو تلف الـ `ACK` في الطريق، يعيد المرسل `pkt(seq=0)` ← يراها المستقبل ويقارنها بـ `1` المتوقع فيكتشف أنها **مكررة**، لا يسلّمها للتطبيق، ويعيد إرسال `ACK`!',
    relatedConcepts: ['transport-services-actions', 'udp-checksum', 'tcp-reliability'],
    differences: '`rdt1.0` لقناة مثالية، `rdt2.0` يعالج تلف البيانات فقط (`Checksum + ACK/NAK`) لكنه يفشل عند تلف الردود، و `rdt2.1` يعالج تلف الردود والتكرار بإضافة `seq # (0, 1)`.',
    commonConfusions: [
      '<strong>ما هو العيب القاتل (Fatal Flaw) في rdt2.0؟</strong> فشل التعامل مع **تلف رسالة الـ `ACK/NAK`** مما يسبب تكرار الحزم (`Duplicates`).',
      '<strong>عدد الحالات في rdt2.1:</strong> ضعف عدد حالات `rdt2.0` (`Twice as many states`) لأن عليه تذكر حالة `0` وحالة `1`.'
    ],
    whatToRemember: [
      '`rdt2.0` = `Checksum` + `ACK/NAK` + `Stop-and-Wait` — وعيبها القاتل: **تلف `ACK/NAK`**.',
      '`rdt2.1` = إضافة `Seq# (0, 1)` لكشف وإهمال المكرر (`Duplicates`) ← ضعف الحالات.',
      'يكفي `(0, 1)` في `rdt2.1` لأنها `Stop-and-Wait` (حزمة واحدة فقط في الطريق).'
    ]
  },

  // ==================== CH.3 NEW 3 ====================
  {
    id: 'tcp-flow-and-connection',
    title: 'TCP Flow Control, 3-Way Handshake & Connection Closure',
    arTitle: 'التحكم في التدفق (Flow Control / rwnd)، المصافحة الثلاثية، وإغلاق الاتصال (FIN)',
    chapter: 'Ch.3',
    slideRef: 'Ch.3 · Slides 3-42 → 3-49',
    slidesCovered: [42, 43, 44, 45, 46, 47, 48, 49],
    scope: 'syllabus',
    verified: true,
    diagramId: 'tcp-handshake',
    shortSummary: 'كيف يحمي TCP ذاكرة المستقبل عبر rwnd (RcvBuffer = 4096B)، وتفاصيل الـ 3-Way Handshake بحالاتها ودوال الـ Socket، وإغلاق الاتصال بـ FIN=1.',
    definition: '**التحكم في التدفق (`Flow Control`)** هو آلية يتحكم فيها المستقبل في سرعة المرسل بالإعلان عن المساحة الفارغة في ذاكرته (`rwnd`) داخل هيدر `TCP` لمنع فيضان الـ `RcvBuffer`. و**إدارة الاتصال (`Connection Management`)** تفتح الاتصال عبر **المصافحة الثلاثية (`3-Way Handshake`: `SYN → SYN-ACK → ACK`)** وتغلقه عبر بت **`FIN=1`** من كل طرف.',
    simpleExplanation: 'تخيّل المستقبل عامل زي «حوض مياه» (`RcvBuffer`) بتتصب فيه البيانات من الشبكة، وتطبيق المستخدم بيشيل منه المياه بمغرفة. لو المرسل صب أسرع ما التطبيق بيشيل، الحوض هيفيض والبيانات هتضيع! فـ `TCP` خلى المستقبل يكتب في كل رد رقم اسمه **`rwnd`** (المساحة الفاضية في الحوض دلوقتي) عشان المرسل ميصبش أكتر منها — ده **`Flow Control`**! وقبل أي بيانات، الطرفين بيعملوا **مصافحة ثلاثية (`3-Way Handshake`)** عشان يتفقوا على أرقام البداية (`x` و `y`) ويتأكدوا إن الاتنين صاحيين، وفي الآخر كل واحد بيقفل ناحيته بـ **`FIN=1`**!',
    whyNeeded: 'بدون `Flow Control` سيفقد المستقبل بيانات وصلت سليمة فقط لأن تطبيق المستخدم بطيء في القراءة؛ وبدون `3-Way Handshake` لن يتفق الطرفان على أرقام التسلسل الابتدائية (`ISN`) ولن يُعرف هل السيرفر حي وجاهز.',
    problemSolved: 'يمنع فيضان ذاكرة الاستقبال (`Receiver Buffer Overflow`)، ويؤسس اتصالاً موثوقاً ثنائي الاتجاه بتزامن كامل ثم يغلقه بأمان دون ضياع بيانات متبقية.',
    analogy: '<strong>تشبيه Flow Control:</strong> وأنت بتملّي صاحبك رقم تليفون بيقولك «استنى أنا بكتب، فاضلي مكان لـ 3 أرقام بس (`rwnd=3`)» فبتهدّي السرعة على قدّه! <strong>تشبيه 3-Way Handshake:</strong> «ألو سامعني؟ (`SYN, x`)» ← «أيوة سامعك وأنت سامعني؟ (`SYN-ACK, y, x+1`)» ← «تمام يلا نبدأ (`ACK, y+1`)»!',
    howItWorks: [
      '<strong>TCP Flow Control (سلايد 3-42 → 3-47):</strong> يمتلك المستقبل ذاكرة استقبال `RcvBuffer` (الافتراضي المعتاد **`4096 bytes`**، وتُضبط تلقائياً في كثير من الأنظمة). يُعلن المستقبل عن المساحة الحرة **`rwnd`** (`Receive Window`) في هيدر `TCP`، ويلتزم المرسل بألا تتجاوز البيانات الطائرة (`In-flight / unACKed`) قيمة `rwnd` ← ضمان عدم فيضان الذاكرة!',
      '<strong>الخطوة 1 في 3-Way Handshake (سلايد 3-48):</strong> العميل يختار رقم بداية `x` ويرسل **`SYNbit=1, Seq=x`** (يدخل حالة `SYNSENT` بعد `clientSocket.connect()`).',
      '<strong>الخطوة 2 في 3-Way Handshake (سلايد 3-48):</strong> السيرفر (كان في حالة `LISTEN`) يستلم `SYN` ويختار رقم بداية `y` ويرسل **`SYNbit=1, Seq=y, ACKbit=1, ACKnum=x+1`** (يدخل حالة `SYN RCVD`).',
      '<strong>الخطوة 3 في 3-Way Handshake (سلايد 3-48):</strong> العميل يتأكد أن السيرفر حي، يدخل حالة **`ESTAB`**، ويرسل **`ACKbit=1, ACKnum=y+1`** (**ويمكن أن تحمل هذه الرسالة الثالثة بيانات فعلية من العميل للسيرفر!**)، ثم يستلمها السيرفر ويدخل **`ESTAB`**.',
      '<strong>إغلاق الاتصال (سلايد 3-49):</strong> يغلق كل من العميل والسيرفر جانبه بإرسال `Segment` فيه **`FIN bit = 1`** ← يرد الطرف الآخر بـ `ACK` (ويمكن دمج `ACK` مع `FIN` الخاص به، كما يدعم `TCP` تبادل `FIN` المتزامن).'
    ],
    subConcepts: [
      { title: 'دوال Socket API المرتبطة بالـ Handshake (سلايد 3-48)', text: 'عند السيرفر: `socket(AF_INET, SOCK_STREAM)` ← `bind()` ← `listen(1)` ← `accept()`. عند العميل: `socket(AF_INET, SOCK_STREAM)` ← `connect((serverName, serverPort))`.' },
      { title: 'المساحة الحرة في RcvBuffer (سلايد 3-46)', text: '`RcvBuffer` مقسم لجزأين: `Buffered Data` (بيانات تنتظر التطبيق ليقرأها) + `Free Buffer Space (rwnd)` (يُرسل للمرسل في كل هيدر TCP).' }
    ],
    technicalExample: 'إذا كان `RcvBuffer = 4096 bytes` وفيه حالياً `1096 bytes` لم يقرأها التطبيق بعد، سيضع المستقبل `rwnd = 3000` في هيدر الرد، فيضمن المرسل ألا يرسل أكثر من `3000 bytes` غير مؤكدة!',
    relatedConcepts: ['tcp-reliability', 'tcp-congestion-control', 'sockets-addressing'],
    differences: '**`Flow Control`** يحمي **ذاكرة المستقبل (`RcvBuffer`)** بقيمة `rwnd` القادمة من المستقبل؛ بينما **`Congestion Control`** يحمي **راوترات الشبكة** بقيمة `cwnd` التي يحسبها المرسل.',
    commonConfusions: [
      '<strong>هل تحمل رسالة الـ Handshake الثالثة بيانات؟</strong> **نعم!** سلايد 3-48 ينص صراحة: `this segment may contain client-to-server data` (أما الرسالتان 1 و 2 فلا تحملان بيانات!).',
      '<strong>الفرق بين SYN و FIN:</strong> `SYN=1` لفتح الاتصال، و `FIN=1` لإغلاق الاتصال!'
    ],
    whatToRemember: [
      '`Flow Control`: `RcvBuffer` (افتراضي `4096 bytes`)، المستقبل يعلن `rwnd` في الهيدر، المرسل يلتزم بـ `unACKed ≤ rwnd`.',
      '`3-Way Handshake`: `SYN(x)` (`SYNSENT`) → `SYN-ACK(y, x+1)` (`SYN RCVD`) → `ACK(y+1)` (`ESTAB` — قد تحمل بيانات!).',
      'إغلاق الاتصال: كل طرف يرسل `FIN=1` ويُرد عليه بـ `ACK` (ويمكن دمج `ACK+FIN`).'
    ]
  }
];
