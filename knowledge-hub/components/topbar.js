/**
 * Sticky Topbar with Dynamic Breadcrumbs, Mobile Menu Toggle,
 * Global Search Trigger (Ctrl+K) & Data Backup Button
 */

import { getConcept } from '../data/concepts.js';
import { getProtocol, PROTOCOL_COMPARISONS } from '../data/protocols.js';
import { getDiagram } from '../diagrams/registry.js';
import { searchKnowledgeHub } from '../utils/search.js';
import { escapeHtml } from '../utils/bidi.js';

function buildBreadcrumbs(route) {
  const crumbs = [{ label: 'الرئيسية', href: '#/' }];

  switch (route.name) {
    case 'dashboard':
      return [{ label: 'Dashboard · لوحة المعرفة', current: true }];
    case 'roadmap':
      crumbs.push({ label: 'خريطة التعلّم (Learning Roadmap)', current: true });
      break;
    case 'coverage':
      crumbs.push({ label: 'متتبع التغطية ومصفوفة السلايدات (Coverage Audit)', current: true });
      break;
    case 'concepts':
      crumbs.push({ label: 'مكتبة المفاهيم (Concept Library)', current: true });
      break;
    case 'concept': {
      const c = getConcept(route.param);
      crumbs.push({ label: 'مكتبة المفاهيم', href: '#/concepts' });
      crumbs.push({ label: c ? `${c.chapter} · ${c.title}` : 'مفهوم', current: true });
      break;
    }
    case 'protocols':
      crumbs.push({ label: 'موسوعة البروتوكولات', current: true });
      break;
    case 'protocol': {
      const p = getProtocol(route.param);
      crumbs.push({ label: 'موسوعة البروتوكولات', href: '#/protocols' });
      crumbs.push({ label: p ? p.name : 'بروتوكول', current: true });
      break;
    }
    case 'compare': {
      const cmp = PROTOCOL_COMPARISONS.find(x => x.id === route.param);
      crumbs.push({ label: 'موسوعة البروتوكولات', href: '#/protocols' });
      crumbs.push({ label: cmp ? cmp.title : 'مقارنة', current: true });
      break;
    }
    case 'connections':
    case 'graph':
      crumbs.push({ label: 'Knowledge Graph وترابط المفاهيم', current: true });
      break;
    case 'visuals':
      crumbs.push({ label: 'التعلّم البصري والرسومات', current: true });
      break;
    case 'visual': {
      const d = getDiagram(route.param);
      crumbs.push({ label: 'التعلّم البصري', href: '#/visuals' });
      crumbs.push({ label: d ? d.title : 'رسم تفاعلي', current: true });
      break;
    }
    case 'glossary':
      crumbs.push({ label: 'قاموس المصطلحات (Glossary)', current: true });
      break;
    case 'revision':
      crumbs.push({ label: 'مركز المراجعة (Revision Center)', current: true });
      break;
    default:
      crumbs.push({ label: 'الرئيسية', current: true });
  }
  return crumbs;
}

export function renderTopbar(route) {
  const topbar = document.getElementById('topbar');
  if (!topbar) return;

  const crumbs = buildBreadcrumbs(route);
  const crumbsHtml = crumbs.map((c, idx) => {
    const sep = idx > 0 ? '<span style="color:#475569;">/</span>' : '';
    if (c.current) {
      return `${sep}<span class="crumb-current">${escapeHtml(c.label)}</span>`;
    }
    return `${sep}<a href="${c.href}">${escapeHtml(c.label)}</a>`;
  }).join('');

  topbar.innerHTML = `
    <div class="topbar-right">
      <button id="open-sidebar-btn" class="icon-btn mobile-menu-btn" aria-label="فتح القائمة">
        <i data-lucide="menu" style="width:18px;height:18px;"></i>
      </button>
      <nav class="breadcrumbs" aria-label="المسار">${crumbsHtml}</nav>
    </div>
    <div class="topbar-actions">
      <button id="open-search-btn" class="search-trigger" title="بحث شامل (Ctrl+K)">
        <i data-lucide="search" style="width:15px;height:15px;"></i>
        <span class="search-trigger-label">بحث في كل المفاهيم والمصطلحات...</span>
        <span class="ltr-inline"><kbd class="kbd">Ctrl K</kbd></span>
      </button>
      <a href="#/connections?focus=dijkstra" class="icon-btn" title="فتح Knowledge Graph">
        <i data-lucide="git-fork" style="width:15px;height:15px;color:#38bdf8;"></i>
        <span class="search-trigger-label">Graph</span>
      </a>
    </div>
  `;
}

export function setupGlobalSearchModal(onNavigate) {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('global-search-input');
  const resultsEl = document.getElementById('global-search-results');
  if (!modal || !input || !resultsEl) return;

  function renderHits(query) {
    const hits = searchKnowledgeHub(query, 16);
    if (!hits.length) {
      resultsEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:#94a3b8;font-size:0.88rem;">لا توجد نتائج مطابقة لـ «${escapeHtml(query)}» — جرّب كلمة أخرى مثل <span class="en" dir="ltr">OSPF</span> أو <span class="en" dir="ltr">NAT</span> أو «توجيه».</div>`;
      return;
    }
    resultsEl.innerHTML = hits.map(h => `
      <a href="${h.href}" class="search-hit" data-search-hit>
        <div style="min-width:0;">
          <div style="font-size:0.88rem;font-weight:600;color:#f1f5f9;">${escapeHtml(h.title)}</div>
          <div style="font-size:0.77rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:460px;">${escapeHtml(h.subtitle)}</div>
        </div>
        <span class="badge ${h.badgeClass || ''}">${escapeHtml(h.kind)}</span>
      </a>
    `).join('');

    resultsEl.querySelectorAll('[data-search-hit]').forEach(a => {
      a.addEventListener('click', () => {
        closeSearch();
        if (onNavigate) onNavigate();
      });
    });
  }

  function openSearch() {
    modal.classList.remove('hidden');
    input.value = '';
    renderHits('');
    setTimeout(() => input.focus(), 20);
  }

  function closeSearch() {
    modal.classList.add('hidden');
  }

  input.addEventListener('input', () => renderHits(input.value));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openSearch();
      else closeSearch();
    } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeSearch();
    } else if (e.key === '/' && modal.classList.contains('hidden') && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  return { openSearch, closeSearch };
}
