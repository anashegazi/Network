/**
 * LocalStorage State, Mastery, Bookmarks, Weak Concepts,
 * Spaced Repetition (SM-2 Lite) & JSON Export / Import
 */

const STORAGE_KEY = 'cn_knowledge_hub_v1';

function defaultState() {
  return {
    version: 1,
    understood: {},   // { [conceptId]: timestamp }
    studying: {},     // { [conceptId]: timestamp }
    bookmarks: {},    // { ["concept:dijkstra" | "protocol:ospf"]: timestamp }
    weak: {},         // { [conceptId]: timestamp }
    sr: {},           // { [conceptId]: { intervalDays, ease, reps, nextDue } }
    recent: [],       // [{ type, id, title, at }]
    selfExplain: {}   // { [conceptId]: { note, checkedCount, total, updatedAt } }
  };
}

let state = loadFromDisk();
const listeners = new Set();

function loadFromDisk() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch (e) {
    return defaultState();
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  listeners.forEach(fn => {
    try { fn(state); } catch (err) {}
  });
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return state;
}

export function isUnderstood(conceptId) {
  return Boolean(state.understood[conceptId]);
}

export function isStudying(conceptId) {
  return Boolean(state.studying && state.studying[conceptId]);
}

export function getConceptStatus(conceptId) {
  if (state.understood[conceptId]) return 'understood';
  if (state.weak[conceptId]) return 'needs_review';
  if (state.studying && state.studying[conceptId]) return 'studying';
  return 'not_started';
}

export function setConceptStatus(conceptId, status) {
  if (!state.studying) state.studying = {};
  delete state.understood[conceptId];
  delete state.studying[conceptId];
  delete state.weak[conceptId];
  if (status === 'understood') state.understood[conceptId] = Date.now();
  else if (status === 'studying') state.studying[conceptId] = Date.now();
  else if (status === 'needs_review') state.weak[conceptId] = Date.now();
  persist();
  return status;
}

export function toggleUnderstood(conceptId) {
  if (!state.studying) state.studying = {};
  if (state.understood[conceptId]) {
    delete state.understood[conceptId];
  } else {
    state.understood[conceptId] = Date.now();
    delete state.weak[conceptId];
    delete state.studying[conceptId];
  }
  persist();
  return Boolean(state.understood[conceptId]);
}

export function isWeak(conceptId) {
  return Boolean(state.weak[conceptId]);
}

export function toggleWeak(conceptId) {
  if (!state.studying) state.studying = {};
  if (state.weak[conceptId]) {
    delete state.weak[conceptId];
  } else {
    state.weak[conceptId] = Date.now();
    delete state.understood[conceptId];
    delete state.studying[conceptId];
  }
  persist();
  return Boolean(state.weak[conceptId]);
}

export function isBookmarked(key) {
  return Boolean(state.bookmarks[key]);
}

export function toggleBookmark(key) {
  if (state.bookmarks[key]) {
    delete state.bookmarks[key];
  } else {
    state.bookmarks[key] = Date.now();
  }
  persist();
  return Boolean(state.bookmarks[key]);
}

export function recordVisit(type, id, title) {
  state.recent = [
    { type, id, title, at: Date.now() },
    ...state.recent.filter(item => !(item.type === type && item.id === id))
  ].slice(0, 8);
  persist();
}

export function saveExplainAttempt(conceptId, note, checkedCount, total) {
  state.selfExplain[conceptId] = { note, checkedCount, total, updatedAt: Date.now() };
  persist();
}

/**
 * Spaced Repetition Review (rating: 'again' | 'hard' | 'good' | 'easy')
 */
export function recordSpacedReview(conceptId, rating) {
  const prev = state.sr[conceptId] || { intervalDays: 0, ease: 2.5, reps: 0, nextDue: 0 };
  let { intervalDays, ease, reps } = prev;

  if (rating === 'again') {
    reps = 0;
    intervalDays = 0.01; // ~15 minutes later
    ease = Math.max(1.3, ease - 0.2);
    state.weak[conceptId] = Date.now();
  } else if (rating === 'hard') {
    reps += 1;
    intervalDays = Math.max(1, intervalDays ? Math.round(intervalDays * 1.2) : 1);
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === 'good') {
    reps += 1;
    if (reps === 1) intervalDays = 1;
    else if (reps === 2) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * ease);
    state.understood[conceptId] = Date.now();
    delete state.weak[conceptId];
  } else if (rating === 'easy') {
    reps += 1;
    intervalDays = reps === 1 ? 4 : Math.round(Math.max(3, intervalDays) * ease * 1.3);
    ease = Math.min(3.0, ease + 0.15);
    state.understood[conceptId] = Date.now();
    delete state.weak[conceptId];
  }

  const nextDue = Date.now() + intervalDays * 24 * 60 * 60 * 1000;
  state.sr[conceptId] = { intervalDays, ease: Number(ease.toFixed(2)), reps, nextDue };
  persist();
  return state.sr[conceptId];
}

export function getDueConcepts(allConceptIds) {
  const now = Date.now();
  return allConceptIds.filter(id => {
    const rec = state.sr[id];
    if (!rec) return Boolean(state.weak[id]); // weak concepts are immediately due
    return rec.nextDue <= now;
  });
}

export function exportProgressJson() {
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(jsonStr) {
  const parsed = JSON.parse(jsonStr);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('صيغة JSON غير صالحة');
  }
  state = {
    ...defaultState(),
    understood: parsed.understood && typeof parsed.understood === 'object' ? parsed.understood : {},
    studying: parsed.studying && typeof parsed.studying === 'object' ? parsed.studying : {},
    bookmarks: parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : {},
    weak: parsed.weak && typeof parsed.weak === 'object' ? parsed.weak : {},
    sr: parsed.sr && typeof parsed.sr === 'object' ? parsed.sr : {},
    recent: Array.isArray(parsed.recent) ? parsed.recent.slice(0, 8) : [],
    selfExplain: parsed.selfExplain && typeof parsed.selfExplain === 'object' ? parsed.selfExplain : {}
  };
  persist();
}

export function resetAllProgress() {
  state = defaultState();
  persist();
}
