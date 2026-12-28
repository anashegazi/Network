/**
 * Interactive Knowledge Graph Widget
 * Click any concept node (e.g. Dijkstra) to highlight its entire neighborhood
 * and display explicit typed relationships:
 *  - موجودة في Link-State Routing
 *  - يستخدمها OSPF
 *  - تحسب Shortest Path Tree
 *  - ناتجها يُستخدم في بناء Forwarding Table
 */

import { KG_GROUPS, KG_NODES, KG_EDGES } from '../data/graph.js';

const NODE_BY_ID = new Map(KG_NODES.map(n => [n.id, n]));

export function mountKnowledgeGraph(containerEl, initialFocusId = 'dijkstra') {
  if (!containerEl) return;

  let selectedId = NODE_BY_ID.has(initialFocusId) ? initialFocusId : 'dijkstra';
  let activeGroup = 'all';

  function getConnectedInfo(nodeId) {
    const relatedEdges = KG_EDGES.filter(e => e.from === nodeId || e.to === nodeId);
    const neighborIds = new Set([nodeId]);
    relatedEdges.forEach(e => {
      neighborIds.add(e.from);
      neighborIds.add(e.to);
    });
    return { relatedEdges, neighborIds };
  }

  function render() {
    const node = NODE_BY_ID.get(selectedId) || KG_NODES[0];
    const { relatedEdges, neighborIds } = getConnectedInfo(node.id);

    const groupChips = [
      { id: 'all', label: 'كل الشبكة (25 عقدة)' },
      ...Object.entries(KG_GROUPS).map(([k, v]) => ({ id: k, label: v.ar }))
    ];

    const edgesSvg = KG_EDGES.map(e => {
      const a = NODE_BY_ID.get(e.from);
      const b = NODE_BY_ID.get(e.to);
      if (!a || !b) return '';
      const isDirect = e.from === node.id || e.to === node.id;
      const inGroup = activeGroup === 'all' || a.group === activeGroup || b.group === activeGroup;
      const cls = isDirect ? 'kg-edge highlighted' : (inGroup ? 'kg-edge' : 'kg-edge dimmed');
      return `<line class="${cls}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${isDirect ? '#38bdf8' : '#334155'}" stroke-width="${isDirect ? 2.4 : 1.3}" opacity="${isDirect ? 1 : 0.6}"/>`;
    }).join('');

    const nodesSvg = KG_NODES.map(n => {
      const g = KG_GROUPS[n.group];
      const isSelected = n.id === node.id;
      const isNeighbor = neighborIds.has(n.id);
      const inGroup = activeGroup === 'all' || n.group === activeGroup;
      const dimmed = (!isNeighbor && activeGroup === 'all' && selectedId) ? false : (!inGroup && !isSelected);
      const stroke = isSelected ? '#ffffff' : (isNeighbor ? g.color : '#334155');
      const sw = isSelected ? 2.6 : (isNeighbor ? 1.8 : 1.1);
      const w = 136;
      const h = 42;
      return `
        <g class="kg-node ${dimmed ? 'dimmed' : ''}" data-node="${n.id}" transform="translate(${n.x - w / 2}, ${n.y - h / 2})">
          <rect width="${w}" height="${h}" rx="9" fill="${isSelected ? '#0284c7' : g.bg}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${w / 2}" y="18" fill="#ffffff" font-size="10.2" font-weight="700" font-family="Inter, sans-serif" text-anchor="middle">${n.label}</text>
          <text x="${w / 2}" y="33" fill="${isSelected ? '#e0f2fe' : '#cbd5e1'}" font-size="9.2" font-family="IBM Plex Sans Arabic, sans-serif" text-anchor="middle">${n.ar}</text>
        </g>`;
    }).join('');

    // Build human-readable typed relations list for the Inspector!
    const relItems = relatedEdges.map(e => {
      const isOutgoing = e.from === node.id;
      const other = NODE_BY_ID.get(isOutgoing ? e.to : e.from);
      const dirBadge = isOutgoing
        ? `<span class="badge badge-sky">${e.label}</span>`
        : `<span class="badge badge-violet">${other.label} ← ${e.label}</span>`;
      return `
        <div class="card-subtle" style="padding:0.72rem 0.85rem;display:flex;flex-direction:column;gap:0.35rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            ${dirBadge}
            <button class="link-pill" data-focus="${other.id}" style="cursor:pointer;">${other.label} (${other.ar})</button>
          </div>
          <p style="font-size:0.84rem;color:#cbd5e1;line-height:1.8;">${e.detail}</p>
        </div>`;
    }).join('');

    // Extra chain highlight when Dijkstra is selected (explicitly surfacing the 4-link path!)
    const dijkstraChainNote = node.id === 'dijkstra' ? `
      <div class="callout-remember" style="padding:0.75rem 0.9rem;font-size:0.84rem;">
        <strong>سلسلة الفهم الكاملة لـ Dijkstra:</strong><br/>
        • موجودة في <strong>Link-State Routing</strong> · يستخدمها <strong>OSPF</strong> · تحسب <strong>Shortest Path Tree</strong> · وناتجها يُستخدم مباشرة في بناء <strong>Forwarding Table</strong>!
      </div>` : '';

    const gInfo = KG_GROUPS[node.group];

    containerEl.innerHTML = `
      <div class="chip-row" style="margin-bottom:0.85rem;justify-content:space-between;">
        <div class="chip-row">
          ${groupChips.map(c => `<button class="chip ${activeGroup === c.id ? 'active' : ''}" data-group="${c.id}">${c.label}</button>`).join('')}
        </div>
        <div class="chip-row">
          <button class="chip ${selectedId === 'dijkstra' ? 'active' : ''}" data-focus="dijkstra">⭐ ركّز على Dijkstra</button>
          <button class="chip ${selectedId === 'bgp' ? 'active' : ''}" data-focus="bgp">BGP</button>
          <button class="chip ${selectedId === 'forwarding-table' ? 'active' : ''}" data-focus="forwarding-table">Forwarding Table</button>
        </div>
      </div>

      <div class="kg-grid">
        <div class="diagram-frame">
          <svg viewBox="20 15 855 680" width="855">
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        </div>

        <aside class="card" style="display:flex;flex-direction:column;gap:0.85rem;position:sticky;top:76px;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.6rem;">
            <div>
              <span class="badge" style="border-color:${gInfo.color};color:${gInfo.color};margin-bottom:0.35rem;">${gInfo.ar}</span>
              <h3 style="font-size:1.15rem;margin-top:0.2rem;" class="ltr-box">${node.label}</h3>
              <div style="font-size:0.88rem;color:#94a3b8;">${node.ar}</div>
            </div>
            <a href="${node.link}" class="btn btn-primary btn-sm">افتح الشرح ←</a>
          </div>

          <p style="font-size:0.88rem;color:#e2e8f0;line-height:1.85;">${node.summary}</p>
          ${dijkstraChainNote}

          <div style="font-size:0.82rem;font-weight:700;color:#bae6fd;margin-top:0.2rem;">العلاقات المباشرة (${relatedEdges.length} روابط):</div>
          <div style="display:flex;flex-direction:column;gap:0.55rem;max-height:420px;overflow-y:auto;" class="custom-scroll">
            ${relItems || '<p class="text-muted">لا توجد روابط إضافية.</p>'}
          </div>
        </aside>
      </div>
    `;

    containerEl.querySelectorAll('[data-node]').forEach(el => {
      el.addEventListener('click', () => {
        selectedId = el.getAttribute('data-node');
        render();
      });
    });
    containerEl.querySelectorAll('[data-focus]').forEach(el => {
      el.addEventListener('click', () => {
        selectedId = el.getAttribute('data-focus');
        render();
      });
    });
    containerEl.querySelectorAll('[data-group]').forEach(el => {
      el.addEventListener('click', () => {
        activeGroup = el.getAttribute('data-group');
        render();
      });
    });
  }

  render();
}
