/**
 * Hash-based SPA Router (100% compatible with GitHub Pages & local static hosting)
 */

export function parseRoute(hashStr = window.location.hash) {
  const cleaned = (hashStr || '').replace(/^#\/?/, '').trim();
  if (!cleaned) return { name: 'dashboard', param: null, query: {} };

  const [pathPart, queryPart] = cleaned.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const query = {};

  if (queryPart) {
    for (const pair of queryPart.split('&')) {
      const [k, v] = pair.split('=');
      if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    }
  }

  return {
    name: parts[0] || 'dashboard',
    param: parts[1] ? decodeURIComponent(parts[1]) : null,
    query
  };
}

export function navigate(path) {
  const normalized = path.startsWith('#') ? path : `#/${path.replace(/^\/+/, '')}`;
  if (window.location.hash === normalized) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = normalized;
  }
}
