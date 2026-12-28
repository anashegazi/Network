/**
 * Collapsible Documentation Sidebar Component
 * Renders brand header, grouped navigation links, mastery progress bar,
 * and quick links for Backup/Export and the legacy Exam Bank.
 */

import { CONCEPTS } from '../data/concepts.js';
import { PROTOCOLS, PROTOCOL_COMPARISONS } from '../data/protocols.js';
import { GLOSSARY } from '../data/glossary.js';
import { DIAGRAM_LIST } from '../diagrams/registry.js';
import { getState, getDueConcepts } from '../utils/storage.js';

const ALL_CONCEPT_IDS = CONCEPTS.map(c => c.id);

export function renderSidebar(route) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const st = getState();
  const understoodCount = Object.keys(st.understood || {}).filter(id => ALL_CONCEPT_IDS.includes(id)).length;
  const totalConcepts = CONCEPTS.length;
  const pct = totalConcepts ? Math.round((understoodCount / totalConcepts) * 100) : 0;
  const bookmarksCount = Object.keys(st.bookmarks || {}).length;
  const dueCount = getDueConcepts(ALL_CONCEPT_IDS).length;

  const isActive = (names) => names.includes(route.name) ? 'active' : '';

  sidebar.innerHTML = `
    <div class="sidebar-brand">
      <a href="#/" class="brand-link">
        <div class="brand-mark">
          <i data-lucide="network" style="width:18px;height:18px;"></i>
        </div>
        <div style="min-width:0;">
          <div class="brand-title">Knowledge Hub</div>
          <div class="brand-sub">Computer Networks · CCE4126</div>
        </div>
      </a>
      <button id="close-sidebar-btn" class="icon-btn mobile-menu-btn" aria-label="إغلاق القائمة" style="height:32px;padding:0 0.45rem;">
        <i data-lucide="x" style="width:16px;height:16px;"></i>
      </button>
    </div>

    <div class="sidebar-scroll custom-scroll">
      <div>
        <div class="nav-group-label">الأساس والخريطة</div>
        <nav class="nav-list">
          <a href="#/" class="nav-item ${isActive(['dashboard'])}">
            <span class="nav-item-main"><i data-lucide="layout-dashboard" style="width:16px;height:16px;"></i><span>الرئيسية (Dashboard)</span></span>
          </a>
          <a href="#/roadmap" class="nav-item ${isActive(['roadmap'])}">
            <span class="nav-item-main"><i data-lucide="map" style="width:16px;height:16px;"></i><span>خريطة التعلّم (Roadmap)</span></span>
            <span class="nav-badge">4 Ch</span>
          </a>
          <a href="#/coverage" class="nav-item ${isActive(['coverage'])}">
            <span class="nav-item-main"><i data-lucide="clipboard-check" style="width:16px;height:16px;"></i><span>تغطية المنهج (Coverage)</span></span>
            <span class="nav-badge" style="background:rgba(52,211,153,0.18);color:#6ee7b7;">100%</span>
          </a>
        </nav>
      </div>

      <div>
        <div class="nav-group-label">المعرفة والترابط</div>
        <nav class="nav-list">
          <a href="#/concepts" class="nav-item ${isActive(['concepts', 'concept'])}">
            <span class="nav-item-main"><i data-lucide="book-open" style="width:16px;height:16px;"></i><span>مكتبة المفاهيم</span></span>
            <span class="nav-badge">${totalConcepts}</span>
          </a>
          <a href="#/protocols" class="nav-item ${isActive(['protocols', 'protocol', 'compare'])}">
            <span class="nav-item-main"><i data-lucide="layers" style="width:16px;height:16px;"></i><span>موسوعة البروتوكولات</span></span>
            <span class="nav-badge">${PROTOCOLS.length}+${PROTOCOL_COMPARISONS.length}</span>
          </a>
          <a href="#/connections" class="nav-item ${isActive(['connections', 'graph'])}">
            <span class="nav-item-main"><i data-lucide="git-fork" style="width:16px;height:16px;"></i><span>Knowledge Graph والروابط</span></span>
            <span class="nav-badge" style="color:#7dd3fc;">Graph</span>
          </a>
          <a href="#/visuals" class="nav-item ${isActive(['visuals', 'visual'])}">
            <span class="nav-item-main"><i data-lucide="sparkles" style="width:16px;height:16px;"></i><span>التعلّم البصري والرسومات</span></span>
            <span class="nav-badge">${DIAGRAM_LIST.length}</span>
          </a>
          <a href="#/glossary" class="nav-item ${isActive(['glossary'])}">
            <span class="nav-item-main"><i data-lucide="book-a" style="width:16px;height:16px;"></i><span>قاموس المصطلحات</span></span>
            <span class="nav-badge">${GLOSSARY.length}</span>
          </a>
        </nav>
      </div>

      <div>
        <div class="nav-group-label">المراجعة والتثبيت</div>
        <nav class="nav-list">
          <a href="#/revision" class="nav-item ${isActive(['revision'])}">
            <span class="nav-item-main"><i data-lucide="brain-circuit" style="width:16px;height:16px;"></i><span>مركز المراجعة (Revision)</span></span>
            ${dueCount > 0 ? `<span class="nav-badge" style="background:rgba(245,158,11,0.2);color:#fde68a;">${dueCount}</span>` : `<span class="nav-badge">7</span>`}
          </a>
          <a href="#/concepts?filter=bookmarked" class="nav-item ${route.name === 'concepts' && route.query?.filter === 'bookmarked' ? 'active' : ''}">
            <span class="nav-item-main"><i data-lucide="bookmark" style="width:16px;height:16px;"></i><span>المفضلة المحفوظة</span></span>
            <span class="nav-badge">${bookmarksCount}</span>
          </a>
        </nav>
      </div>

      <div>
        <div class="nav-group-label">مرجع مكمل</div>
        <nav class="nav-list">
          <a href="../index.html" class="nav-item" title="العودة لموقع بنك الأسئلة القديم">
            <span class="nav-item-main"><i data-lucide="external-link" style="width:16px;height:16px;"></i><span>بنك الأسئلة والامتحانات</span></span>
          </a>
        </nav>
      </div>
    </div>

    <div class="sidebar-footer">
      <div class="sidebar-progress-row">
        <span>إتقان المفاهيم</span>
        <strong style="color:#e2e8f0;font-family:var(--font-mono);">${understoodCount}/${totalConcepts} (${pct}%)</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>
      <button id="open-data-modal-btn" class="btn btn-sm" style="width:100%;margin-top:0.2rem;">
        <i data-lucide="download" style="width:14px;height:14px;"></i>
        <span>تصدير / استيراد التقدم</span>
      </button>
    </div>
  `;
}
