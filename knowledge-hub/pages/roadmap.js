/**
 * Section A: Learning Roadmap (#/roadmap)
 * Ordered Chapters → Topics → Subtopics with Prerequisites, Outcomes,
 * Slide Refs, and live Mastery Progress Toggles.
 */

import { CURRICULUM } from '../data/curriculum.js';
import { getConcept, getConceptsByChapter } from '../data/concepts.js';
import { getChapterCoverageStats } from '../data/coverage.js';
import { isUnderstood, getConceptStatus, toggleUnderstood } from '../utils/storage.js';
import { escapeHtml, showToast } from '../utils/bidi.js';

export function renderRoadmap(root) {
  function draw() {
    const allConceptIds = CURRICULUM.flatMap(ch => ch.topics.flatMap(t => t.conceptIds));
    const totalDone = allConceptIds.filter(id => isUnderstood(id)).length;
    const overallPct = allConceptIds.length ? Math.round((totalDone / allConceptIds.length) * 100) : 0;

    root.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-sky" style="margin-bottom:0.4rem;">Section A · Learning Roadmap</span>
          <h1 class="page-title">خريطة التعلّم المنطقية للمادة</h1>
          <p class="page-desc">
            مرتّبة بالترتيب الذي يبني الفهم فوق بعضه: من حزم الشبكة والطبقات (<span class="en" dir="ltr">Ch.1</span>) إلى التطبيقات (<span class="en" dir="ltr">Ch.2</span>) والنقل (<span class="en" dir="ltr">Ch.3</span>) وصولاً إلى قلب طبقة الشبكة والتوجيه (<span class="en" dir="ltr">Ch.4</span>). كل درس يوضّح ما تحتاج فهمه قبله وما ستتقنه بعده.
          </p>
        </div>
        <div class="card-subtle" style="min-width:220px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.35rem;">
            <span style="color:#94a3b8;">إجمالي الإتقان</span>
            <strong style="color:#38bdf8;font-family:var(--font-mono);">${totalDone}/${allConceptIds.length} (${overallPct}%)</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%;"></div></div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:1.5rem;">
        ${CURRICULUM.map((ch, chIdx) => {
          const chIds = ch.topics.flatMap(t => t.conceptIds);
          const chDone = chIds.filter(id => isUnderstood(id)).length;
          const chPct = chIds.length ? Math.round((chDone / chIds.length) * 100) : 0;
          const cov = getChapterCoverageStats(ch.code, getConceptsByChapter(ch.code), getConceptStatus);

          return `
            <section class="card" style="display:flex;flex-direction:column;gap:1rem;">
              <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:0.75rem;padding-bottom:0.85rem;border-bottom:1px solid var(--border-subtle);">
                <div>
                  <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.3rem;">
                    <span class="badge badge-sky">المرحلة ${chIdx + 1} · ${ch.code}</span>
                    <span class="badge">${ch.slidesCount} سلايد رسمي</span>
                    <span class="badge badge-emerald">Content Verified: ${cov ? cov.verifiedCoveragePct : 100}%</span>
                    <span class="badge">${chDone}/${chIds.length} Understood</span>
                  </div>
                  <h2 style="font-size:1.18rem;">${escapeHtml(ch.title)}</h2>
                  <div class="ltr-box" style="font-size:0.8rem;color:#94a3b8;margin-top:0.15rem;">${escapeHtml(ch.enTitle)} · ${escapeHtml(ch.slidesFile)}</div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.45rem;min-width:170px;">
                  <div style="width:100%;">
                    <div style="font-size:0.75rem;color:#94a3b8;text-align:left;font-family:var(--font-mono);margin-bottom:0.25rem;">${chPct}% متقن</div>
                    <div class="progress-track"><div class="progress-fill" style="width:${chPct}%;"></div></div>
                  </div>
                  <a href="#/coverage?ch=${ch.code}" class="link-pill" style="font-size:0.74rem;padding:0.2rem 0.6rem;">📊 Coverage Tracker & مصفوفة السلايدات ←</a>
                </div>
              </div>

              <p style="font-size:0.9rem;color:#cbd5e1;line-height:1.85;">${escapeHtml(ch.summary)}</p>

              <div style="display:flex;flex-direction:column;gap:0.9rem;">
                ${ch.topics.map((topic, tIdx) => {
                  const prereqHtml = topic.prerequisites.length
                    ? topic.prerequisites.map(pid => {
                        const pc = getConcept(pid);
                        if (!pc) return '';
                        const ok = isUnderstood(pid);
                        return `<a href="#/concept/${pc.id}" class="link-pill" style="font-size:0.76rem;padding:0.22rem 0.55rem;${ok ? 'border-color:var(--emerald-border);color:#a7f3d0;' : ''}">${ok ? '✓ ' : '← '}${escapeHtml(pc.title)}</a>`;
                      }).join('')
                    : `<span class="badge badge-emerald">لا توجد متطلبات سابقة — نقطة بداية ممتازة</span>`;

                  const conceptsHtml = topic.conceptIds.map(cid => {
                    const c = getConcept(cid);
                    if (!c) return '';
                    const st = getConceptStatus(cid);
                    const done = st === 'understood';
                    const studying = st === 'studying';
                    const weak = st === 'needs_review';
                    return `
                      <div class="card-subtle" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.72rem 0.9rem;${done ? 'border-color:var(--emerald-border);' : ''}">
                        <a href="#/concept/${c.id}" style="min-width:0;flex:1;">
                          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                            <strong style="font-size:0.88rem;color:#f8fafc;">${escapeHtml(c.title)}</strong>
                            <span style="font-size:0.78rem;color:#94a3b8;">— ${escapeHtml(c.arTitle)}</span>
                            ${c.verified ? '<span class="badge badge-emerald" style="font-size:0.68rem;">Verified ✓</span>' : ''}
                            ${studying ? '<span class="badge badge-sky" style="font-size:0.68rem;">Studying</span>' : ''}
                            ${weak ? '<span class="badge badge-rose" style="font-size:0.68rem;">Needs Review</span>' : ''}
                          </div>
                          <div style="font-size:0.79rem;color:#94a3b8;margin-top:0.2rem;">${escapeHtml(c.shortSummary)}</div>
                        </a>
                        <button class="btn btn-sm ${done ? 'btn-emerald' : ''}" data-toggle-done="${c.id}" title="تبديل حالة الفهم">
                          ${done ? '✓ Understood' : 'علّم كمفهوم'}
                        </button>
                      </div>`;
                  }).join('');

                  return `
                    <div class="card-subtle" style="background:rgba(13,19,33,0.75);padding:1rem 1.15rem;display:flex;flex-direction:column;gap:0.75rem;">
                      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
                        <div>
                          <div style="font-size:0.96rem;font-weight:700;color:#fff;">${chIdx + 1}.${tIdx + 1} · ${escapeHtml(topic.title)}</div>
                          <div class="ltr-box" style="font-size:0.76rem;color:#94a3b8;">${escapeHtml(topic.enTitle)}</div>
                        </div>
                        <span class="badge">${escapeHtml(topic.slides)}</span>
                      </div>

                      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;font-size:0.8rem;">
                        <span style="color:#94a3b8;font-weight:600;">قبل أن تبدأ (Prerequisites):</span>
                        ${prereqHtml}
                      </div>

                      <div style="font-size:0.82rem;color:#cbd5e1;background:rgba(56,189,248,0.05);border:1px solid rgba(56,189,248,0.12);border-radius:8px;padding:0.65rem 0.85rem;">
                        <div style="font-weight:700;color:#bae6fd;margin-bottom:0.3rem;">ماذا ستتقن بعد هذا الموضوع؟</div>
                        <ul style="margin:0;padding-right:1.15rem;line-height:1.75;">
                          ${topic.outcomes.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
                        </ul>
                      </div>

                      <div style="display:flex;flex-direction:column;gap:0.5rem;">
                        ${conceptsHtml}
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </section>`;
        }).join('')}
      </div>
    `;

    root.querySelectorAll('[data-toggle-done]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-toggle-done');
        const nowDone = toggleUnderstood(id);
        showToast(nowDone ? '✓ تم تسجيل المفهوم كمفهوم' : 'تم إلغاء علامة الفهم');
        draw();
      });
    });
  }

  draw();
}
