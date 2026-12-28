/**
 * Dashboard Page (#/)
 * Calm Documentation & Interactive Learning Hub Overview
 */

import { CURRICULUM, EXEMPLAR_PATH } from '../data/curriculum.js';
import { CONCEPTS, getConcept } from '../data/concepts.js';
import { PROTOCOLS, PROTOCOL_COMPARISONS } from '../data/protocols.js';
import { GLOSSARY } from '../data/glossary.js';
import { DIAGRAM_LIST } from '../diagrams/registry.js';
import { getState, getDueConcepts } from '../utils/storage.js';
import { escapeHtml } from '../utils/bidi.js';

export function renderDashboard(root) {
  const st = getState();
  const allIds = CONCEPTS.map(c => c.id);
  const understoodIds = Object.keys(st.understood || {}).filter(id => allIds.includes(id));
  const weakIds = Object.keys(st.weak || {}).filter(id => allIds.includes(id));
  const bookmarkKeys = Object.keys(st.bookmarks || {});
  const dueIds = getDueConcepts(allIds);
  const pct = allIds.length ? Math.round((understoodIds.length / allIds.length) * 100) : 0;

  const exemplarHtml = EXEMPLAR_PATH.map((step, idx) => {
    const href = step.type === 'protocol' ? `#/protocol/${step.id}` : `#/concept/${step.id}`;
    const arrow = idx < EXEMPLAR_PATH.length - 1
      ? `<span style="color:#475569;font-size:1rem;">←</span>`
      : '';
    return `
      <a href="${href}" class="link-pill" style="padding:0.45rem 0.85rem;">
        <span class="en" dir="ltr" style="font-weight:700;">${escapeHtml(step.label)}</span>
        <span style="font-size:0.74rem;color:#94a3b8;">(${escapeHtml(step.ar)})</span>
      </a>${arrow}
    `;
  }).join('');

  const sections = [
    {
      href: '#/roadmap',
      icon: 'map',
      badge: '4 Chapters · 283 Slides',
      title: 'A. خريطة التعلّم (Learning Roadmap)',
      desc: 'ترتيب منطقي متدرج للمنهج مع المتطلبات السابقة ومخرجات التعلّم ونسبة تقدمك في كل شابتر.'
    },
    {
      href: '#/concepts',
      icon: 'book-open',
      badge: `${CONCEPTS.length} مفهوماً متكاملاً`,
      title: 'B. مكتبة المفاهيم (Concept Library)',
      desc: 'كل مفهوم في صفحة مستقلة من 10 أقسام ثابتة: تعريف، شرح مصري بسيط، تشبيه يومي، خطوات، رسم، وأخطاء شائعة.'
    },
    {
      href: '#/protocols',
      icon: 'layers',
      badge: `${PROTOCOLS.length} بروتوكولاً + ${PROTOCOL_COMPARISONS.length} مقارنات`,
      title: 'C. موسوعة البروتوكولات (Protocol Encyclopedia)',
      desc: 'بطاقة شاملة بـ 13 خانة لكل بروتوكول + 6 مقارنات عميقة تشرح سبب الاختلاف (TCP/UDP, OSPF/RIP/BGP...).'
    },
    {
      href: '#/connections',
      icon: 'git-fork',
      badge: '25 عقدة · 28 رابطاً',
      title: 'D. Knowledge Graph وترابط المفاهيم',
      desc: 'خريطة معرفة تفاعلية: اضغط على Dijkstra أو BGP لترى كل روابطه وشجرة المفاهيم وأسئلة "كيف يرتبطان؟".'
    },
    {
      href: '#/visuals',
      icon: 'sparkles',
      badge: `${DIAGRAM_LIST.length} رسومات تفاعلية`,
      title: 'E. التعلّم البصري (Visual Learning)',
      desc: 'محاكي Dijkstra خطوة بخطوة + 9 رسومات SVG تعليمية قابلة للنقر (3-Way Handshake, DNS, DHCP, NAT, OSPF, BGP).'
    },
    {
      href: '#/glossary',
      icon: 'book-a',
      badge: `${GLOSSARY.length} مصطلحاً ثنائي اللغة`,
      title: 'F. قاموس المصطلحات (Glossary)',
      desc: 'بحث فوري بالعربي والإنجليزي لكل مصطلح مع شرحه ببساطة ومثال عملي وروابط للمفاهيم المرتبطة.'
    },
    {
      href: '#/revision',
      icon: 'brain-circuit',
      badge: '7 أدوات مراجعة وتثبيت',
      title: 'G. مركز المراجعة (Revision Center)',
      desc: 'ملخصات سريعة، استرجاع نشط، Flashcards، مقارنات، "اشرح بكلماتك"، المفاهيم الضعيفة، والتكرار المتباعد.'
    },
    {
      href: '#/coverage',
      icon: 'clipboard-check',
      badge: '283/283 Slides · 100%',
      title: 'H. متتبع التغطية ومصفوفة السلايدات (Coverage Audit)',
      desc: 'جرد الـ 9 فئات (A–I) لكل شابتر + مصفوفة ربط كل سلايد أصلية بصفحتها الشارحة وحالة Content Verified المستقلة.'
    }
  ];

  const recentHtml = (st.recent || []).length
    ? st.recent.slice(0, 5).map(item => {
        const href = item.type === 'protocol' ? `#/protocol/${item.id}` : `#/concept/${item.id}`;
        const kind = item.type === 'protocol' ? 'بروتوكول' : 'مفهوم';
        return `
          <a href="${href}" class="card-subtle" style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.65rem 0.85rem;">
            <span style="font-size:0.86rem;font-weight:600;color:#e2e8f0;">${escapeHtml(item.title)}</span>
            <span class="badge">${kind}</span>
          </a>`;
      }).join('')
    : `<p style="font-size:0.84rem;color:#94a3b8;">لم تفتح أي مفهوم بعد — ابدأ بسلسلة التوجيه بالأعلى أو بخريطة التعلّم!</p>`;

  const weakHtml = weakIds.length
    ? weakIds.slice(0, 5).map(id => {
        const c = getConcept(id);
        if (!c) return '';
        return `
          <a href="#/concept/${c.id}" class="card-subtle" style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.65rem 0.85rem;">
            <span style="font-size:0.86rem;font-weight:600;color:#fecdd3;">${escapeHtml(c.title)}</span>
            <span class="badge badge-rose">${c.chapter}</span>
          </a>`;
      }).join('')
    : `<p style="font-size:0.84rem;color:#94a3b8;">مفيش مفاهيم محدّدة كـ «تحتاج مراجعة» حالياً. تقدر تعلّم أي مفهوم من صفحته عشان يرجعلك هنا تلقائياً.</p>`;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
          <span class="badge badge-sky">Computer Networks · CCE4126</span>
          <span class="badge badge-emerald">4 شباتر رسمية · 283 سلايد</span>
          <span class="badge">مرجع معرفي مترابط</span>
        </div>
        <h1 class="page-title">مرحباً بك في <span class="en" dir="ltr">Computer Networks — Knowledge Hub</span></h1>
        <p class="page-desc">
          مرجعك الشخصي المنظّم لفهم شبكات الحاسب من الصفر وربط المفاهيم ببعضها — ليس بنك أسئلة، بل قاعدة معرفة متكاملة تشرح <strong>ما هو المفهوم، لماذا نحتاجه، كيف يعمل، وكيف يتصل ببقية المادة</strong>.
        </p>
      </div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
        <a href="#/connections?focus=dijkstra" class="btn btn-primary">
          <i data-lucide="git-fork" style="width:16px;height:16px;"></i>
          <span>افتح Knowledge Graph</span>
        </a>
        <a href="#/roadmap" class="btn">
          <i data-lucide="map" style="width:16px;height:16px;"></i>
          <span>ابدأ بخريطة التعلّم</span>
        </a>
      </div>
    </div>

    <!-- 4 Calm Progress Stats -->
    <section class="grid-4" style="margin-bottom:1.4rem;">
      <div class="card">
        <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:0.25rem;">نسبة فهمك للمادة</div>
        <div style="font-size:1.6rem;font-weight:700;color:#38bdf8;font-family:var(--font-mono);">${pct}%</div>
        <div style="font-size:0.78rem;color:#cbd5e1;margin-top:0.15rem;">${understoodIds.length} من ${allIds.length} مفهوماً أساسياً</div>
        <div class="progress-track" style="margin-top:0.65rem;"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>

      <a href="#/concepts?filter=bookmarked" class="card-interactive" style="justify-content:space-between;">
        <div style="font-size:0.78rem;color:#94a3b8;">المحفوظات (Bookmarks)</div>
        <div style="font-size:1.6rem;font-weight:700;color:#f59e0b;font-family:var(--font-mono);">${bookmarkKeys.length}</div>
        <div style="font-size:0.78rem;color:#cbd5e1;">مفاهيم وبروتوكولات محفوظة</div>
      </a>

      <a href="#/revision?tab=weak" class="card-interactive" style="justify-content:space-between;">
        <div style="font-size:0.78rem;color:#94a3b8;">مفاهيم تحتاج مراجعة</div>
        <div style="font-size:1.6rem;font-weight:700;color:#fb7185;font-family:var(--font-mono);">${weakIds.length}</div>
        <div style="font-size:0.78rem;color:#cbd5e1;">اضغط للانتقال لقائمة الضعف</div>
      </a>

      <a href="#/revision?tab=sr" class="card-interactive" style="justify-content:space-between;">
        <div style="font-size:0.78rem;color:#94a3b8;">مستحق للمراجعة اليوم</div>
        <div style="font-size:1.6rem;font-weight:700;color:#34d399;font-family:var(--font-mono);">${dueIds.length}</div>
        <div style="font-size:0.78rem;color:#cbd5e1;">نظام التكرار المتباعد (SM-2)</div>
      </a>
    </section>

    <!-- Featured Exemplar Chain -->
    <section class="card" style="margin-bottom:1.45rem;border-color:var(--accent-border);background:linear-gradient(135deg, rgba(17,24,39,0.95), rgba(14,25,45,0.92));">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.8rem;">
        <div>
          <span class="badge badge-sky" style="margin-bottom:0.35rem;">⭐ النموذج الذهبي للترابط (Exemplar Path)</span>
          <h2 style="font-size:1.12rem;">سلسلة التوجيه الكاملة: من التخطيط حتى تمرير الحزمة</h2>
        </div>
        <a href="#/visual/dijkstra-sim" class="btn btn-sm btn-emerald">
          <i data-lucide="play" style="width:14px;height:14px;"></i>
          <span>جرّب محاكي Dijkstra التفاعلي</span>
        </a>
      </div>
      <p style="font-size:0.88rem;color:#cbd5e1;margin-bottom:0.9rem;">
        ابدأ بهذه السلسلة المتصلة لترى كيف يتحول مفهوم نظري (<span class="en" dir="ltr">Routing</span>) إلى بروتوكول عملي (<span class="en" dir="ltr">OSPF</span>) وخوارزمية رياضية (<span class="en" dir="ltr">Dijkstra</span>) وأخيراً إلى جدول فعلي داخل الراوتر (<span class="en" dir="ltr">Forwarding Table</span>):
      </p>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
        ${exemplarHtml}
      </div>
    </section>

    <!-- 7 Main Pillars -->
    <section style="margin-bottom:1.5rem;">
      <h2 style="font-size:1.08rem;margin-bottom:0.85rem;">أقسام منصة المعرفة</h2>
      <div class="grid-2">
        ${sections.map(s => `
          <a href="${s.href}" class="card-interactive">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;">
              <div style="display:flex;align-items:center;gap:0.55rem;">
                <span class="brand-mark" style="width:32px;height:32px;border-radius:8px;">
                  <i data-lucide="${s.icon}" style="width:16px;height:16px;"></i>
                </span>
                <h3 style="font-size:0.95rem;">${s.title}</h3>
              </div>
              <span class="badge">${s.badge}</span>
            </div>
            <p style="font-size:0.84rem;color:#94a3b8;line-height:1.75;margin-top:0.2rem;">${s.desc}</p>
          </a>
        `).join('')}
      </div>
    </section>

    <!-- Chapters Quick Progress + Recent/Weak -->
    <section class="grid-2">
      <div class="card" style="display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <h3 style="font-size:0.96rem;">تقدمك حسب الشباتر الرسمية</h3>
          <a href="#/roadmap" style="font-size:0.8rem;color:#38bdf8;font-weight:600;">عرض الخريطة ←</a>
        </div>
        ${CURRICULUM.map(ch => {
          const chIds = ch.topics.flatMap(t => t.conceptIds);
          const done = chIds.filter(id => st.understood?.[id]).length;
          const p = chIds.length ? Math.round((done / chIds.length) * 100) : 0;
          return `
            <div class="card-subtle" style="padding:0.75rem 0.9rem;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;">
                <strong style="font-size:0.86rem;color:#f1f5f9;">${ch.code} · ${escapeHtml(ch.title)}</strong>
                <span style="font-family:var(--font-mono);font-size:0.76rem;color:#7dd3fc;">${done}/${chIds.length} (${p}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${p}%;"></div></div>
            </div>`;
        }).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:1rem;">
        <div class="card" style="display:flex;flex-direction:column;gap:0.65rem;">
          <h3 style="font-size:0.96rem;">آخر ما قرأته</h3>
          ${recentHtml}
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:0.65rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <h3 style="font-size:0.96rem;">مفاهيم تحتاج مراجعة</h3>
            <a href="#/revision?tab=weak" style="font-size:0.8rem;color:#fb7185;font-weight:600;">كل القائمة ←</a>
          </div>
          ${weakHtml}
        </div>
      </div>
    </section>
  `;
}
