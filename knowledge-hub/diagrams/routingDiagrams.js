/**
 * Interactive Network Layer & Routing SVG Diagrams (5 Diagrams):
 * 1. dijkstra-sim (Interactive Step-by-Step Dijkstra Simulator + Resulting Forwarding Table!)
 * 2. forwarding-table (Interactive LPM & Forwarding Table)
 * 3. ospf-areas (Hierarchical OSPF: Local Areas, Backbone, ABR, Boundary Router)
 * 4. bgp-as (BGP Between Autonomous Systems: eBGP, iBGP, AS-PATH, Hot-Potato)
 * 5. network-arch (Control Plane vs Data Plane & Inside a Router)
 */

const DIJKSTRA_STEPS = [
  {
    step: 0,
    title: 'Step 0 — التهيئة عند عقدة البداية A',
    nPrime: '{ A }',
    highlightNodes: ['A'],
    highlightEdges: [],
    explain: 'نبدأ من A ونكتب تكلفة جيرانها المباشرين: B=(1,A) و C=(4,A)، بينما D ليست جارة مباشرة فتأخذ ∞. أصغر رقم في الصف هو B(1,A) ← إذن الخطوة القادمة نثبّت B!',
    rows: [
      { step: '0', np: 'A', b: '1, A ★', c: '4, A', d: '∞' }
    ]
  },
  {
    step: 1,
    title: 'Step 1 — تثبيت B وتحديث جيرانها (C و D)',
    nPrime: '{ A, B }',
    highlightNodes: ['A', 'B'],
    highlightEdges: ['AB'],
    explain: 'أضفنا B إلى N\' (بتكلفة 1). نفحص جيران B: إلى C عبر B تساوي 1+2 = 3 (أصغر من 4 ← نحدّثها إلى 3,B!). وإلى D عبر B تساوي 1+5 = 6 (أصغر من ∞ ← نحدّثها إلى 6,B!). الآن الأصغر هو C(3,B)!',
    rows: [
      { step: '0', np: 'A', b: '1, A ★', c: '4, A', d: '∞' },
      { step: '1', np: 'AB', b: '—', c: '3, B ★', d: '6, B' }
    ]
  },
  {
    step: 2,
    title: 'Step 2 — تثبيت C وتحديث جارها المتبقي D',
    nPrime: '{ A, B, C }',
    highlightNodes: ['A', 'B', 'C'],
    highlightEdges: ['AB', 'BC'],
    explain: 'أضفنا C إلى N\' (بتكلفة 3). نفحص جار C المتبقي (D): من خلال C تصبح التكلفة D(C) + c(C,D) = 3 + 1 = 4 (أصغر من 6 ← نحدّث D إلى 4,C!). الآن نثبّت D!',
    rows: [
      { step: '0', np: 'A', b: '1, A ★', c: '4, A', d: '∞' },
      { step: '1', np: 'AB', b: '—', c: '3, B ★', d: '6, B' },
      { step: '2', np: 'ABC', b: '—', c: '—', d: '4, C ★' }
    ]
  },
  {
    step: 3,
    title: 'Step 3 — اكتمال شجرة أقصر مسار وبناء Forwarding Table عند A!',
    nPrime: '{ A, B, C, D }',
    highlightNodes: ['A', 'B', 'C', 'D'],
    highlightEdges: ['AB', 'BC', 'CD'],
    explain: 'اكتملت الخوارزمية! بالرجوع بالعكس عبر p(v): D ← C ← B ← A، إذن أقصر مسار هو A → B → C → D بتكلفة 4! والآن نبني Forwarding Table عند A: للوجهة B أو C أو D أول قفزة (Next Hop) هي دائماً الرابط (A, B)!',
    rows: [
      { step: '0', np: 'A', b: '1, A ★', c: '4, A', d: '∞' },
      { step: '1', np: 'AB', b: '—', c: '3, B ★', d: '6, B' },
      { step: '2', np: 'ABC', b: '—', c: '—', d: '4, C ★' },
      { step: '3', np: 'ABCD', b: '✓ (1)', c: '✓ (3)', d: '✓ (4)' }
    ]
  }
];

