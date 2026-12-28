/**
 * Computer Networks — Knowledge Hub
 * Main SPA Entrypoint: Hash Router, Shell Rendering, Mobile Drawer,
 * Global Search (Ctrl+K) & Export/Import Progress Modal.
 */

import { parseRoute } from './router.js';
import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar, setupGlobalSearchModal } from '../components/topbar.js';
import { renderDashboard } from '../pages/dashboard.js';
import { renderRoadmap } from '../pages/roadmap.js';
import { renderConceptList, renderConceptDetail } from '../pages/conceptLibrary.js';
import { renderProtocolList, renderProtocolDetail, renderComparisonDetail } from '../pages/protocolEncyclopedia.js';
import { renderConnectionsPage } from '../pages/conceptConnections.js';
import { renderVisualList, renderVisualDetail } from '../pages/visualLearning.js';
import { renderGlossaryPage } from '../pages/glossaryPage.js';
import { renderRevisionCenter } from '../pages/revisionCenter.js';
import { renderCoverageAuditPage } from '../pages/coverageAudit.js';
import {
  subscribe,
  exportProgressJson,
  importProgressJson,
  resetAllProgress
} from '../utils/storage.js';
import { renderMath, initIcons, showToast } from '../utils/bidi.js';

const sidebarEl = document.getElementById('sidebar');
const backdropEl = document.getElementById('sidebar-backdrop');
const pageRoot = document.getElementById('page-root');
const dataModal = document.getElementById('data-modal');
const dataModalBody = document.getElementById('data-modal-body');

let currentRoute = parseRoute();
let searchController = null;

function openMobileSidebar() {
  sidebarEl?.classList.add('open');
  backdropEl?.classList.add('open');
}

function closeMobileSidebar() {
  sidebarEl?.classList.remove('open');
  backdropEl?.classList.remove('open');
}

function openDataModal() {
  if (!dataModal || !dataModalBody) return;
  const jsonText = exportProgressJson();
  dataModalBody.innerHTML = `
    <p style="font-size:0.86rem;color:#cbd5e1;line-height:1.8;">
      كل تقدمك (المفاهيم المفهومة، المحفوظات، قائمة الضعف، وجدول التكرار المتباعد) يُحفظ محلياً في متصفحك بدون سيرفر. يمكنك تصديره كملف <span class="en" dir="ltr">JSON</span> أو استعادته على جهاز آخر:
    </p>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
      <button id="btn-download-json" class="btn btn-primary btn-sm">⬇️ تحميل ملف النسخة الاحتياطية (JSON)</button>
      <button id="btn-copy-json" class="btn btn-sm">📋 نسخ JSON</button>
    </div>
    <div>
      <label style="display:block;font-size:0.8rem;color:#94a3b8;margin-bottom:0.35rem;">استيراد بيانات محفوظة مسبقاً (الصق محتوى JSON هنا):</label>
      <textarea id="import-json-input" class="textarea-field ltr-box" rows="5" placeholder='{"version": 1, "understood": {...}}'></textarea>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
      <button id="btn-import-json" class="btn btn-emerald btn-sm">⬆️ استيراد واستعادة التقدم</button>
      <button id="btn-reset-progress" class="btn btn-rose btn-sm">🗑️ تصفير كل التقدم</button>
    </div>
  `;

  dataModalBody.querySelector('#btn-download-json')?.addEventListener('click', () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cn-knowledge-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('⬇️ تم تحميل النسخة الاحتياطية');
  });

  dataModalBody.querySelector('#btn-copy-json')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      showToast('📋 تم نسخ بيانات التقدم');
    } catch {
      showToast('تعذّر النسخ التلقائي — استخدم زر التحميل');
    }
  });

  dataModalBody.querySelector('#btn-import-json')?.addEventListener('click', () => {
    const raw = dataModalBody.querySelector('#import-json-input')?.value?.trim();
    if (!raw) {
      showToast('الصق كود JSON أولاً');
      return;
    }
    try {
      importProgressJson(raw);
      closeDataModal();
      showToast('✓ تم استيراد تقدمك بنجاح');
      renderCurrentRoute();
    } catch (err) {
      showToast('⚠️ صيغة JSON غير صحيحة');
    }
  });

  dataModalBody.querySelector('#btn-reset-progress')?.addEventListener('click', () => {
    if (window.confirm('هل أنت متأكد من تصفير كل التقدم والمحفوظات؟')) {
      resetAllProgress();
      closeDataModal();
      showToast('تم تصفير كل التقدم');
      renderCurrentRoute();
    }
  });

  dataModal.classList.remove('hidden');
  initIcons();
}

function closeDataModal() {
  dataModal?.classList.add('hidden');
}

function bindShellControls() {
  document.getElementById('open-sidebar-btn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('close-sidebar-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('open-search-btn')?.addEventListener('click', () => searchController?.openSearch());
  document.getElementById('open-data-modal-btn')?.addEventListener('click', () => {
    closeMobileSidebar();
    openDataModal();
  });

  // Close mobile drawer whenever a sidebar link is clicked
  sidebarEl?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMobileSidebar);
  });
}

function renderShell() {
  renderSidebar(currentRoute);
  renderTopbar(currentRoute);
  bindShellControls();
  initIcons();
}

function renderCurrentRoute() {
  currentRoute = parseRoute();
  renderShell();

  if (!pageRoot) return;
  pageRoot.innerHTML = '';

  switch (currentRoute.name) {
    case 'dashboard':
      renderDashboard(pageRoot);
      break;
    case 'roadmap':
      renderRoadmap(pageRoot);
      break;
    case 'coverage':
      renderCoverageAuditPage(pageRoot, currentRoute.query);
      break;
    case 'concepts':
      renderConceptList(pageRoot, currentRoute.query);
      break;
    case 'concept':
      renderConceptDetail(pageRoot, currentRoute.param);
      break;
    case 'protocols':
      renderProtocolList(pageRoot);
      break;
    case 'protocol':
      renderProtocolDetail(pageRoot, currentRoute.param);
      break;
    case 'compare':
      renderComparisonDetail(pageRoot, currentRoute.param);
      break;
    case 'connections':
    case 'graph':
      renderConnectionsPage(pageRoot, currentRoute.query);
      break;
    case 'visuals':
      renderVisualList(pageRoot);
      break;
    case 'visual':
      renderVisualDetail(pageRoot, currentRoute.param);
      break;
    case 'glossary':
      renderGlossaryPage(pageRoot, currentRoute.query);
      break;
    case 'revision':
      renderRevisionCenter(pageRoot, currentRoute.query);
      break;
    default:
      renderDashboard(pageRoot);
  }

  renderMath(pageRoot);
  initIcons();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Global shell listeners
backdropEl?.addEventListener('click', closeMobileSidebar);
document.getElementById('close-data-modal')?.addEventListener('click', closeDataModal);
dataModal?.addEventListener('click', (e) => { if (e.target === dataModal) closeDataModal(); });

searchController = setupGlobalSearchModal(() => closeMobileSidebar());

// Re-render sidebar progress bar whenever storage state changes
subscribe(() => {
  renderSidebar(currentRoute);
  bindShellControls();
  initIcons();
});

window.addEventListener('hashchange', renderCurrentRoute);

// Wait for deferred KaTeX / Lucide to finish cleanly on initial paint
window.addEventListener('DOMContentLoaded', () => {
  renderCurrentRoute();
});

window.addEventListener('load', () => {
  renderMath(pageRoot);
  initIcons();
});
