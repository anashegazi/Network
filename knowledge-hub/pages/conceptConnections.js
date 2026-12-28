/**
 * Section D: Concept Connections & Interactive Knowledge Graph (#/connections, #/graph)
 * 1) Interactive Knowledge Graph (click any node like Dijkstra to inspect all typed links)
 * 2) Concept Hierarchy Tree (clickable interactive tree matching Routing → Intra/Inter-AS → ...)
 * 3) "How Concepts Connect" deep Q&As
 */

import { CONCEPT_TREE, HOW_CONCEPTS_CONNECT } from '../data/graph.js';
import { mountKnowledgeGraph } from '../components/knowledgeGraphWidget.js';
import { escapeHtml, formatRich, renderMath, initIcons } from '../utils/bidi.js';

function renderTreeNodes(nodes, isRoot = false) {
  return `
    <ul class="${isRoot ? 'tree-root' : 'tree-list'}">
      ${nodes.map(node => `
        <li class="tree-item">
          <a href="${node.link}" class="tree-node-btn">
            <span class="en" dir="ltr" style="color:#7dd3fc;">${escapeHtml(node.label)}</span>
            <span style="font-size:0.78rem;color:#94a3b8;font-weight:500;">— ${escapeHtml(node.ar)}</span>
          </a>
          ${node.children && node.children.length ? renderTreeNodes(node.children, false) : ''}
        </li>
      `).join('')}
    </ul>
  `;
}

export function renderConnectionsPage(root, query = {}) {
  const focusNode = query.focus || 'dijkstra';
  const focusQa = query.qa || null;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <span class="badge badge-sky" style="margin-bottom:0.4rem;">Section D · Knowledge Graph & Concept Connections</span>
        <h1 class="page-title">خريطة المعرفة (<span class="en" dir="ltr">Knowledge Graph</span>) وترابط المفاهيم</h1>
        <p class="page-desc">
          هذا القسم يحل مشكلة «تفرّق المعلومات في الذهن»: اضغط على أي عقدة في الـ <span class="en" dir="ltr">Knowledge Graph</span> (جرّب الضغط على <span class="en" dir="ltr">Dijkstra</span> أو <span class="en" dir="ltr">BGP</span>) لترى فوراً كيف ترتبط بباقي المادة، أو استعرض شجرة الترابط وأسئلة «كيف يرتبطان؟».
        </p>
      </div>
    </div>

    <!-- 1. Interactive Knowledge Graph -->
    <section style="margin-bottom:1.75rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
        <h2 style="font-size:1.1rem;">1. خريطة المعرفة التفاعلية (<span class="en" dir="ltr">Interactive Knowledge Graph</span>)</h2>
        <span class="badge badge-emerald">اضغط على أي عقدة لاستعراض علاقاتها</span>
      </div>
      <div id="kg-mount"></div>
    </section>

    <!-- 2. Expandable / Clickable Concept Hierarchy Tree -->
    <section class="card" style="margin-bottom:1.75rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;padding-bottom:0.65rem;border-bottom:1px solid var(--border-subtle);">
        <div>
          <h2 style="font-size:1.08rem;">2. الشجرة الهرمية للمفاهيم (<span class="en" dir="ltr">Concept Map Tree</span>)</h2>
          <p style="font-size:0.83rem;color:#94a3b8;">اضغط على أي فرع في الشجرة للانتقال مباشرةً لصفحة شرحه الكاملة.</p>
        </div>
        <span class="badge">ترابط كامل للمنهج</span>
      </div>
      <div style="overflow-x:auto;">
        ${renderTreeNodes(CONCEPT_TREE, true)}
      </div>
    </section>

    <!-- 3. How Concepts Connect Q&As -->
    <section>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
        <div>
          <h2 style="font-size:1.1rem;">3. كيف تتصل المفاهيم ببعضها؟ (<span class="en" dir="ltr">How Concepts Connect</span>)</h2>
          <p style="font-size:0.84rem;color:#94a3b8;">إجابات عميقة ومبسطة على أهم أسئلة الربط بين موضوعات الشبكات.</p>
        </div>
        <span class="badge badge-sky">${HOW_CONCEPTS_CONNECT.length} أسئلة ربط محورية</span>
      </div>

      <div style="display:flex;flex-direction:column;gap:0.9rem;">
        ${HOW_CONCEPTS_CONNECT.map(item => {
          const isTarget = focusQa === item.id;
          return `
            <article id="${item.id}" class="card" style="${isTarget ? 'border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-border);' : ''}">
              <div class="ltr-box" style="font-size:0.84rem;color:#7dd3fc;font-weight:600;margin-bottom:0.2rem;">${escapeHtml(item.question)}</div>
              <h3 style="font-size:1.02rem;color:#fff;margin-bottom:0.6rem;">${escapeHtml(item.arQuestion)}</h3>
              <div class="concept-prose" style="margin-bottom:0.8rem;">${formatRich(item.answer)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
                ${(item.links || []).map(l => `<a href="${l.href}" class="link-pill">${escapeHtml(l.label)} ←</a>`).join('')}
              </div>
            </article>`;
        }).join('')}
      </div>
    </section>
  `;

  mountKnowledgeGraph(root.querySelector('#kg-mount'), focusNode);
  renderMath(root);
  initIcons();

  if (focusQa) {
    const el = root.querySelector(`#${CSS.escape(focusQa)}`);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  }
}
