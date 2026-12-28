/**
 * Section B: Concept Library (#/concepts and #/concept/:id)
 * Unified 10-Section Pedagogical Template for every single concept,
 * with embedded interactive diagrams, Knowledge Graph jump, and mastery controls.
 */

import { CONCEPTS, getConcept } from '../data/concepts.js';
import { KG_NODES } from '../data/graph.js';
import { mountDiagram, getDiagram } from '../diagrams/registry.js';
import {
  isUnderstood, toggleUnderstood,
  isWeak, toggleWeak,
  isBookmarked, toggleBookmark,
  recordVisit
} from '../utils/storage.js';
import { escapeHtml, formatRich, scopeBadge, renderMath, initIcons, showToast } from '../utils/bidi.js';

function findGraphNodeForConcept(conceptId) {
  const match = KG_NODES.find(n => n.link === `#/concept/${conceptId}`);
  return match ? match.id : 'dijkstra';
}

export function renderConceptList(root, query = {}) {
  let chapterFilter = query.chapter || 'all';
  let statusFilter = query.filter || 'all'; // all | bookmarked | understood | weak
  let searchText = '';

  root.innerHTML = `
    <div class="page-header">
      <div>
        <span class="badge badge-sky" style="margin-bottom:0.4rem;">Section B · Concept Library</span>
        <h1 class="page-title">مكتبة المفاهيم (<span class="en" dir="ltr">${CONCEPTS.length}</span> مفهوماً عميقاً)</h1>
        <p class="page-desc">
          أهم قسم في المنصة: كل مفهوم مشروح بقالب ثابت من 10 أقسام (التعريف، الشرح البسيط بالمصري، لماذا نحتاجه، تشبيه يومي، خطوات العمل، مثال تقني، رسم تفاعلي، مفاهيم مرتبطة، أخطاء شائعة، وما يجب تذكره).
        </p>
      </div>
    </div>

    <div class="card" style="margin-bottom:1.25rem;display:flex;flex-direction:column;gap:0.85rem;">
      <input id="concept-filter-input" class="input-field" type="text" value="${escapeHtml(searchText)}" placeholder="فلتر المفاهيم بالاسم العربي أو الإنجليزي (مثل: Dijkstra, NAT, Forwarding, DHCP, TCP)..." />
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.65rem;">
        <div id="concept-ch-chips" class="chip-row">
          ${['all', 'Ch.1', 'Ch.2', 'Ch.3', 'Ch.4'].map(ch => `
            <button class="chip ${chapterFilter === ch ? 'active' : ''}" data-ch="${ch}">
              ${ch === 'all' ? 'كل الشباتر' : ch}
            </button>`).join('')}
        </div>
        <div id="concept-st-chips" class="chip-row">
          <button class="chip ${statusFilter === 'all' ? 'active' : ''}" data-st="all">الكل (${CONCEPTS.length})</button>
          <button class="chip ${statusFilter === 'understood' ? 'active' : ''}" data-st="understood">✓ المفهومة</button>
          <button class="chip ${statusFilter === 'weak' ? 'active' : ''}" data-st="weak">⚠️ الضعيفة</button>
          <button class="chip ${statusFilter === 'bookmarked' ? 'active' : ''}" data-st="bookmarked">🔖 المحفوظة</button>
        </div>
      </div>
    </div>

    <div id="concept-list-grid"></div>
  `;

  const gridWrap = root.querySelector('#concept-list-grid');
  function drawGrid() {
    const q = searchText.trim().toLowerCase();
    const filtered = CONCEPTS.filter(c => {
      if (chapterFilter !== 'all' && c.chapter !== chapterFilter) return false;
      if (statusFilter === 'bookmarked' && !isBookmarked(`concept:${c.id}`)) return false;
      if (statusFilter === 'understood' && !isUnderstood(c.id)) return false;
      if (statusFilter === 'weak' && !isWeak(c.id)) return false;
      if (q) {
        const hay = `${c.title} ${c.arTitle} ${c.shortSummary} ${c.slideRef}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    root.querySelectorAll('#concept-ch-chips [data-ch]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-ch') === chapterFilter);
    });
    root.querySelectorAll('#concept-st-chips [data-st]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-st') === statusFilter);
    });

    gridWrap.innerHTML = filtered.length ? `
      <div class="grid-2">
        ${filtered.map(c => {
          const done = isUnderstood(c.id);
          const weak = isWeak(c.id);
          const saved = isBookmarked(`concept:${c.id}`);
          return `
            <a href="#/concept/${c.id}" class="card-interactive" style="${done ? 'border-color:var(--emerald-border);' : ''}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">
                  <span class="badge badge-sky">${c.chapter}</span>
                  ${done ? '<span class="badge badge-emerald">✓ مفهوم</span>' : ''}
                  ${weak ? '<span class="badge badge-rose">⚠️ مراجعة</span>' : ''}
                  ${saved ? '<span class="badge badge-amber">🔖 محفوظ</span>' : ''}
                </div>
                <span style="font-size:0.72rem;color:#64748b;font-family:var(--font-en);" dir="ltr">${escapeHtml(c.slideRef)}</span>
              </div>
              <h3 style="font-size:1.02rem;color:#fff;margin-top:0.2rem;">${escapeHtml(c.title)}</h3>
              <div style="font-size:0.84rem;color:#bae6fd;font-weight:600;">${escapeHtml(c.arTitle)}</div>
              <p style="font-size:0.84rem;color:#94a3b8;line-height:1.75;">${escapeHtml(c.shortSummary)}</p>
            </a>`;
        }).join('')}
      </div>
    ` : `
      <div class="card" style="text-align:center;padding:2.5rem;color:#94a3b8;">
        لا توجد مفاهيم تطابق هذا الفلتر حالياً.
      </div>
    `;
    initIcons();
  }

  root.querySelector('#concept-filter-input')?.addEventListener('input', (e) => {
    searchText = e.target.value;
    drawGrid();
  });
  root.querySelectorAll('#concept-ch-chips [data-ch]').forEach(btn => {
    btn.addEventListener('click', () => { chapterFilter = btn.getAttribute('data-ch'); drawGrid(); });
  });
  root.querySelectorAll('#concept-st-chips [data-st]').forEach(btn => {
    btn.addEventListener('click', () => { statusFilter = btn.getAttribute('data-st'); drawGrid(); });
  });

  drawGrid();
}

export function renderConceptDetail(root, conceptId) {
  const c = getConcept(conceptId);
  if (!c) {
    root.innerHTML = `
      <div class="card" style="text-align:center;padding:2.5rem;">
        <h2>المفهوم غير موجود</h2>
        <p style="color:#94a3b8;margin:0.75rem 0 1.25rem;">لم نجد مفهوماً بالمعرّف المطلوب.</p>
        <a href="#/concepts" class="btn btn-primary">العودة لمكتبة المفاهيم</a>
      </div>`;
    return;
  }

  recordVisit('concept', c.id, `${c.title} (${c.arTitle})`);

  const idx = CONCEPTS.findIndex(x => x.id === c.id);
  const prevConcept = idx > 0 ? CONCEPTS[idx - 1] : null;
  const nextConcept = idx < CONCEPTS.length - 1 ? CONCEPTS[idx + 1] : null;
  const graphNodeId = findGraphNodeForConcept(c.id);
  const diag = c.diagramId ? getDiagram(c.diagramId) : null;

  function draw() {
    const done = isUnderstood(c.id);
    const weak = isWeak(c.id);
    const saved = isBookmarked(`concept:${c.id}`);

    const relatedHtml = (c.relatedConcepts || []).map(rid => {
      const rc = getConcept(rid);
      if (!rc) return '';
      return `
        <a href="#/concept/${rc.id}" class="link-pill">
          <span class="en" dir="ltr">${escapeHtml(rc.title)}</span>
          <span style="font-size:0.74rem;color:#94a3b8;">(${escapeHtml(rc.arTitle)})</span>
        </a>`;
    }).join('');

    root.innerHTML = `
      <div class="page-header">
        <div style="flex:1;min-width:260px;">
          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.5rem;">
            <span class="badge badge-sky">${c.chapter}</span>
            ${scopeBadge(c.scope)}
            <span class="badge" style="font-family:var(--font-en);" dir="ltr">${escapeHtml(c.slideRef)}</span>
          </div>
          <h1 class="page-title">${escapeHtml(c.title)}</h1>
          <div style="font-size:1.02rem;color:#bae6fd;font-weight:600;margin-bottom:0.4rem;">${escapeHtml(c.arTitle)}</div>
          <p class="page-desc">${escapeHtml(c.shortSummary)}</p>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
          <button id="btn-understood" class="btn btn-sm ${done ? 'btn-emerald' : ''}">
            <i data-lucide="check-circle-2" style="width:15px;height:15px;"></i>
            <span>${done ? 'تم الفهم ✓' : 'علّم كمفهوم'}</span>
          </button>
          <button id="btn-weak" class="btn btn-sm ${weak ? 'btn-rose' : ''}">
            <i data-lucide="alert-triangle" style="width:15px;height:15px;"></i>
            <span>${weak ? 'في قائمة المراجعة' : 'يحتاج مراجعة'}</span>
          </button>
          <button id="btn-bookmark" class="btn btn-sm ${saved ? 'btn-amber' : ''}">
            <i data-lucide="bookmark" style="width:15px;height:15px;"></i>
            <span>${saved ? 'محفوظ ★' : 'حفظ'}</span>
          </button>
          <a href="#/connections?focus=${graphNodeId}" class="btn btn-sm btn-primary">
            <i data-lucide="git-fork" style="width:15px;height:15px;"></i>
            <span>اعرضه في Knowledge Graph</span>
          </a>
        </div>
      </div>

      <article class="concept-article">
        <!-- 1. Definition -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">1. التعريف الدقيق</h2>
            <span class="concept-section-en">Definition</span>
          </div>
          <div class="concept-prose">${formatRich(c.definition)}</div>
        </section>

        <!-- 2. Simple Explanation -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">2. الشرح البسيط من الصفر</h2>
            <span class="concept-section-en">Simple Explanation</span>
          </div>
          <div class="concept-prose">${formatRich(c.simpleExplanation)}</div>
        </section>

        <!-- 3. Why Do We Need It? -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">3. لماذا نحتاج هذا المفهوم؟ (المشكلة التي يحلها)</h2>
            <span class="concept-section-en">Why Do We Need It?</span>
          </div>
          <div class="concept-prose">${formatRich(c.whyNeeded)}</div>
        </section>

        <!-- 4. Real-Life Analogy -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">4. تشبيه من الحياة اليومية</h2>
            <span class="concept-section-en">Real-Life Analogy</span>
          </div>
          <div class="callout-analogy">${formatRich(c.analogy)}</div>
        </section>

        <!-- 5. How It Works -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">5. كيف يعمل خطوة بخطوة؟</h2>
            <span class="concept-section-en">How It Works</span>
          </div>
          <div class="concept-prose">
            <ol>
              ${(c.howItWorks || []).map(step => `<li>${formatRich(step)}</li>`).join('')}
            </ol>
          </div>
        </section>

        <!-- 6. Technical Example -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">6. مثال تقني حقيقي من الشبكات</h2>
            <span class="concept-section-en">Technical Example</span>
          </div>
          <div class="concept-prose card-subtle" style="background:var(--bg-code);">${formatRich(c.technicalExample)}</div>
        </section>

        <!-- 7. Visual Diagram -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">7. الرسم التوضيحي التفاعلي</h2>
            <div style="display:flex;align-items:center;gap:0.5rem;">
              ${diag ? `<a href="#/visual/${diag.id}" class="link-pill" style="font-size:0.75rem;padding:0.2rem 0.55rem;">فتح في شاشة كاملة ↗</a>` : ''}
              <span class="concept-section-en">Visual Diagram</span>
            </div>
          </div>
          <div id="concept-diagram-mount"></div>
        </section>

        <!-- 8. Related Concepts -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">8. المفاهيم المرتبطة به</h2>
            <span class="concept-section-en">Related Concepts</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
            ${relatedHtml || '<span class="text-muted">لا توجد روابط إضافية.</span>'}
          </div>
        </section>

        <!-- 9. Common Confusions -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">9. أشهر الالتباسات والأخطاء الشائعة</h2>
            <span class="concept-section-en">Common Confusions</span>
          </div>
          <div class="callout-confusion concept-prose">
            <ul style="margin:0;">
              ${(c.commonConfusions || []).map(item => `<li>${formatRich(item)}</li>`).join('')}
            </ul>
          </div>
        </section>

        <!-- 10. What to Remember -->
        <section class="concept-section">
          <div class="concept-section-head">
            <h2 class="concept-section-title">10. أهم النقاط التي يجب أن تتذكرها في الامتحان</h2>
            <span class="concept-section-en">What to Remember</span>
          </div>
          <div class="callout-remember concept-prose">
            <ul style="margin:0;">
              ${(c.whatToRemember || []).map(item => `<li>${formatRich(item)}</li>`).join('')}
            </ul>
          </div>
        </section>
      </article>

      <!-- Prev / Next Navigation -->
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
        ${prevConcept
          ? `<a href="#/concept/${prevConcept.id}" class="btn">→ السابق: ${escapeHtml(prevConcept.title)}</a>`
          : '<span></span>'}
        ${nextConcept
          ? `<a href="#/concept/${nextConcept.id}" class="btn btn-primary">التالي: ${escapeHtml(nextConcept.title)} ←</a>`
          : `<a href="#/protocols" class="btn btn-primary">الانتقال لموسوعة البروتوكولات ←</a>`}
      </div>
    `;

    // Mount interactive visual diagram
    const diagMount = root.querySelector('#concept-diagram-mount');
    if (diagMount && c.diagramId) {
      mountDiagram(c.diagramId, diagMount);
    } else if (diagMount) {
      diagMount.innerHTML = `<p style="color:#94a3b8;font-size:0.86rem;">تصفّح كل الرسومات التفاعلية من <a href="#/visuals" style="color:#38bdf8;">قسم التعلّم البصري</a>.</p>`;
    }

    function syncActionButtons() {
      const btnU = root.querySelector('#btn-understood');
      const btnW = root.querySelector('#btn-weak');
      const btnB = root.querySelector('#btn-bookmark');
      const nowDone = isUnderstood(c.id);
      const nowWeak = isWeak(c.id);
      const nowSaved = isBookmarked(`concept:${c.id}`);
      if (btnU) {
        btnU.className = `btn btn-sm ${nowDone ? 'btn-emerald' : ''}`;
        btnU.querySelector('span').textContent = nowDone ? 'تم الفهم ✓' : 'علّم كمفهوم';
      }
      if (btnW) {
        btnW.className = `btn btn-sm ${nowWeak ? 'btn-rose' : ''}`;
        btnW.querySelector('span').textContent = nowWeak ? 'في قائمة المراجعة' : 'يحتاج مراجعة';
      }
      if (btnB) {
        btnB.className = `btn btn-sm ${nowSaved ? 'btn-amber' : ''}`;
        btnB.querySelector('span').textContent = nowSaved ? 'محفوظ ★' : 'حفظ';
      }
    }

    root.querySelector('#btn-understood')?.addEventListener('click', () => {
      const v = toggleUnderstood(c.id);
      showToast(v ? '✓ تم تسجيل المفهوم كمفهوم' : 'تم إلغاء علامة الفهم');
      syncActionButtons();
    });
    root.querySelector('#btn-weak')?.addEventListener('click', () => {
      const v = toggleWeak(c.id);
      showToast(v ? '⚠️ تمت إضافته لقائمة المراجعة' : 'تمت إزالته من قائمة المراجعة');
      syncActionButtons();
    });
    root.querySelector('#btn-bookmark')?.addEventListener('click', () => {
      const v = toggleBookmark(`concept:${c.id}`);
      showToast(v ? '🔖 تم حفظ المفهوم في المفضلة' : 'تمت إزالته من المفضلة');
      syncActionButtons();
    });

    renderMath(root);
    initIcons();
  }

  draw();
}
