/**
 * BiDi, Math (KaTeX), Lucide Icons & Toast Utilities
 */

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function en(term) {
  return `<span class="en" dir="ltr">${term}</span>`;
}

/**
 * Converts lightweight inline markdown (**bold** and `LTR code`) inside trusted data strings
 * while preserving existing HTML tags and KaTeX $...$ expressions.
 */
export function formatRich(str = '') {
  return String(str)
    .replace(/`([^`]+)`/g, (_, code) => `<code class="en" dir="ltr">${escapeHtml(code)}</code>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

export function scopeBadge(scope = 'syllabus') {
  if (scope === 'extra') {
    return `<span class="badge badge-amber" title="معلومة إضافية مساعدة للفهم خارج السلايدات الأساسية">سياق إضافي للفهم</span>`;
  }
  return `<span class="badge badge-emerald" title="موجود ومؤكّد في السلايدات الرسمية للمنهج">مطلوب في المنهج</span>`;
}

export function renderMath(rootEl) {
  if (!rootEl || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(rootEl, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  } catch (e) {
    // Graceful fallback if KaTeX hasn't finished deferred load
  }
}

export function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
  }
}

let toastTimer = null;
export function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}
