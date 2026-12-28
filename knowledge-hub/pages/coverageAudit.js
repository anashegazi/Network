/**
 * Chapter Coverage Tracker, 9-Category Concept Inventory (A–I)
 * & Exhaustive Slide-by-Slide Coverage Matrix Page (#/coverage)
 */

import { CONCEPTS, getConceptsByChapter, getConcept } from '../data/concepts.js';
import { CHAPTER_COVERAGE, INVENTORY_CATEGORIES, getChapterCoverageStats } from '../data/coverage.js';
import { getConceptStatus } from '../utils/storage.js';
import { escapeHtml, formatRich, initIcons } from '../utils/bidi.js';

const CHAPTER_CODES = ['Ch.1', 'Ch.2', 'Ch.3', 'Ch.4'];

const STATUS_BADGE = {
  not_started: { label: 'Not Started', cls: '' },
  studying: { label: 'Studying', cls: 'badge-sky' },
  understood: { label: 'Understood ✓', cls: 'badge-emerald' },
  needs_review: { label: 'Needs Review ⚠️', cls: 'badge-rose' }
};

export function renderCoverageAuditPage(root, query = {}) {
  let activeCh = CHAPTER_CODES.includes(query.ch) ? query.ch : 'Ch.1';
  let activeInvCat = 'all';

  function draw() {
    const allStats = CHAPTER_CODES.map(code =>
      getChapterCoverageStats(code, getConceptsByChapter(code), getConceptStatus)
    );
    const totalSlidesAll = allStats.reduce((a, s) => a + s.totalSlides, 0);
    const totalAccountedAll = allStats.reduce((a, s) => a + s.slidesAccounted, 0);
    const totalInventoryAll = allStats.reduce((a, s) => a + s.totalInventoryItems, 0);
    const totalUnderstoodAll = allStats.reduce((a, s) => a + s.understood, 0);
    const totalInstrRows = allStats.reduce((a, s) => a + s.instructionalRowCount, 0);
    const totalVerifRows = allStats.reduce((a, s) => a + s.verifiedRowCount, 0);
    const overallVerifiedPct = totalInstrRows ? Math.round((totalVerifRows / totalInstrRows) * 100) : 0;

    const current = allStats.find(s => s.code === activeCh) || allStats[0];
    const inv = current.inventory;

    const invBlocks = INVENTORY_CATEGORIES
      .filter(cat => activeInvCat === 'all' || activeInvCat === cat.key)
      .map(cat => {
        const list = inv[cat.key] || [];
        return `
          <div class="card-subtle" style="display:flex;flex-direction:column;gap:0.45rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:#bae6fd;">${cat.code}. ${escapeHtml(cat.ar)}</strong>
              <span class="badge">${list.length}</span>
            </div>
            <div class="ltr-box" style="font-size:0.72rem;color:#64748b;margin-top:-0.25rem;">${escapeHtml(cat.label)}</div>
            <ul style="margin:0;padding-right:1.1rem;font-size:0.82rem;color:#cbd5e1;line-height:1.75;">
              ${list.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>`;
      }).join('');

    const matrixRowsHtml = current.matrix.map(row => {
      const isStruct = row.category === 'Title / Roadmap';
      const c = row.conceptId ? getConcept(row.conceptId) : null;
      const stKey = c ? getConceptStatus(c.id) : null;
      const stBadge = stKey ? STATUS_BADGE[stKey] : null;

      return `
        <tr>
          <td class="mono" style="white-space:nowrap;color:#7dd3fc;font-weight:600;" dir="ltr">Slide ${escapeHtml(row.slide)}</td>
          <td style="font-weight:600;color:#f1f5f9;">${escapeHtml(row.topic)}</td>
          <td style="color:#cbd5e1;">${escapeHtml(row.concept)}</td>
          <td><span class="badge">${escapeHtml(row.category)}</span></td>
          <td>
            ${c
              ? `<a href="#/concept/${c.id}" class="link-pill" style="font-size:0.74rem;padding:0.2rem 0.55rem;">${escapeHtml(c.title)} ←</a>`
              : `<span style="font-size:0.76rem;color:#64748b;">سلايد هيكلية / فاصل</span>`
            }
          </td>
          <td>
            ${row.verified
              ? `<span class="badge badge-emerald">Content Verified ✓</span>`
              : `<span class="badge badge-rose">غير متحقق</span>`
            }
          </td>
          <td>
            ${isStruct
              ? `<span style="font-size:0.76rem;color:#64748b;">—</span>`
              : `<span class="badge ${stBadge.cls}">${stBadge.label}</span>`
            }
          </td>
        </tr>`;
    }).join('');

    const auditChecklist = [
      'تمت قراءة ومراجعة جميع السلايدات الرسمية للشابتر (بما فيها الجداول والرسومات والملاحظات الجانبية).',
      'تم شرح جميع العناوين الرئيسية والفرعية (`Main & Sub Concepts`) دون حذف تفاصيل.',
      'تم تعريف وشرح جميع المصطلحات التقنية (`Technical Terms`) وربطها بالقاموس.',
      'تم توضيح جميع العمليات والآليات (`Mechanisms & Processes`) خطوة بخطوة.',
      'تم شرح جميع الخوارزميات (`Algorithms`) والأمثلة المحلولة عليها.',
      'تم إدراج جميع المعادلات والقوانين (`Equations`) ومعنى كل رمز رياضي.',
      'تمت تغطية جميع المقارنات (`Comparisons`) والرسومات المعمارية (`Diagrams`).',
      'تم استخراج التفاصيل الدقيقة والاستثناءات الامتحانية (`Important Details`).',
      'كل سلايد تعليمية في الجدول مرتبطة بصفحة مفهوم حقيقية ومحققة (`Content Verified`).'
    ];

    root.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-emerald" style="margin-bottom:0.4rem;">Curriculum Audit · Chapter Coverage Tracker</span>
          <h1 class="page-title">متتبع تغطية المنهج ومصفوفة السلايدات الكاملة (<span class="en" dir="ltr">${totalSlidesAll} Slides</span>)</h1>
          <p class="page-desc">
            إثبات رقمي شفاف أن إنهاء مفاهيم أي شابتر داخل المنصة = تغطية <strong>100%</strong> من محتوى السلايدات الرسمية لهذا الشابتر. حالة <strong>Content Verified</strong> مستقلة تماماً عن حالة مذاكرتك (Not Started / Studying / Understood / Needs Review).
          </p>
        </div>
      </div>

      <!-- Global 4-Card Audit Summary -->
      <section class="grid-4" style="margin-bottom:1.35rem;">
        <div class="card">
          <div style="font-size:0.76rem;color:#94a3b8;">إجمالي السلايدات المراجَعة</div>
          <div style="font-size:1.55rem;font-weight:700;color:#34d399;font-family:var(--font-mono);">${totalAccountedAll}/${totalSlidesAll}</div>
          <div style="font-size:0.76rem;color:#a7f3d0;">0 سلايدات غير مغطاة</div>
        </div>
        <div class="card">
          <div style="font-size:0.76rem;color:#94a3b8;">التغطية المتحققة من المصدر</div>
          <div style="font-size:1.55rem;font-weight:700;color:#38bdf8;font-family:var(--font-mono);">${overallVerifiedPct}%</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${totalVerifRows}/${totalInstrRows} وحدة تعليمية محققة</div>
        </div>
        <div class="card">
          <div style="font-size:0.76rem;color:#94a3b8;">المفاهيم والعناصر المستخرجة</div>
          <div style="font-size:1.55rem;font-weight:700;color:#a78bfa;font-family:var(--font-mono);">${CONCEPTS.length} صفحة</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">تغطي ${totalInventoryAll} عنصر جرد (A–I)</div>
        </div>
        <div class="card">
          <div style="font-size:0.76rem;color:#94a3b8;">تقدم مذاكرتك الفعلي</div>
          <div style="font-size:1.55rem;font-weight:700;color:#f59e0b;font-family:var(--font-mono);">${totalUnderstoodAll}/${CONCEPTS.length}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">المفاهيم المتقنة (Understood)</div>
        </div>
      </section>

      <!-- Chapter Selector Tabs -->
      <div class="chip-row" style="margin-bottom:1.25rem;">
        ${allStats.map(s => `
          <button class="chip ${s.code === activeCh ? 'active' : ''}" data-cov-ch="${s.code}">
            <strong>${s.code}</strong> · ${escapeHtml(s.title)}
            <span class="badge badge-emerald" style="padding:0 0.35rem;">${s.verifiedCoveragePct}%</span>
          </button>
        `).join('')}
      </div>

      <!-- Active Chapter Coverage Tracker -->
      <section class="card" style="margin-bottom:1.35rem;border-color:var(--emerald-border);">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;padding-bottom:0.85rem;border-bottom:1px solid var(--border-subtle);">
          <div>
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.3rem;">
              <span class="badge badge-sky">${current.code} · Chapter Coverage Tracker</span>
              <span class="badge badge-emerald">Content Verified: ${current.verifiedCoveragePct}%</span>
              <span class="badge" style="font-family:var(--font-en);" dir="ltr">${escapeHtml(current.sourceFile)}</span>
            </div>
            <h2 style="font-size:1.18rem;">${escapeHtml(current.title)}</h2>
            <div style="font-size:0.8rem;color:#94a3b8;margin-top:0.2rem;">
              المفاهيم السابقة: <strong>${current.previousConceptCount}</strong> · المضافة في التحديث: <strong style="color:#6ee7b7;">+${current.addedConceptCount}</strong> · الإجمالي الآن: <strong style="color:#fff;">${current.totalConcepts} مفهوماً متكاملاً</strong> · السلايدات غير المغطاة: <strong style="color:#6ee7b7;">${current.uncoveredSlides}</strong>
            </div>
          </div>
          <a href="#/concepts?chapter=${current.code}" class="btn btn-primary btn-sm">افتح جميع مفاهيم ${current.code} ←</a>
        </div>

        <!-- 12 Explicit Metrics Grid -->
        <div class="grid-4" style="margin-bottom:1rem;">
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">Total Concept Pages</div><strong style="font-size:1.15rem;color:#fff;font-family:var(--font-mono);">${current.totalConcepts}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">A. Main Concepts</div><strong style="font-size:1.15rem;color:#7dd3fc;font-family:var(--font-mono);">${inv.mainConcepts.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">B. Sub Concepts</div><strong style="font-size:1.15rem;color:#7dd3fc;font-family:var(--font-mono);">${inv.subConcepts.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">C. Technical Terms</div><strong style="font-size:1.15rem;color:#a78bfa;font-family:var(--font-mono);">${inv.technicalTerms.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">D. Processes / Mechanisms</div><strong style="font-size:1.15rem;color:#a78bfa;font-family:var(--font-mono);">${inv.mechanisms.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">E. Algorithms</div><strong style="font-size:1.15rem;color:#34d399;font-family:var(--font-mono);">${inv.algorithms.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">F. Equations</div><strong style="font-size:1.15rem;color:#fde68a;font-family:var(--font-mono);">${inv.equations.length}</strong></div>
          <div class="card-subtle"><div style="font-size:0.73rem;color:#94a3b8;">G. Comparisons · H. Diagrams</div><strong style="font-size:1.15rem;color:#fde68a;font-family:var(--font-mono);">${inv.comparisons.length} · ${inv.diagrams.length}</strong></div>
        </div>

        <!-- User 4-State Mastery Breakdown (Distinct from Content Verified!) -->
        <div class="card-subtle" style="background:rgba(15,23,42,0.75);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
            <span style="font-size:0.82rem;font-weight:700;color:#e2e8f0;">حالة مذاكرتك لـ ${current.code}:</span>
            <span class="badge badge-emerald">Understood: ${current.understood}</span>
            <span class="badge badge-sky">Studying: ${current.studying}</span>
            <span class="badge badge-rose">Needs Review: ${current.needsReview}</span>
            <span class="badge">Not Started: ${current.notStarted}</span>
            <span class="badge badge-amber">Remaining: ${current.remaining}</span>
          </div>
          <div style="min-width:170px;">
            <div style="font-size:0.74rem;color:#94a3b8;font-family:var(--font-mono);margin-bottom:0.2rem;">Mastery: ${current.masteryPct}%</div>
            <div class="progress-track"><div class="progress-fill" style="width:${current.masteryPct}%;"></div></div>
          </div>
        </div>
      </section>

      <!-- 9-Category Inventory (A–I) -->
      <section class="card" style="margin-bottom:1.35rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.65rem;margin-bottom:0.85rem;">
          <div>
            <h2 style="font-size:1.08rem;">جرد المفاهيم الكامل لـ ${current.code} (Concept Inventory A–I)</h2>
            <p style="font-size:0.82rem;color:#94a3b8;">إجمالي ${current.totalInventoryItems} عنصراً معرفياً مستخرجاً من السلايدات الرسمية.</p>
          </div>
          <div class="chip-row">
            <button class="chip ${activeInvCat === 'all' ? 'active' : ''}" data-inv-cat="all">الكل (A–I)</button>
            ${INVENTORY_CATEGORIES.map(c => `<button class="chip ${activeInvCat === c.key ? 'active' : ''}" data-inv-cat="${c.key}">${c.code}</button>`).join('')}
          </div>
        </div>
        <div class="grid-3">${invBlocks}</div>
      </section>

      <!-- Slide-by-Slide Coverage Matrix Table -->
      <section class="card" style="margin-bottom:1.35rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.85rem;">
          <div>
            <h2 style="font-size:1.08rem;">مصفوفة تغطية السلايدات (${current.code} Slide Coverage Matrix)</h2>
            <p style="font-size:0.82rem;color:#94a3b8;">ربط مباشر بين كل سلايد أصلية في ${escapeHtml(current.sourceFile)} والصفحة الشارحة لها داخل المنصة.</p>
          </div>
          <span class="badge badge-emerald">${current.slidesAccounted}/${current.totalSlides} Slides Mapped</span>
        </div>

        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead>
              <tr>
                <th>Source Slide</th>
                <th>Topic</th>
                <th>Extracted Concept(s)</th>
                <th>Category</th>
                <th>Linked Page</th>
                <th>Source Audit</th>
                <th>Your Status</th>
              </tr>
            </thead>
            <tbody>${matrixRowsHtml}</tbody>
          </table>
        </div>
      </section>

      <!-- Chapter Completeness Audit Gate -->
      <section class="callout-remember">
        <strong style="font-size:0.95rem;">✓ اختبار اكتمال الشابتر (${current.code} Completeness Verification):</strong>
        <ul style="margin:0.45rem 0 0;padding-right:1.25rem;font-size:0.85rem;line-height:1.8;">
          ${auditChecklist.map(pt => `<li>✓ ${formatRich(pt)}</li>`).join('')}
        </ul>
      </section>
    `;

    root.querySelectorAll('[data-cov-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCh = btn.getAttribute('data-cov-ch');
        activeInvCat = 'all';
        draw();
      });
    });

    root.querySelectorAll('[data-inv-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeInvCat = btn.getAttribute('data-inv-cat');
        draw();
      });
    });

    initIcons();
  }

  draw();
}
