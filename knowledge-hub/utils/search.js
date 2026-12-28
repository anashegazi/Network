/**
 * Global Bilingual Instant Search Engine (Arabic & English)
 * Indexes Concepts, Protocols, Comparisons, Glossary Terms, Diagrams & How-Concepts-Connect Q&As.
 */

import { CONCEPTS } from '../data/concepts.js';
import { PROTOCOLS, PROTOCOL_COMPARISONS } from '../data/protocols.js';
import { GLOSSARY } from '../data/glossary.js';
import { HOW_CONCEPTS_CONNECT } from '../data/graph.js';
import { DIAGRAM_LIST } from '../diagrams/registry.js';

function normalize(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '');
}

let cachedIndex = null;

function buildIndex() {
  if (cachedIndex) return cachedIndex;
  const items = [];

  for (const c of CONCEPTS) {
    items.push({
      kind: 'مفهوم',
      badgeClass: 'badge-sky',
      title: c.title,
      subtitle: `${c.arTitle} · ${c.slideRef}`,
      href: `#/concept/${c.id}`,
      haystack: normalize(`${c.title} ${c.arTitle} ${c.shortSummary} ${c.definition} ${c.chapter} ${c.slideRef}`)
    });
  }

  for (const p of PROTOCOLS) {
    items.push({
      kind: 'بروتوكول',
      badgeClass: 'badge-violet',
      title: `${p.name} — ${p.fullName}`,
      subtitle: `${p.layer} · ${p.port}`,
      href: `#/protocol/${p.id}`,
      haystack: normalize(`${p.name} ${p.fullName} ${p.definition} ${p.routingAlgorithm} ${p.port} ${p.layer}`)
    });
  }

  for (const cmp of PROTOCOL_COMPARISONS) {
    items.push({
      kind: 'مقارنة',
      badgeClass: 'badge-amber',
      title: cmp.title,
      subtitle: cmp.arTitle,
      href: `#/compare/${cmp.id}`,
      haystack: normalize(`${cmp.title} ${cmp.arTitle} ${cmp.whyTheyDiffer}`)
    });
  }

  for (const d of DIAGRAM_LIST) {
    items.push({
      kind: 'رسم تفاعلي',
      badgeClass: 'badge-emerald',
      title: d.title,
      subtitle: `${d.arTitle} · ${d.slideRef}`,
      href: `#/visual/${d.id}`,
      haystack: normalize(`${d.title} ${d.arTitle} ${d.desc} ${d.chapter}`)
    });
  }

  for (const q of HOW_CONCEPTS_CONNECT) {
    items.push({
      kind: 'ربط مفاهيم',
      badgeClass: 'badge-sky',
      title: q.arQuestion,
      subtitle: q.question,
      href: `#/connections?qa=${q.id}`,
      haystack: normalize(`${q.question} ${q.arQuestion} ${q.answer}`)
    });
  }

  for (const g of GLOSSARY) {
    const cleanSnippet = g.explanation.replace(/[`*]/g, '').slice(0, 88) + '…';
    items.push({
      kind: 'قاموس',
      badgeClass: '',
      title: `${g.term} (${g.ar})`,
      subtitle: cleanSnippet,
      href: `#/glossary?q=${encodeURIComponent(g.term)}`,
      haystack: normalize(`${g.term} ${g.ar} ${g.explanation} ${g.example}`)
    });
  }

  cachedIndex = items;
  return items;
}

export function searchKnowledgeHub(rawQuery, limit = 16) {
  const q = normalize(rawQuery).trim();
  const idx = buildIndex();
  if (!q) {
    // Return top exemplar starting points when search opens empty
    return idx.slice(0, 8);
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const hits = [];
  for (const item of idx) {
    let score = 0;
    const titleNorm = normalize(item.title);
    if (titleNorm.includes(q)) score += 10;
    let allMatch = true;
    for (const t of tokens) {
      if (item.haystack.includes(t)) {
        score += titleNorm.includes(t) ? 4 : 1;
      } else {
        allMatch = false;
        break;
      }
    }
    if (allMatch && score > 0) {
      hits.push({ ...item, score });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}
