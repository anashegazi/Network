/**
 * Section E: Visual Learning (#/visuals and #/visual/:id)
 * 10 Interactive Educational SVG Diagrams + Step-by-Step Dijkstra Simulator
 */

import { DIAGRAM_LIST, getDiagram, mountDiagram } from '../diagrams/registry.js';
import { getConcept } from '../data/concepts.js';
import { escapeHtml, renderMath, initIcons } from '../utils/bidi.js';

export function renderVisualList(root) {
  let chFilter = 'all';

  function draw() {
    const filtered = DIAGRAM_LIST.filter(d => chFilter === 'all' || d.chapter === chFilter);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-emerald" style="margin-bottom:0.4rem;">Section E · Visual Learning</span>
          <h1 class="page-title">التعلّم البصري والرسومات التفاعلية (${DIAGRAM_LIST.length})</h1>
          <p class="page-desc">
            رسومات <span class="en" dir="ltr">SVG</span> تعليمية أصلية صُممت لتفهم بها الفكرة بعينك — كل عنصر داخل الرسمة قابل للنقر ليشرح لك وظيفته، بالإضافة إلى محاكي حي لخوارزمية <span class="en" dir="ltr">Dijkstra</span> خطوة بخطوة!
          </p>
        </div>
        <div class="chip-row">
          ${['all', 'Ch.1', 'Ch.2', 'Ch.3', 'Ch.4'].map(ch => `
            <button class="chip ${chFilter === ch ? 'active' : ''}" data-ch="${ch}">
              ${ch === 'all' ? 'كل الرسومات' : ch}
            </button>`).join('')}
        </div>
      </div>

      <div class="grid-2">
        ${filtered.map(d => `
          <a href="#/visual/${d.id}" class="card-interactive">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:0.4rem;">
                <span class="badge badge-emerald">${d.chapter}</span>
                ${d.id === 'dijkstra-sim' ? '<span class="badge badge-sky">⚡ محاكي خطوة بخطوة</span>' : '<span class="badge">قابل للنقر</span>'}
              </div>
              <span style="font-size:0.74rem;color:#64748b;font-family:var(--font-en);" dir="ltr">${escapeHtml(d.slideRef)}</span>
            </div>
            <h3 class="ltr-box" style="font-size:1rem;color:#fff;margin-top:0.2rem;">${escapeHtml(d.title)}</h3>
            <div style="font-size:0.86rem;color:#7dd3fc;font-weight:600;">${escapeHtml(d.arTitle)}</div>
            <p style="font-size:0.83rem;color:#94a3b8;line-height:1.75;">${escapeHtml(d.desc)}</p>
          </a>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-ch]').forEach(btn => {
      btn.addEventListener('click', () => { chFilter = btn.getAttribute('data-ch'); draw(); });
    });
    initIcons();
  }

  draw();
}

export function renderVisualDetail(root, diagramId) {
  const diag = getDiagram(diagramId);
  if (!diag) {
    root.innerHTML = `<div class="card" style="text-align:center;padding:2.5rem;"><h2>الرسم التوضيحي غير موجود</h2><a href="#/visuals" class="btn btn-primary" style="margin-top:1rem;">العودة للرسومات</a></div>`;
    return;
  }

  const linkedConcept = diag.conceptId ? getConcept(diag.conceptId) : null;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.45rem;">
          <span class="badge badge-emerald">${diag.chapter}</span>
          <span class="badge" style="font-family:var(--font-en);" dir="ltr">${escapeHtml(diag.slideRef)}</span>
        </div>
        <h1 class="page-title ltr-box">${escapeHtml(diag.title)}</h1>
        <div style="font-size:0.98rem;color:#bae6fd;font-weight:600;margin-bottom:0.35rem;">${escapeHtml(diag.arTitle)}</div>
        <p class="page-desc">${escapeHtml(diag.desc)}</p>
      </div>
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        ${linkedConcept ? `<a href="#/concept/${linkedConcept.id}" class="btn btn-primary btn-sm">افتح شرح المفهوم الكامل ←</a>` : ''}
        <a href="#/visuals" class="btn btn-sm">← كل الرسومات</a>
      </div>
    </div>

    <section class="card">
      <div id="visual-stage-mount"></div>
    </section>

    <section style="margin-top:1.35rem;">
      <div style="font-size:0.86rem;font-weight:700;color:#94a3b8;margin-bottom:0.65rem;">رسومات تفاعلية أخرى:</div>
      <div class="chip-row">
        ${DIAGRAM_LIST.map(d => `
          <a href="#/visual/${d.id}" class="chip ${d.id === diag.id ? 'active' : ''}">${escapeHtml(d.arTitle)}</a>
        `).join('')}
      </div>
    </section>
  `;

  mountDiagram(diag.id, root.querySelector('#visual-stage-mount'));
  renderMath(root);
  initIcons();
}
