/**
 * Section C: Protocol Encyclopedia (#/protocols, #/protocol/:id, #/compare/:id)
 * 14 Complete 13-Field Protocol Pages + 6 Deep Protocol Comparisons explaining WHY they differ.
 */

import { PROTOCOLS, PROTOCOL_COMPARISONS, getProtocol } from '../data/protocols.js';
import { getConcept } from '../data/concepts.js';
import { isBookmarked, toggleBookmark, recordVisit } from '../utils/storage.js';
import { escapeHtml, formatRich, scopeBadge, renderMath, initIcons, showToast } from '../utils/bidi.js';

export function renderProtocolList(root) {
  let chFilter = 'all';

  function draw() {
    const filtered = PROTOCOLS.filter(p => chFilter === 'all' || p.chapter === chFilter);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-violet" style="margin-bottom:0.4rem;">Section C · Protocol Encyclopedia</span>
          <h1 class="page-title">موسوعة البروتوكولات والمقارنات العميقة</h1>
          <p class="page-desc">
            بطاقة مرجعية كاملة لكل بروتوكول في المنهج بـ 13 خانة قياسية (الاسم الكامل، الطبقة، العلاقة بـ TCP/UDP/IP، البورت، الخوارزمية، المميزات، العيوب، وأمثلة عملية)، متبوعة بـ 6 مقارنات عميقة تشرح <strong>سبب الاختلاف</strong> وليس مجرد جداول كلمات.
          </p>
        </div>
      </div>

      <!-- 6 Deep Comparisons First for Quick Access -->
      <section style="margin-bottom:1.75rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;flex-wrap:wrap;gap:0.5rem;">
          <h2 style="font-size:1.1rem;">مقارنات البروتوكولات والمفاهيم المتشابهة (${PROTOCOL_COMPARISONS.length})</h2>
          <span class="badge badge-amber">تشرح سبب الاختلاف بعمق</span>
        </div>
        <div class="grid-3">
          ${PROTOCOL_COMPARISONS.map(cmp => `
            <a href="#/compare/${cmp.id}" class="card-interactive">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
                <span class="badge badge-amber">مقارنة</span>
                <span class="badge">${cmp.chapter}</span>
              </div>
              <h3 class="ltr-box" style="font-size:0.98rem;color:#fff;margin-top:0.2rem;">${escapeHtml(cmp.title)}</h3>
              <div style="font-size:0.82rem;color:#94a3b8;line-height:1.65;">${escapeHtml(cmp.arTitle)}</div>
            </a>
          `).join('')}
        </div>
      </section>

      <!-- 14 Protocol Cards -->
      <section>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.65rem;margin-bottom:0.9rem;">
          <h2 style="font-size:1.1rem;">دليل البروتوكولات (${filtered.length})</h2>
          <div class="chip-row">
            ${['all', 'Ch.2', 'Ch.3', 'Ch.4'].map(ch => `
              <button class="chip ${chFilter === ch ? 'active' : ''}" data-ch="${ch}">
                ${ch === 'all' ? 'كل البروتوكولات' : ch}
              </button>`).join('')}
          </div>
        </div>

        <div class="grid-2">
          ${filtered.map(p => {
            const saved = isBookmarked(`protocol:${p.id}`);
            return `
              <a href="#/protocol/${p.id}" class="card-interactive">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <span class="badge badge-violet" style="font-family:var(--font-mono);font-size:0.8rem;">${escapeHtml(p.name)}</span>
                    <span class="badge">${p.chapter}</span>
                    ${saved ? '<span class="badge badge-amber">🔖</span>' : ''}
                  </div>
                  <span style="font-size:0.74rem;color:#94a3b8;">${escapeHtml(p.port)}</span>
                </div>
                <div class="ltr-box" style="font-size:0.9rem;font-weight:700;color:#e2e8f0;">${escapeHtml(p.fullName)}</div>
                <div style="font-size:0.8rem;color:#7dd3fc;">${escapeHtml(p.layer)}</div>
                <p style="font-size:0.83rem;color:#94a3b8;line-height:1.7;">${formatRich(p.definition)}</p>
              </a>`;
          }).join('')}
        </div>
      </section>
    `;

    root.querySelectorAll('[data-ch]').forEach(btn => {
      btn.addEventListener('click', () => { chFilter = btn.getAttribute('data-ch'); draw(); });
    });
    renderMath(root);
    initIcons();
  }

  draw();
}

export function renderProtocolDetail(root, protocolId) {
  const p = getProtocol(protocolId);
  if (!p) {
    root.innerHTML = `<div class="card" style="text-align:center;padding:2.5rem;"><h2>البروتوكول غير موجود</h2><a href="#/protocols" class="btn btn-primary" style="margin-top:1rem;">العودة للموسوعة</a></div>`;
    return;
  }

  recordVisit('protocol', p.id, `${p.name} — ${p.fullName}`);

  function draw() {
    const saved = isBookmarked(`protocol:${p.id}`);

    const relatedProtosHtml = (p.relatedProtocols || []).map(rid => {
      const rp = getProtocol(rid);
      if (!rp) return '';
      return `<a href="#/protocol/${rp.id}" class="link-pill"><span class="en" dir="ltr">${escapeHtml(rp.name)}</span></a>`;
    }).join('');

    const relatedConceptsHtml = (p.relatedConcepts || []).map(cid => {
      const rc = getConcept(cid);
      if (!rc) return '';
      return `<a href="#/concept/${rc.id}" class="link-pill">${escapeHtml(rc.title)} (${escapeHtml(rc.arTitle)})</a>`;
    }).join('');

    const matchingComparisons = PROTOCOL_COMPARISONS.filter(c => (c.relatedIds || []).includes(p.id));

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.45rem;">
            <span class="badge badge-violet">${escapeHtml(p.name)}</span>
            <span class="badge">${p.chapter}</span>
            ${scopeBadge(p.scope)}
            <span class="badge" style="font-family:var(--font-en);" dir="ltr">${escapeHtml(p.slideRef)}</span>
          </div>
          <h1 class="page-title ltr-box">${escapeHtml(p.name)} — ${escapeHtml(p.fullName)}</h1>
          <p class="page-desc">${formatRich(p.definition)}</p>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button id="btn-proto-bookmark" class="btn btn-sm ${saved ? 'btn-amber' : ''}">
            <i data-lucide="bookmark" style="width:15px;height:15px;"></i>
            <span>${saved ? 'محفوظ ★' : 'حفظ البروتوكول'}</span>
          </button>
          <a href="#/protocols" class="btn btn-sm">← كل البروتوكولات</a>
        </div>
      </div>

      <!-- Technical Identity Grid (Fields: Full Name, Layer, TCP/UDP/IP, Port, Routing Algorithm) -->
      <section class="grid-2" style="margin-bottom:1.15rem;">
        <div class="card-subtle">
          <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:0.2rem;">الاسم الكامل (Full Name)</div>
          <div class="ltr-box" style="font-weight:700;color:#fff;">${escapeHtml(p.fullName)}</div>
        </div>
        <div class="card-subtle">
          <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:0.2rem;">الطبقة (Layer)</div>
          <div style="font-weight:600;color:#bae6fd;">${escapeHtml(p.layer)}</div>
        </div>
        <div class="card-subtle">
          <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:0.2rem;">العلاقة مع TCP / UDP / IP</div>
          <div style="color:#e2e8f0;font-size:0.88rem;">${formatRich(p.transportRel)}</div>
        </div>
        <div class="card-subtle">
          <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:0.2rem;">رقم المنفذ (Port Number)</div>
          <div style="color:#fde68a;font-weight:600;font-size:0.88rem;">${escapeHtml(p.port)}</div>
        </div>
        <div class="card-subtle" style="grid-column:1 / -1;">
          <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:0.2rem;">خوارزمية التوجيه / الآلية الأساسية (Routing Algorithm)</div>
          <div style="color:#a7f3d0;font-weight:600;font-size:0.9rem;">${formatRich(p.routingAlgorithm)}</div>
        </div>
      </section>

      <article class="concept-article">
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">الهدف منه (Purpose) وأين يعمل (Where It Works)</h2>
            <span class="concept-section-en">Purpose & Scope</span>
          </div>
          <div class="concept-prose">
            <p style="margin-bottom:0.65rem;"><strong>الهدف:</strong> ${formatRich(p.purpose)}</p>
            <p><strong>مكان العمل:</strong> ${formatRich(p.whereItWorks)}</p>
          </div>
        </section>

        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">كيف يعمل البروتوكول؟</h2>
            <span class="concept-section-en">How It Works</span>
          </div>
          <div class="concept-prose">${formatRich(p.howItWorks)}</div>
        </section>

        <div class="grid-2">
          <section class="concept-section">
            <div class="concept-section-head">
              <h2 class="concept-section-title" style="color:#a7f3d0;">المميزات</h2>
              <span class="concept-section-en">Advantages</span>
            </div>
            <div class="concept-prose">
              <ul>${(p.advantages || []).map(a => `<li>${formatRich(a)}</li>`).join('')}</ul>
            </div>
          </section>

          <section class="concept-section">
            <div class="concept-section-head">
              <h2 class="concept-section-title" style="color:#fecdd3;">القيود والعيوب</h2>
              <span class="concept-section-en">Limitations</span>
            </div>
            <div class="concept-prose">
              <ul>${(p.limitations || []).map(l => `<li>${formatRich(l)}</li>`).join('')}</ul>
            </div>
          </section>
        </div>

        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">أمثلة عملية من الواقع والمنهج</h2>
            <span class="concept-section-en">Practical Examples</span>
          </div>
          <div class="concept-prose card-subtle" style="background:var(--bg-code);">${formatRich(p.practicalExamples)}</div>
        </section>

        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">البروتوكولات والمفاهيم المرتبطة</h2>
            <span class="concept-section-en">Related Protocols & Concepts</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
              <span style="font-size:0.8rem;color:#94a3b8;font-weight:600;">بروتوكولات:</span>
              ${relatedProtosHtml}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
              <span style="font-size:0.8rem;color:#94a3b8;font-weight:600;">مفاهيم شارحة:</span>
              ${relatedConceptsHtml}
            </div>
            ${matchingComparisons.length ? `
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
                <span style="font-size:0.8rem;color:#fde68a;font-weight:600;">مقارنات عميقة:</span>
                ${matchingComparisons.map(mc => `<a href="#/compare/${mc.id}" class="link-pill" style="border-color:var(--amber-border);color:#fde68a;">⚖️ ${escapeHtml(mc.title)}</a>`).join('')}
              </div>` : ''}
          </div>
        </section>
      </article>
    `;

    root.querySelector('#btn-proto-bookmark')?.addEventListener('click', () => {
      const v = toggleBookmark(`protocol:${p.id}`);
      showToast(v ? '🔖 تم حفظ البروتوكول' : 'تمت إزالته من المفضلة');
      draw();
    });
    renderMath(root);
    initIcons();
  }

  draw();
}

