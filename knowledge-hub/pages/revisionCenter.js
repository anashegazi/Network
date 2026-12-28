/**
 * Section G: Revision Center (#/revision?tab=...)
 * 7 Distinct Active Learning & Memory Tools:
 *   1. Quick Revision
 *   2. Active Recall
 *   3. Flashcards
 *   4. Compare Concepts
 *   5. Explain It Yourself (Feynman Rubric saved to LocalStorage)
 *   6. Weak Concepts (Live from LocalStorage)
 *   7. Spaced Repetition (SM-2 Lite Scheduler)
 */

import {
  QUICK_REVISION,
  ACTIVE_RECALL,
  FLASHCARDS,
  COMPARE_DRILLS,
  EXPLAIN_IT_YOURSELF
} from '../data/revision.js';
import { CONCEPTS, getConcept } from '../data/concepts.js';
import {
  getState,
  toggleWeak,
  toggleUnderstood,
  saveExplainAttempt,
  recordSpacedReview,
  getDueConcepts
} from '../utils/storage.js';
import { escapeHtml, formatRich, renderMath, initIcons, showToast } from '../utils/bidi.js';

const TABS = [
  { id: 'quick', label: '1. Quick Revision', icon: 'file-text' },
  { id: 'recall', label: '2. Active Recall', icon: 'help-circle' },
  { id: 'flashcards', label: '3. Flashcards', icon: 'layers' },
  { id: 'compare', label: '4. Compare Concepts', icon: 'scale' },
  { id: 'explain', label: '5. Explain It Yourself', icon: 'pen-tool' },
  { id: 'weak', label: '6. Weak Concepts', icon: 'alert-triangle' },
  { id: 'sr', label: '7. Spaced Repetition', icon: 'repeat' }
];

