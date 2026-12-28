/**
 * Section F: Bilingual Glossary (#/glossary)
 * Instant Arabic & English search over all networking terms with
 * Arabic Meaning, Simple Explanation, Practical Example, and Related Links.
 */

import { GLOSSARY } from '../data/glossary.js';
import { escapeHtml, formatRich, renderMath, initIcons } from '../utils/bidi.js';

function norm(s = '') {
  return String(s).toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '');
}

function relatedHref(rel) {
  if (!rel || typeof rel !== 'object') return '#/concepts';
  if (rel.type === 'protocol') return `#/protocol/${rel.id}`;
  if (rel.type === 'compare') return `#/compare/${rel.id}`;
  if (rel.type === 'visual') return `#/visual/${rel.id}`;
  return `#/concept/${rel.id}`;
}

export function renderGlossaryPage(root, query = {}) {
  let searchText = query.q || '';
  let chFilter = 'all';

  root.innerHTML = `
    <div class="page-header">
      <div>
        <span class="badge badge-sky" style="margin-bottom:0.4rem;">Section F · Bilingual Glossary</span>
        <h1 class="page-title">قاموس المصطلحات (<span class="en" dir="ltr">${GLOSSARY.length}</span> مصطلحاً)</h1>
        <p class="page-desc">
          ليس مجرد ترجمة حرفية! ابحث فوراً بالإنجليزية أو العربية (جرّب: <span class="en" dir="ltr">Next Hop</span> أو «قفزة» أو <span class="en" dir="ltr">TCAM</span> أو «ازدحام») لتفهم المصطلح مع مثال حقيقي.
        </p>
      </div>
    </div>

    <div class="card" style="margin-bottom:1.25rem;display:flex;flex-direction:column;gap:0.8rem;">
      <input id="glossary-search" class="input-field" type="text" value="${escapeHtml(searchText)}" placeholder="ابحث فوراً بالعربي أو الإنجليزي... (Next Hop, قفزة, CIDR, HOL, AS-PATH, RTT, Handshake)" />
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
        <div id="glossary-chips" class="chip-row">
          ${['all', 'Ch.1', 'Ch.2', 'Ch.3', 'Ch.4'].map(ch => `
            <button class="chip ${chFilter === ch ? 'active' : ''}" data-ch="${ch}">
              ${ch === 'all' ? 'الكل' : ch}
            </button>`).join('')}
        </div>
        <span style="font-size:0.8rem;color:#94a3b8;">النتائج: <strong id="glossary-count" style="color:#fff;font-family:var(--font-mono);">${GLOSSARY.length}</strong> مصطلح</span>
      </div>
    </div>

    <div id="glossary-results"></div>
  `;

  const inputEl = root.querySelector('#glossary-search');
  const chipsWrap = root.querySelector('#glossary-chips');
  const countEl = root.querySelector('#glossary-count');
  const resultsEl = root.querySelector('#glossary-results');

  function renderResults() {
    const q = norm(searchText).trim();
    const filtered = GLOSSARY.filter(g => {
      if (chFilter !== 'all' && g.chapter !== chFilter) return false;
      if (!q) return true;
      const relStr = (g.related || []).map(r => typeof r === 'string' ? r : `${r.label || ''} ${r.id || ''}`).join(' ');
      const hay = norm(`${g.term} ${g.ar} ${g.explanation} ${g.example} ${relStr}`);
      return hay.includes(q);
    });

    if (countEl) countEl.textContent = String(filtered.length);

    chipsWrap?.querySelectorAll('[data-ch]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-ch') === chFilter);
    });

    if (!filtered.length) {
      resultsEl.innerHTML = `
        <div class="card" style="text-align:center;padding:2.5rem;color:#94a3b8;">
          لا توجد مصطلحات مطابقة لـ «${escapeHtml(searchText)}».
        </div>`;
      return;
    }

    resultsEl.innerHTML = `
      <div class="grid-2">
        ${filtered.map(g => {
          const relHtml = (g.related || []).map(r => {
            if (typeof r === 'string') {
              return `<span class="badge">${escapeHtml(r)}</span>`;
            }
            return `<a href="${relatedHref(r)}" class="link-pill" style="font-size:0.74rem;padding:0.2rem 0.55rem;">${escapeHtml(r.label)} ←</a>`;
          }).join('');

          return `
            <article class="card" style="display:flex;flex-direction:column;gap:0.55rem;">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
                <div>
                  <h3 class="ltr-box" style="font-size:1.02rem;color:#fff;">${escapeHtml(g.term)}</h3>
                  <div style="font-size:0.86rem;color:#7dd3fc;font-weight:600;">المعنى: ${escapeHtml(g.ar)}</div>
                </div>
                <span class="badge">${g.chapter}</span>
              </div>

              <p style="font-size:0.87rem;color:#cbd5e1;line-height:1.85;">${formatRich(g.explanation)}</p>

              <div class="card-subtle" style="background:var(--bg-code);padding:0.65rem 0.8rem;font-size:0.82rem;color:#e2e8f0;line-height:1.75;">
                <strong style="color:#fde68a;">مثال:</strong> ${formatRich(g.example)}
              </div>

              ${relHtml ? `
                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-top:auto;padding-top:0.35rem;">
                  <span style="font-size:0.74rem;color:#94a3b8;">مرتبط بـ:</span>
                  ${relHtml}
                </div>` : ''}
            </article>`;
        }).join('')}
      </div>
    `;

    renderMath(resultsEl);
    initIcons();
  }

  inputEl?.addEventListener('input', (e) => {
    searchText = e.target.value;
    renderResults();
  });

  chipsWrap?.querySelectorAll('[data-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      chFilter = btn.getAttribute('data-ch');
      renderResults();
    });
  });

  renderResults();
}