export const ROUTING_DIAGRAMS = [
  {
    id: 'dijkstra-sim',
    title: 'Dijkstra Algorithm — Step-by-Step Interactive Simulator',
    arTitle: 'محاكي خوارزمية Dijkstra خطوة بخطوة + بناء Forwarding Table',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-76 → 5-81 & Final 25-26',
    desc: 'اضغط على الخطوات (Step 0 → Step 3) لترى كيف تبني Dijkstra شجرة أقصر مسار وتنتج جدول التمرير، أو اضغط على أي عقدة.',
    customMount(containerEl) {
      let currentStep = 0;
      function draw() {
        const st = DIJKSTRA_STEPS[currentStep];
        const edgeCol = (k) => st.highlightEdges.includes(k) ? '#34d399' : '#475569';
        const edgeW = (k) => st.highlightEdges.includes(k) ? '3.4' : '1.8';
        const nodeFill = (n) => n === 'A' ? '#1d4ed8' : (st.highlightNodes.includes(n) ? '#065f46' : '#1e293b');
        const nodeStroke = (n) => n === 'A' ? '#93c5fd' : (st.highlightNodes.includes(n) ? '#34d399' : '#94a3b8');

        const rowsHtml = st.rows.map(r => `
          <tr>
            <td class="mono">${r.step}</td>
            <td class="mono">${r.np}</td>
            <td class="mono">${r.b}</td>
            <td class="mono">${r.c}</td>
            <td class="mono">${r.d}</td>
          </tr>`).join('');

        const ftHtml = currentStep === 3 ? `
          <div class="card-subtle" style="margin-top:0.85rem;border-color:rgba(52,211,153,0.38);">
            <div style="font-weight:700;color:#6ee7b7;margin-bottom:0.4rem;">جدول التمرير الناتج عند الراوتر A (Forwarding Table):</div>
            <div class="doc-table-wrap">
              <table class="doc-table">
                <thead><tr><th>Destination</th><th>Shortest Path</th><th>Total Cost</th><th>Outgoing Link (Next Hop)</th></tr></thead>
                <tbody>
                  <tr><td class="mono">B</td><td class="mono">A → B</td><td class="mono">1</td><td class="mono" style="color:#6ee7b7;font-weight:700;">(A, B)</td></tr>
                  <tr><td class="mono">C</td><td class="mono">A → B → C</td><td class="mono">3</td><td class="mono" style="color:#6ee7b7;font-weight:700;">(A, B)</td></tr>
                  <tr><td class="mono">D</td><td class="mono">A → B → C → D</td><td class="mono">4</td><td class="mono" style="color:#6ee7b7;font-weight:700;">(A, B)</td></tr>
                </tbody>
              </table>
            </div>
          </div>` : '';

        containerEl.innerHTML = `
          <div class="chip-row" style="margin-bottom:0.8rem;justify-content:space-between;">
            <div class="chip-row">
              ${DIJKSTRA_STEPS.map(s => `<button data-step="${s.step}" class="chip ${s.step === currentStep ? 'active' : ''}">Step ${s.step}</button>`).join('')}
            </div>
            <div class="chip-row">
              <button data-nav="-1" class="btn btn-sm" ${currentStep === 0 ? 'disabled' : ''}>← السابق</button>
              <button data-nav="1" class="btn btn-primary btn-sm" ${currentStep === 3 ? 'disabled' : ''}>الخطوة التالية →</button>
            </div>
          </div>

          <div class="diagram-frame">
            <svg viewBox="0 0 560 182" width="560">
              <line x1="280" y1="35" x2="130" y2="92" stroke="${edgeCol('AB')}" stroke-width="${edgeW('AB')}"/>
              <line x1="280" y1="35" x2="430" y2="92" stroke="${edgeCol('AC')}" stroke-width="${edgeW('AC')}"/>
              <line x1="130" y1="92" x2="430" y2="92" stroke="${edgeCol('BC')}" stroke-width="${edgeW('BC')}"/>
              <line x1="130" y1="92" x2="280" y2="150" stroke="${edgeCol('BD')}" stroke-width="${edgeW('BD')}"/>
              <line x1="430" y1="92" x2="280" y2="150" stroke="${edgeCol('CD')}" stroke-width="${edgeW('CD')}"/>
              <g font-size="13" font-weight="700" fill="#e2e8f0">
                <text x="195" y="55">1</text><text x="365" y="55">4</text>
                <text x="280" y="84" text-anchor="middle">2</text>
                <text x="195" y="132">5</text><text x="365" y="132">1</text>
              </g>
              <circle cx="280" cy="35" r="20" fill="${nodeFill('A')}" stroke="${nodeStroke('A')}" stroke-width="2.2"/><text x="280" y="40" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">A</text>
              <circle cx="130" cy="92" r="20" fill="${nodeFill('B')}" stroke="${nodeStroke('B')}" stroke-width="2.2"/><text x="130" y="97" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">B</text>
              <circle cx="430" cy="92" r="20" fill="${nodeFill('C')}" stroke="${nodeStroke('C')}" stroke-width="2.2"/><text x="430" y="97" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">C</text>
              <circle cx="280" cy="150" r="20" fill="${nodeFill('D')}" stroke="${nodeStroke('D')}" stroke-width="2.2"/><text x="280" y="155" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">D</text>
              <text x="18" y="24" fill="#93c5fd" font-size="11" font-weight="700" direction="ltr" text-anchor="start">N' = ${st.nPrime}</text>
            </svg>
          </div>

          <div class="diagram-inspector">
            <div style="font-weight:700;color:#bae6fd;margin-bottom:0.35rem;">${st.title}</div>
            <p style="color:#e2e8f0;line-height:1.9;">${st.explain}</p>
          </div>

          <div class="doc-table-wrap" style="margin-top:0.85rem;">
            <table class="doc-table">
              <thead><tr><th>Step</th><th>N' (المثبّتة)</th><th>D(B), p(B)</th><th>D(C), p(C)</th><th>D(D), p(D)</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          ${ftHtml}
        `;

        containerEl.querySelectorAll('[data-step]').forEach(btn => {
          btn.addEventListener('click', () => { currentStep = Number(btn.dataset.step); draw(); });
        });
        containerEl.querySelectorAll('[data-nav]').forEach(btn => {
          btn.addEventListener('click', () => {
            const next = currentStep + Number(btn.dataset.nav);
            if (next >= 0 && next < DIJKSTRA_STEPS.length) { currentStep = next; draw(); }
          });
        });
      }
      draw();
    }
  },

  {
    id: 'forwarding-table',
    title: 'Forwarding Table & Longest Prefix Matching (TCAM)',
    arTitle: 'جدول التمرير وقاعدة أطول بادئة مطابقة (اضغط على أي عنصر)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-20 → 4-24',
    desc: 'اضغط على أي جزء في الرسمة لتفهم كيف يطابق الراوتر عنوان الوجهة بقاعدة Longest Prefix Matching داخل ذاكرة TCAM.',
    svg: `<svg viewBox="0 0 660 205" width="660">
      <defs><marker id="v_arrFT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#38bdf8"/></marker></defs>
      <g class="diagram-clickable" data-part="pkt">
        <rect x="14" y="66" width="166" height="68" rx="9" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="97" y="90" fill="#bae6fd" font-size="11" font-weight="700" text-anchor="middle">Incoming IP Packet</text>
        <text x="97" y="109" fill="#fff" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">11001000.00010111.</text>
        <text x="97" y="123" fill="#fde68a" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">00011000.10101010</text>
      </g>
      <line x1="180" y1="100" x2="215" y2="100" stroke="#38bdf8" stroke-width="2" marker-end="url(#v_arrFT)"/>
      <g class="diagram-clickable" data-part="tcam">
        <rect x="218" y="16" width="280" height="172" rx="10" fill="#0f172a" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="358" y="38" fill="#ddd6fe" font-size="11.5" font-weight="700" text-anchor="middle">Forwarding Table (TCAM Lookup)</text>
      </g>
      <g class="diagram-clickable" data-part="row0">
        <rect x="230" y="48" width="256" height="30" rx="6" fill="#1e293b" stroke="#64748b"/>
        <text x="358" y="67" fill="#cbd5e1" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">11001000.00010111.00010* (21b) → IF 0</text>
      </g>
      <g class="diagram-clickable" data-part="row1">
        <rect x="230" y="84" width="256" height="30" rx="6" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="358" y="103" fill="#ecfdf5" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700" text-anchor="middle">11001000.00010111.00011000* (24b) → IF 1 ✓</text>
      </g>
      <g class="diagram-clickable" data-part="row2">
        <rect x="230" y="120" width="256" height="30" rx="6" fill="#1e293b" stroke="#64748b"/>
        <text x="358" y="139" fill="#cbd5e1" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">11001000.00010111.00011* (21b) → IF 2</text>
      </g>
      <g class="diagram-clickable" data-part="row3">
        <rect x="230" y="156" width="256" height="24" rx="6" fill="#1e293b" stroke="#475569"/>
        <text x="358" y="172" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">Otherwise (Default Route) → IF 3</text>
      </g>
      <line x1="498" y1="99" x2="534" y2="99" stroke="#34d399" stroke-width="2.4" marker-end="url(#v_arrFT)"/>
      <g class="diagram-clickable" data-part="out">
        <rect x="537" y="72" width="108" height="54" rx="9" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="591" y="96" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Interface 1</text>
        <text x="591" y="114" fill="#a7f3d0" font-size="9.5" text-anchor="middle">Longest Match!</text>
      </g>
    </svg>`,
    parts: {
      pkt: { title: 'حزمة IP القادمة (Destination IP)', text: 'يقرأ الراوتر عنوان الوجهة (32 بت) من هيدر IP ليقارنه بالبادئات في الجدول.', link: '#/concept/forwarding' },
      tcam: { title: 'ذاكرة TCAM (Ternary Content Addressable Memory)', text: 'ذاكرة هاردوير متخصصة تفحص كل الصفوف بالتوازي وتعيد أطول تطابق في نبضة ساعة واحدة (One clock cycle)!', link: '#/concept/longest-prefix-matching' },
      row0: { title: 'الصف 0 — لا يطابق', text: 'البت رقم 21 فيه هو 0 بينما في الحزمة هو 1 ← يُستبعد فوراً!', link: '#/concept/longest-prefix-matching' },
      row1: { title: 'الصف 1 — الفائز (24 بت مطابقة!)', text: 'يطابق أول 24 بت بالكامل! رغم أن الصف 2 يطابق أيضاً (21 بت)، نختار الصف 1 لأن 24 > 21 وفق قاعدة Longest Prefix Matching.', link: '#/concept/longest-prefix-matching' },
      row2: { title: 'الصف 2 — تطابق أقصر (21 بت)', text: 'يطابق أول 21 بت فقط، لكنه يخسر أمام الصف 1 الأدق (24 بت).', link: '#/concept/longest-prefix-matching' },
      row3: { title: 'صف Default (Otherwise)', text: 'تذهب إليه الحزمة فقط إذا لم يطابق عنوانها أي صف آخر في الجدول.', link: '#/concept/forwarding-table' },
      out: { title: 'بوابة الخروج المختارة (Interface 1)', text: 'يمرّر الـ Switch Fabric الحزمة مباشرةً إلى Interface 1 خلال نانوثوانٍ.', link: '#/concept/forwarding' }
    }
  },

  {
    id: 'ospf-areas',
    title: 'Hierarchical OSPF Areas & Routers',
    arTitle: 'الهيكل الهرمي لبروتوكول OSPF (المناطق والـ ABR)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slide 5-111',
    desc: 'اضغط على أي منطقة أو راوتر في رسمة Hierarchical OSPF لتفهم كيف يتوسع OSPF للشبكات الضخمة بدون إغراقها بـ LSAs.',
    svg: `<svg viewBox="0 0 650 210" width="650">
      <!-- Backbone Area -->
      <g class="diagram-clickable" data-part="backbone">
        <rect x="195" y="16" width="260" height="72" rx="14" fill="#172554" fill-opacity="0.7" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="325" y="38" fill="#bae6fd" font-size="12" font-weight="700" text-anchor="middle">Backbone Area (Area 0)</text>
        <text x="325" y="56" fill="#cbd5e1" font-size="10" text-anchor="middle">يربط بين جميع المناطق المحلية ويمرر الترافيك بينها</text>
      </g>
      <!-- Boundary Router -->
      <g class="diagram-clickable" data-part="boundary">
        <rect x="515" y="28" width="120" height="48" rx="9" fill="#312e81" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="575" y="50" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Boundary Router</text>
        <text x="575" y="65" fill="#ddd6fe" font-size="9" text-anchor="middle">اتصال بـ AS أخرى (BGP)</text>
      </g>
      <line x1="455" y1="52" x2="515" y2="52" stroke="#a78bfa" stroke-width="2.2"/>
      <!-- Local Area 1 -->
      <g class="diagram-clickable" data-part="area1">
        <rect x="24" y="120" width="265" height="76" rx="12" fill="#064e3b" fill-opacity="0.45" stroke="#34d399" stroke-width="1.8"/>
        <text x="156" y="144" fill="#a7f3d0" font-size="11.5" font-weight="700" text-anchor="middle">Local Area 1</text>
        <text x="156" y="164" fill="#e2e8f0" font-size="9.8" text-anchor="middle">راوترات داخلية تشغّل Dijkstra داخل Area 1 فقط</text>
        <text x="156" y="182" fill="#6ee7b7" font-size="9.2" text-anchor="middle">إعلانات LSAs لا تخرج خارج المنطقة!</text>
      </g>
      <!-- Local Area 2 -->
      <g class="diagram-clickable" data-part="area2">
        <rect x="360" y="120" width="265" height="76" rx="12" fill="#451a03" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="492" y="144" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">Local Area 2</text>
        <text x="492" y="164" fill="#e2e8f0" font-size="9.8" text-anchor="middle">راوترات داخلية تشغّل Dijkstra داخل Area 2 فقط</text>
        <text x="492" y="182" fill="#fcd34d" font-size="9.2" text-anchor="middle">جدول أصغر وأداء أسرع بكثير</text>
      </g>
      <!-- ABRs -->
      <g class="diagram-clickable" data-part="abr">
        <rect x="172" y="88" width="115" height="32" rx="8" fill="#0284c7" stroke="#bae6fd" stroke-width="1.8"/>
        <text x="229" y="108" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">ABR (حدود منطقة 1)</text>
      </g>
      <g class="diagram-clickable" data-part="abr">
        <rect x="362" y="88" width="115" height="32" rx="8" fill="#0284c7" stroke="#bae6fd" stroke-width="1.8"/>
        <text x="419" y="108" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">ABR (حدود منطقة 2)</text>
      </g>
    </svg>`,
    parts: {
      backbone: { title: 'Backbone Area (العمود الفقري)', text: 'المنطقة المركزية التي تشغّل OSPF لتوجيه الحركة بين المناطق المحلية المختلفة دون إرباك الراوترات الداخلية بتفاصيل باقي المناطق.', link: '#/protocol/ospf' },
      abr: { title: 'Area Border Router (ABR — راوتر حدود المنطقة)', text: 'يلخّص مسافات الشبكات داخل منطقته ويعلنها ملخّصة لباقي المناطق عبر الـ Backbone! وهو مفتاح التوسع في Hierarchical OSPF.', link: '#/protocol/ospf' },
      boundary: { title: 'Boundary Router (راوتر حدود الـ AS)', text: 'يربط هذا النظام المستقل (AS) بالأنظمة المستقلة الأخرى عبر بروتوكول BGP.', link: '#/protocol/bgp' },
      area1: { title: 'Local Area 1', text: 'كل راوتر داخلها يبث LSAs ويشغّل Dijkstra لراوترات Area 1 فقط، مما يقلل استهلاك الذاكرة والرسائل.', link: '#/concept/link-state-dijkstra' },
      area2: { title: 'Local Area 2', text: 'للوصول لشبكة في Area 1، يرسل الراوتر الداخلي الحزمة إلى الـ ABR الخاص به، فيعبر بها الـ Backbone نحو Area 1.', link: '#/concept/intra-as-routing' }
    }
  },

  {
    id: 'bgp-as',
    title: 'BGP Between Autonomous Systems (eBGP, iBGP & Hot-Potato)',
    arTitle: 'بروتوكول BGP بين الأنظمة المستقلة (eBGP و iBGP)',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 5-113 → 5-118',
    desc: 'اضغط على AS1/AS2/AS3 أو روابط eBGP و iBGP لتفهم كيف تصل أخبار الشبكات العالمية وتُبنى جداول التمرير.',
    svg: `<svg viewBox="0 0 650 198" width="650">
      <defs><marker id="v_arrBGP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#fbbf24"/></marker></defs>
      <!-- AS1 -->
      <g class="diagram-clickable" data-part="as1">
        <rect x="16" y="24" width="170" height="148" rx="14" fill="#172554" fill-opacity="0.55" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="101" y="46" fill="#bae6fd" font-size="12" font-weight="700" text-anchor="middle">AS1 (شبكة محلية)</text>
        <circle cx="58" cy="96" r="18" fill="#1e293b" stroke="#94a3b8"/><text x="58" y="100" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1a</text>
        <circle cx="146" cy="96" r="18" fill="#0284c7" stroke="#bae6fd" stroke-width="1.8"/><text x="146" y="100" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1c</text>
        <text x="101" y="152" fill="#93c5fd" font-size="9.5" text-anchor="middle">Intra-AS: OSPF</text>
      </g>
      <g class="diagram-clickable" data-part="ibgp">
        <line x1="76" y1="96" x2="128" y2="96" stroke="#34d399" stroke-width="2.5" stroke-dasharray="4,2"/>
        <text x="102" y="84" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">iBGP</text>
      </g>
      <!-- AS2 -->
      <g class="diagram-clickable" data-part="as2">
        <rect x="242" y="24" width="170" height="148" rx="14" fill="#312e81" fill-opacity="0.55" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="327" y="46" fill="#ddd6fe" font-size="12" font-weight="700" text-anchor="middle">AS2 (شبكة عابرة)</text>
        <circle cx="278" cy="96" r="18" fill="#6d28d9" stroke="#ddd6fe" stroke-width="1.8"/><text x="278" y="100" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2a</text>
        <circle cx="376" cy="96" r="18" fill="#6d28d9" stroke="#ddd6fe" stroke-width="1.8"/><text x="376" y="100" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2c</text>
        <line x1="296" y1="96" x2="358" y2="96" stroke="#34d399" stroke-width="2.2" stroke-dasharray="4,2"/>
        <text x="327" y="84" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">iBGP</text>
        <text x="327" y="152" fill="#ddd6fe" font-size="9.5" text-anchor="middle">AS-PATH: AS2, AS3</text>
      </g>
      <!-- AS3 -->
      <g class="diagram-clickable" data-part="as3">
        <rect x="468" y="24" width="166" height="148" rx="14" fill="#064e3b" fill-opacity="0.55" stroke="#34d399" stroke-width="1.8"/>
        <text x="551" y="46" fill="#a7f3d0" font-size="12" font-weight="700" text-anchor="middle">AS3 (صاحب الشبكة X)</text>
        <circle cx="512" cy="96" r="18" fill="#059669" stroke="#a7f3d0" stroke-width="1.8"/><text x="512" y="100" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">3a</text>
        <rect x="546" y="78" width="74" height="36" rx="7" fill="#0f172a" stroke="#34d399"/><text x="583" y="100" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">Prefix X</text>
        <text x="551" y="152" fill="#a7f3d0" font-size="9.5" text-anchor="middle">يعلن عن X عبر eBGP</text>
      </g>
      <!-- eBGP arrows -->
      <g class="diagram-clickable" data-part="ebgp">
        <line x1="492" y1="96" x2="396" y2="96" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#v_arrBGP)"/>
        <text x="444" y="84" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">eBGP</text>
        <line x1="258" y1="96" x2="166" y2="96" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#v_arrBGP)"/>
        <text x="212" y="84" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">eBGP</text>
      </g>
    </svg>`,
    parts: {
      ebgp: { title: 'eBGP (External BGP) — عبر TCP', text: 'ينقل إعلانات الوصول للشبكات (Prefix + AS-PATH + NEXT-HOP) بين راوترات البوابة في أنظمة مستقلة مختلفة (مثلاً 3a → 2c ثم 2a → 1c).', link: '#/compare/ebgp-vs-ibgp' },
      ibgp: { title: 'iBGP (Internal BGP)', text: 'ينشر أخبار الشبكات الخارجية التي وصلت للبوابة 1c إلى كل الراوترات الداخلية مثل 1a داخل نفس الـ AS.', link: '#/compare/ebgp-vs-ibgp' },
      as1: { title: 'AS1 — تكامل OSPF + BGP', text: 'الراوتر 1a يعرف عبر iBGP أن X تُوصَل عبر البوابة 1c، ويعرف عبر OSPF (الداخلي) أقصر مسار داخلي إلى 1c (وبقاعدة Hot-Potato لو وجدت بوابتان!).', link: '#/concept/hot-potato-routing' },
      as2: { title: 'AS2 — يضيف اسمه إلى AS-PATH', text: 'قبل تمرير الإعلان إلى AS1، يضيف AS2 رقمه إلى AS-PATH (فتصبح AS2, AS3)؛ وبذلك تُكتشف وتُمنع أي حلقات دوران!', link: '#/concept/inter-as-routing' },
      as3: { title: 'AS3 — مُعلِن الشبكة X', text: 'يعلن راوتر البوابة 3a عن قابلية الوصول إلى البادئة X عبر eBGP وفق سياسات الشركة.', link: '#/protocol/bgp' }
    }
  },

  {
    id: 'network-arch',
    title: 'Network Layer Architecture (Control Plane vs. Data Plane + Router)',
    arTitle: 'معمارية طبقة الشبكة وجوه الراوتر',
    chapter: 'Ch.4',
    slideRef: 'Ch.4 · Slides 4-3 → 4-39',
    desc: 'اضغط على أي مكوّن لفهم العلاقة بين مستوى التحكم (Control Plane) ومستوى البيانات (Data Plane) داخل الراوتر.',
    svg: `<svg viewBox="0 0 650 225" width="650">
      <g class="diagram-clickable" data-part="control">
        <rect x="20" y="14" width="610" height="58" rx="10" fill="#172554" fill-opacity="0.7" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="325" y="38" fill="#bae6fd" font-size="12.5" font-weight="700" text-anchor="middle">Control Plane — Routing (Milliseconds · Software)</text>
        <text x="325" y="57" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Per-Router (OSPF / RIP / BGP) أو SDN Remote Controller → يبني Forwarding Table</text>
      </g>
      <line x1="325" y1="72" x2="325" y2="96" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,2"/>
      <text x="415" y="88" fill="#7dd3fc" font-size="9.8" font-weight="700">يثبّت Forwarding Table ↓</text>
      <!-- Data Plane Box -->
      <rect x="20" y="98" width="610" height="114" rx="10" fill="#0f172a" stroke="#34d399" stroke-width="1.6"/>
      <text x="325" y="116" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">Data Plane — Forwarding inside Router (Nanoseconds · Hardware)</text>
      <g class="diagram-clickable" data-part="input">
        <rect x="36" y="126" width="176" height="74" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="124" y="147" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1. Input Ports</text>
        <text x="124" y="165" fill="#bae6fd" font-size="9.5" text-anchor="middle">LPM Lookup (TCAM)</text>
        <text x="124" y="184" fill="#fda4af" font-size="9.5" font-weight="700" text-anchor="middle">Queueing → HOL Blocking</text>
      </g>
      <g class="diagram-clickable" data-part="fabric">
        <rect x="238" y="126" width="174" height="74" rx="8" fill="#312e81" fill-opacity="0.65" stroke="#a78bfa" stroke-width="1.5"/>
        <text x="325" y="147" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2. Switch Fabric</text>
        <text x="325" y="166" fill="#ddd6fe" font-size="9.5" text-anchor="middle">Memory · Bus · Crossbar</text>
        <text x="325" y="184" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Crossbar = الأسرع (توازي)</text>
      </g>
      <g class="diagram-clickable" data-part="output">
        <rect x="438" y="126" width="176" height="74" rx="8" fill="#064e3b" fill-opacity="0.55" stroke="#34d399" stroke-width="1.5"/>
        <text x="526" y="147" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">3. Output Ports</text>
        <text x="526" y="165" fill="#fde68a" font-size="9.5" text-anchor="middle">FIFO · Priority · RR · WFQ</text>
        <text x="526" y="184" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Buffer: Tail Drop / ECN / RED</text>
      </g>
    </svg>`,
    parts: {
      control: { title: 'Control Plane (مستوى التحكم — التوجيه)', text: 'يعمل بالمللي ثانية لحساب أفضل المسارات (عبر Per-Router OSPF/BGP أو SDN Remote Controller) وبناء جدول التمرير.', link: '#/concept/routing' },
      input: { title: 'Input Ports (بوابات الدخول)', text: 'تحتفظ بنسخة من جدول التمرير وتبحث بـ Longest Prefix Matching في ذاكرة TCAM. وإذا تكدست الحزم يحدث HOL Blocking!', link: '#/concept/router-architecture-hol' },
      fabric: { title: 'Switch Fabric (نسيج التبديل)', text: 'ينقل الحزمة من بوابة الدخول لبوابة الخروج عبر الذاكرة (الأبطأ) أو Bus (مشترك) أو Crossbar (الأسرع بالتوازي).', link: '#/concept/router-architecture-hol' },
      output: { title: 'Output Ports (بوابات الخروج)', text: 'تجدول خروج الحزم (FIFO, Priority, Round Robin, WFQ) وتدير امتلاء البافر بـ Tail Drop أو ECN/RED.', link: '#/concept/router-architecture-hol' }
    }
  }
];