export function renderRevisionCenter(root, query = {}) {
  let activeTab = TABS.some(t => t.id === query.tab) ? query.tab : 'quick';

  // Local interactive states for Flashcards / Compare / Recall / SR
  let cardDeck = [...FLASHCARDS];
  let cardIndex = 0;
  let cardFlipped = false;
  let compareChoices = {};
  let revealedRecall = new Set();
  let srQueueIdx = 0;
  let srShowAnswer = false;

  function draw() {
    const st = getState();
    const allIds = CONCEPTS.map(c => c.id);
    const weakIds = Object.keys(st.weak || {}).filter(id => allIds.includes(id));
    const dueIds = getDueConcepts(allIds);

    let panelHtml = '';

    // ===== 1. QUICK REVISION =====
    if (activeTab === 'quick') {
      panelHtml = `
        <div style="display:flex;flex-direction:column;gap:1rem;">
          ${QUICK_REVISION.map(ch => `
            <section class="card">
              <div style="display:flex;align-items:center;gap:0.55rem;margin-bottom:0.75rem;padding-bottom:0.55rem;border-bottom:1px solid var(--border-subtle);">
                <span class="badge badge-sky">${ch.chapter}</span>
                <h2 style="font-size:1.05rem;">${escapeHtml(ch.title)}</h2>
              </div>
              <div class="concept-prose">
                <ul>
                  ${ch.bullets.map(b => `<li>${formatRich(b)}</li>`).join('')}
                </ul>
              </div>
            </section>
          `).join('')}
        </div>`;
    }

    // ===== 2. ACTIVE RECALL =====
    else if (activeTab === 'recall') {
      panelHtml = `
        <div class="card-subtle" style="margin-bottom:1rem;font-size:0.86rem;color:#bae6fd;">
          💡 اختبر استرجاعك للمفهوم في ذهنك أولاً قبل الضغط على «أظهر الإجابة» — الاسترجاع النشط يثبّت المعلومة أضعاف القراءة السلبية.
        </div>
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          ${ACTIVE_RECALL.map((item, idx) => {
            const open = revealedRecall.has(item.id);
            return `
              <div class="card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.5rem;">
                  <span class="badge badge-sky">سؤال ${idx + 1} · ${item.chapter}</span>
                  <a href="#/concept/${item.conceptId}" class="link-pill" style="font-size:0.74rem;padding:0.18rem 0.5rem;">صفحة المفهوم ←</a>
                </div>
                <p style="font-size:0.95rem;font-weight:600;color:#fff;margin-bottom:0.75rem;">${escapeHtml(item.q)}</p>
                <button class="btn btn-sm ${open ? '' : 'btn-primary'}" data-toggle-recall="${item.id}">
                  ${open ? 'إخفاء الإجابة' : 'أظهر الإجابة النموذجية'}
                </button>
                ${open ? `<div class="callout-remember" style="margin-top:0.75rem;font-size:0.9rem;line-height:1.85;">${formatRich(item.a)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>`;
    }

    // ===== 3. FLASHCARDS =====
    else if (activeTab === 'flashcards') {
      const card = cardDeck[cardIndex] || cardDeck[0];
      panelHtml = `
        <div class="card" style="max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:1rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <span class="badge badge-sky">بطاقة ${cardIndex + 1} من ${cardDeck.length} · ${card.chapter}</span>
            <div style="display:flex;gap:0.4rem;">
              <button id="fc-shuffle" class="btn btn-sm">🔀 خلط البطاقات</button>
              <a href="${card.link}" class="btn btn-sm">افتح الشرح ←</a>
            </div>
          </div>

          <div id="fc-box" class="flashcard-box" title="اضغط لقلب البطاقة">
            <span class="badge ${cardFlipped ? 'badge-emerald' : 'badge-violet'}">${cardFlipped ? 'الشرح والتعريف' : 'المصطلح — اضغط لقلب البطاقة'}</span>
            ${cardFlipped
              ? `<p style="font-size:1.02rem;color:#e2e8f0;line-height:1.9;max-width:52ch;">${formatRich(card.back)}</p>`
              : `<h2 class="ltr-box" style="font-size:1.5rem;color:#fff;">${escapeHtml(card.term)}</h2>`
            }
            <span style="font-size:0.76rem;color:#64748b;">اضغط في أي مكان داخل البطاقة للتبديل</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;">
            <button id="fc-prev" class="btn">→ البطاقة السابقة</button>
            <button id="fc-flip" class="btn btn-primary">${cardFlipped ? 'أظهر المصطلح' : 'اقلب البطاقة'}</button>
            <button id="fc-next" class="btn">البطاقة التالية ←</button>
          </div>
        </div>`;
    }

    // ===== 4. COMPARE CONCEPTS =====
    else if (activeTab === 'compare') {
      panelHtml = `
        <div style="display:flex;flex-direction:column;gap:0.9rem;">
          ${COMPARE_DRILLS.map((d, idx) => {
            const picked = compareChoices[idx];
            const answered = picked !== undefined;
            const isRight = picked === d.correct;
            return `
              <div class="card">
                <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:0.35rem;">تمرين تفريق ${idx + 1} من ${COMPARE_DRILLS.length}</div>
                <p style="font-size:0.95rem;font-weight:600;color:#fff;margin-bottom:0.8rem;">${escapeHtml(d.prompt)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                  ${d.options.map((opt, oIdx) => {
                    let cls = 'btn btn-sm';
                    if (answered) {
                      if (oIdx === d.correct) cls = 'btn btn-sm btn-emerald';
                      else if (oIdx === picked) cls = 'btn btn-sm btn-rose';
                    }
                    return `<button class="${cls}" data-cmp-q="${idx}" data-cmp-o="${oIdx}">${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${answered ? `
                  <div class="${isRight ? 'callout-remember' : 'callout-confusion'}" style="margin-top:0.75rem;font-size:0.88rem;line-height:1.8;">
                    <strong>${isRight ? '✓ إجابة دقيقة!' : '✕ راجع الفرق:'}</strong> ${formatRich(d.why)}
                  </div>` : ''}
              </div>`;
          }).join('')}
        </div>`;
    }

    // ===== 5. EXPLAIN IT YOURSELF (FEYNMAN) =====
    else if (activeTab === 'explain') {
      panelHtml = `
        <div class="card-subtle" style="margin-bottom:1rem;font-size:0.86rem;color:#bae6fd;">
          ✍️ طريقة فاينمان (<span class="en" dir="ltr">Feynman Technique</span>): اكتب شرحك بكلماتك الأول، وبعدين قيّم نفسك على قائمة النقاط الأساسية (تُحفظ محلياً تلقائياً).
        </div>
        <div style="display:flex;flex-direction:column;gap:1.1rem;">
          ${EXPLAIN_IT_YOURSELF.map(item => {
            const saved = st.selfExplain?.[item.id] || { note: '', checkedCount: 0 };
            return `
              <section class="card" style="display:flex;flex-direction:column;gap:0.75rem;">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                  <h3 style="font-size:1rem;color:#fff;">${escapeHtml(item.title)}</h3>
                  <a href="#/concept/${item.conceptId}" class="link-pill" style="font-size:0.75rem;">راجع المفهوم ←</a>
                </div>
                <p style="font-size:0.85rem;color:#94a3b8;">${escapeHtml(item.prompt)}</p>
                <textarea class="textarea-field" rows="3" data-eiy-note="${item.id}" placeholder="اكتب شرحك هنا بكلماتك البسيطة قبل مراجعة النقاط...">${escapeHtml(saved.note || '')}</textarea>
                <details style="background:rgba(15,23,42,0.7);border:1px solid var(--border-subtle);border-radius:10px;padding:0.75rem 0.95rem;">
                  <summary style="cursor:pointer;font-weight:700;color:#a7f3d0;font-size:0.88rem;">أظهر قائمة التقييم الذاتي (${item.checklist.length} نقاط يجب أن يشملها شرحك)</summary>
                  <div style="display:flex;flex-direction:column;gap:0.45rem;margin-top:0.7rem;">
                    ${item.checklist.map((pt, pIdx) => `
                      <label style="display:flex;align-items:flex-start;gap:0.55rem;font-size:0.86rem;color:#e2e8f0;cursor:pointer;line-height:1.7;">
                        <input type="checkbox" data-eiy-chk="${item.id}" data-idx="${pIdx}" style="margin-top:0.35rem;accent-color:#34d399;"/>
                        <span>${escapeHtml(pt)}</span>
                      </label>`).join('')}
                  </div>
                </details>
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                  <span style="font-size:0.78rem;color:#94a3b8;">آخر تقييم محفوظ: <strong style="color:#34d399;">${saved.checkedCount || 0}/${item.checklist.length}</strong> نقاط</span>
                  <button class="btn btn-sm btn-emerald" data-eiy-save="${item.id}" data-eiy-total="${item.checklist.length}">💾 حفظ محاولتي</button>
                </div>
              </section>`;
          }).join('')}
        </div>`;
    }

    // ===== 6. WEAK CONCEPTS =====
    else if (activeTab === 'weak') {
      panelHtml = `
        <div class="card" style="margin-bottom:1.1rem;">
          <h2 style="font-size:1.05rem;margin-bottom:0.4rem;">المفاهيم التي تحتاج لمراجعتها (${weakIds.length})</h2>
          <p style="font-size:0.85rem;color:#94a3b8;margin-bottom:0.9rem;">أي مفهوم تعلّمه بـ «يحتاج مراجعة» أو تختار له «أعد قريباً» في التكرار المتباعد يظهر هنا تلقائياً.</p>
          ${weakIds.length ? `
            <div style="display:flex;flex-direction:column;gap:0.6rem;">
              ${weakIds.map(id => {
                const c = getConcept(id);
                if (!c) return '';
                return `
                  <div class="card-subtle" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;border-color:var(--rose-border);">
                    <a href="#/concept/${c.id}" style="min-width:0;flex:1;">
                      <strong style="color:#fecdd3;">${escapeHtml(c.title)}</strong>
                      <div style="font-size:0.8rem;color:#94a3b8;">${escapeHtml(c.arTitle)} · ${c.chapter}</div>
                    </a>
                    <div style="display:flex;gap:0.4rem;">
                      <a href="#/concept/${c.id}" class="btn btn-sm">راجع الشرح</a>
                      <button class="btn btn-sm btn-emerald" data-mark-ok="${c.id}">✓ أصبحت فاهمه</button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          ` : `
            <div class="callout-remember" style="font-size:0.88rem;">🎉 ممتاز! لا توجد مفاهيم ضعيفة مسجلة حالياً. تقدر تضيف أي مفهوم صعب من القائمة بالأسفل.</div>
          `}
        </div>

        <div class="card">
          <h3 style="font-size:0.95rem;margin-bottom:0.65rem;">أضف مفهوماً يدوياً لقائمة المراجعة:</h3>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            ${CONCEPTS.filter(c => !weakIds.includes(c.id)).map(c => `
              <button class="chip" data-add-weak="${c.id}">+ ${escapeHtml(c.title)}</button>
            `).join('')}
          </div>
        </div>`;
    }

    // ===== 7. SPACED REPETITION (SM-2) =====
    else if (activeTab === 'sr') {
      const queue = dueIds.length ? dueIds : allIds;
      const currentId = queue[srQueueIdx % queue.length];
      const c = getConcept(currentId);
      const rec = st.sr?.[currentId];

      panelHtml = `
        <div class="card" style="max-width:700px;margin:0 auto;display:flex;flex-direction:column;gap:1rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-emerald">Spaced Repetition (SM-2)</span>
              <span class="badge" style="margin-right:0.35rem;">مستحق الآن: ${dueIds.length}</span>
            </div>
            <span style="font-size:0.78rem;color:#94a3b8;">${rec ? `آخر فاصل: ${rec.intervalDays} يوم · مراجعات: ${rec.reps}` : 'مراجعة أولى'}</span>
          </div>

          <div class="card-subtle" style="padding:1.25rem;text-align:center;">
            <span class="badge badge-sky" style="margin-bottom:0.5rem;">${c.chapter} · ${escapeHtml(c.slideRef)}</span>
            <h2 style="font-size:1.25rem;color:#fff;margin-bottom:0.3rem;">${escapeHtml(c.title)}</h2>
            <div style="font-size:0.95rem;color:#7dd3fc;font-weight:600;margin-bottom:0.75rem;">${escapeHtml(c.arTitle)}</div>
            <p style="font-size:0.86rem;color:#94a3b8;">حاول أن تشرح لنفسك الآن: ما هو هذا المفهوم؟ ولماذا نحتاجه؟ وكيف يعمل؟</p>
          </div>

          ${srShowAnswer ? `
            <div class="callout-remember concept-prose" style="font-size:0.9rem;">
              <p style="margin-bottom:0.55rem;"><strong>التلخيص السريع:</strong> ${formatRich(c.simpleExplanation)}</p>
              <strong>أهم النقاط للامتحان:</strong>
              <ul style="margin:0.3rem 0 0;">
                ${(c.whatToRemember || []).map(w => `<li>${formatRich(w)}</li>`).join('')}
              </ul>
            </div>
            <div style="text-align:center;font-size:0.82rem;color:#94a3b8;">كيف كان تذكّرك للمفهوم؟ سيُحدَّد موعد المراجعة القادمة تلقائياً:</div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0.5rem;">
              <button class="btn btn-rose btn-sm" data-sr-rate="again">أعد الآن (Again)</button>
              <button class="btn btn-amber btn-sm" data-sr-rate="hard">صعب (1 يوم)</button>
              <button class="btn btn-primary btn-sm" data-sr-rate="good">جيد (1–3 أيام)</button>
              <button class="btn btn-emerald btn-sm" data-sr-rate="easy">سهل (4+ أيام)</button>
            </div>
          ` : `
            <div style="display:flex;justify-content:center;gap:0.6rem;">
              <button id="sr-reveal" class="btn btn-primary">أظهر الإجابة وقيّم تذكّري</button>
              <a href="#/concept/${c.id}" class="btn">افتح صفحة المفهوم ←</a>
            </div>
          `}
        </div>`;
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-emerald" style="margin-bottom:0.4rem;">Section G · Revision Center</span>
          <h1 class="page-title">مركز المراجعة وتثبيت الفهم</h1>
          <p class="page-desc">
            7 أدوات عملية للاسترجاع والمراجعة المتباعدة بدون إعادة قراءة المحاضرات من الصفر — كل تقدمك محفوظ تلقائياً في متصفحك مع إمكانية التصدير والاستيراد.
          </p>
        </div>
      </div>

      <div class="chip-row" style="margin-bottom:1.35rem;">
        ${TABS.map(t => `
          <button class="chip ${activeTab === t.id ? 'active' : ''}" data-rev-tab="${t.id}">
            <i data-lucide="${t.icon}" style="width:14px;height:14px;"></i>
            <span>${t.label}</span>
            ${t.id === 'weak' && weakIds.length ? `<span class="badge badge-rose" style="padding:0 0.35rem;">${weakIds.length}</span>` : ''}
            ${t.id === 'sr' && dueIds.length ? `<span class="badge badge-amber" style="padding:0 0.35rem;">${dueIds.length}</span>` : ''}
          </button>
        `).join('')}
      </div>

      <div id="rev-panel">${panelHtml}</div>
    `;

    // Wire tab switching
    root.querySelectorAll('[data-rev-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-rev-tab');
        draw();
      });
    });

    // Wire Active Recall toggles
    root.querySelectorAll('[data-toggle-recall]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-recall');
        if (revealedRecall.has(id)) revealedRecall.delete(id);
        else revealedRecall.add(id);
        draw();
      });
    });

    // Wire Flashcards
    root.querySelector('#fc-box')?.addEventListener('click', () => { cardFlipped = !cardFlipped; draw(); });
    root.querySelector('#fc-flip')?.addEventListener('click', () => { cardFlipped = !cardFlipped; draw(); });
    root.querySelector('#fc-prev')?.addEventListener('click', () => {
      cardIndex = (cardIndex - 1 + cardDeck.length) % cardDeck.length;
      cardFlipped = false;
      draw();
    });
    root.querySelector('#fc-next')?.addEventListener('click', () => {
      cardIndex = (cardIndex + 1) % cardDeck.length;
      cardFlipped = false;
      draw();
    });
    root.querySelector('#fc-shuffle')?.addEventListener('click', () => {
      cardDeck = [...cardDeck].sort(() => Math.random() - 0.5);
      cardIndex = 0;
      cardFlipped = false;
      showToast('🔀 تم خلط البطاقات');
      draw();
    });

    // Wire Compare Drills
    root.querySelectorAll('[data-cmp-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.getAttribute('data-cmp-q'));
        const oIdx = Number(btn.getAttribute('data-cmp-o'));
        compareChoices[qIdx] = oIdx;
        draw();
      });
    });

    // Wire Explain It Yourself save
    root.querySelectorAll('[data-eiy-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-eiy-save');
        const total = Number(btn.getAttribute('data-eiy-total'));
        const note = root.querySelector(`[data-eiy-note="${id}"]`)?.value || '';
        const checkedCount = root.querySelectorAll(`[data-eiy-chk="${id}"]:checked`).length;
        saveExplainAttempt(id, note, checkedCount, total);
        showToast(`💾 تم حفظ محاولتك (${checkedCount}/${total} نقاط)`);
        draw();
      });
    });

    // Wire Weak Concepts
    root.querySelectorAll('[data-mark-ok]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-ok');
        toggleUnderstood(id);
        showToast('✓ تم نقل المفهوم للمفاهيم المفهومة');
        draw();
      });
    });
    root.querySelectorAll('[data-add-weak]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-add-weak');
        toggleWeak(id);
        showToast('⚠️ تمت إضافته لقائمة المراجعة');
        draw();
      });
    });

    // Wire Spaced Repetition
    root.querySelector('#sr-reveal')?.addEventListener('click', () => {
      srShowAnswer = true;
      draw();
    });
    root.querySelectorAll('[data-sr-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rate = btn.getAttribute('data-sr-rate');
        const queue = dueIds.length ? dueIds : allIds;
        const currentId = queue[srQueueIdx % queue.length];
        const res = recordSpacedReview(currentId, rate);
        srShowAnswer = false;
        srQueueIdx += 1;
        showToast(rate === 'again'
          ? 'سيُعاد المفهوم للمراجعة قريباً وأُضيف لقائمة المراجعة'
          : `✓ تم الجدولة: المراجعة القادمة بعد ${res.intervalDays} يوم`);
        draw();
      });
    });

    renderMath(root);
    initIcons();
  }

  draw();
}
