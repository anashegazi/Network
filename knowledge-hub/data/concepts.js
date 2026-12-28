import { CONCEPTS_CORE } from './concepts_core.js';
import { CONCEPTS_ROUTING } from './concepts_routing.js';

export const CONCEPTS = [
  ...CONCEPTS_CORE,
  ...CONCEPTS_ROUTING
];

export const CONCEPT_MAP = new Map(CONCEPTS.map(c => [c.id, c]));

export function getConcept(id) {
  return CONCEPT_MAP.get(id) || null;
}