export function renderComparisonDetail(root, compareId) {
  const cmp = PROTOCOL_COMPARISONS.find(c => c.id === compareId);
  if (!cmp) {
    root.innerHTML = `<div class="card" style="text-align:center;padding:2.5rem;"><h2>المقارنة غير موجودة</h2><a href="#/protocols" class="btn btn-primary" style="margin-top:1rem;">العودة للموسوعة</a></div>`;
    return;
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.45rem;">
          <span class="badge badge-amber">مقارنة عميقة</span>
          <span class="badge">${cmp.chapter}</span>
          <span class="badge" style="font-family:var(--font-en);" dir="ltr">${escapeHtml(cmp.slideRef)}</span>
        </div>
        <h1 class="page-title ltr-box">${escapeHtml(cmp.title)}</h1>
        <p class="page-desc">${escapeHtml(cmp.arTitle)}</p>
      </div>
      <a href="#/protocols" class="btn btn-sm">← كل البروتوكولات والمقارنات</a>
    </div>

    <section class="card" style="margin-bottom:1.25rem;border-color:var(--amber-border);background:linear-gradient(135deg, rgba(245,158,11,0.08), rgba(17,24,39,0.95));">
      <h2 style="font-size:1.02rem;color:#fde68a;margin-bottom:0.55rem;">💡 لماذا يختلفان أصلاً؟ (سبب وجود كل منهما)</h2>
      <div class="concept-prose">${formatRich(cmp.whyTheyDiffer)}</div>
    </section>

    <section class="doc-table-wrap" style="margin-bottom:1.35rem;">
      <table class="doc-table">
        <thead>
          <tr>${cmp.columns.map(col => `<th>${escapeHtml(col)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${cmp.rows.map(row => `
            <tr>
              ${row.map((cell, idx) => `<td ${idx === 0 ? 'style="font-weight:700;color:#fff;white-space:nowrap;"' : ''}>${formatRich(cell)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>

    <section class="card">
      <div style="font-size:0.86rem;font-weight:700;color:#bae6fd;margin-bottom:0.65rem;">انتقل لشرح البروتوكولات المذكورة:</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
        ${(cmp.relatedIds || []).map(pid => {
          const pr = getProtocol(pid);
          return pr ? `<a href="#/protocol/${pr.id}" class="link-pill"><span class="en" dir="ltr">${escapeHtml(pr.name)}</span> (${escapeHtml(pr.fullName)})</a>` : '';
        }).join('')}
      </div>
    </section>
  `;

  renderMath(root);
  initIcons();
}
