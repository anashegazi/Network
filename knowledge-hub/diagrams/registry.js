/**
 * Unified Interactive Diagrams Registry & Click-to-Inspect Mount Engine
 */

import { ROUTING_DIAGRAMS } from './routingDiagrams.js';
import { CORE_DIAGRAMS } from './coreDiagrams.js';

export const DIAGRAM_LIST = [
  ...ROUTING_DIAGRAMS,
  ...CORE_DIAGRAMS
];

export const DIAGRAM_MAP = new Map(DIAGRAM_LIST.map(d => [d.id, d]));

export function getDiagram(id) {
  return DIAGRAM_MAP.get(id) || null;
}

/**
 * Renders any diagram (either customMount interactive simulator OR clickable SVG + Inspector)
 */
export function mountDiagram(diagramId, containerEl) {
  const diag = getDiagram(diagramId);
  if (!diag || !containerEl) return;

  if (typeof diag.customMount === 'function') {
    diag.customMount(containerEl);
    return;
  }

  const partKeys = Object.keys(diag.parts || {});
  const defaultKey = partKeys[0];

  containerEl.innerHTML = `
    <div class="diagram-frame">${diag.svg}</div>
    <div class="diagram-inspector" data-inspector></div>
  `;

  const inspector = containerEl.querySelector('[data-inspector]');
  function showPart(key) {
    const info = diag.parts[key];
    if (!info) return;
    inspector.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;">
        <strong style="color:#bae6fd;font-size:0.95rem;">🔍 ${info.title}</strong>
        ${info.link ? `<a href="${info.link}" class="link-pill">افتح الشرح الكامل ←</a>` : ''}
      </div>
      <p style="color:#e2e8f0;line-height:1.9;">${info.text}</p>
      <div style="margin-top:0.5rem;font-size:0.75rem;color:#94a3b8;">💡 اضغط على أي عنصر آخر داخل الرسمة لتبديل الشرح التفاعلي.</div>
    `;
  }

  containerEl.querySelectorAll('.diagram-clickable').forEach(node => {
    node.addEventListener('click', () => {
      const k = node.getAttribute('data-part');
      if (k && diag.parts[k]) showPart(k);
    });
  });

  if (defaultKey) showPart(defaultKey);
}
