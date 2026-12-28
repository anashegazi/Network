/**
 * Unified Exhaustive Concept Library Index (39 Complete Verified Concepts)
 * Covers 100% of all 283 official slides across Chapters 1, 2, 3, and 4!
 */

import { CONCEPTS_CORE } from './concepts_core.js';
import { CONCEPTS_ROUTING } from './concepts_routing.js';
import { CONCEPTS_COMPLETE_CH123 } from './concepts_complete_ch123.js';
import { CONCEPTS_COMPLETE_CH4 } from './concepts_complete_ch4.js';
import { CONCEPT_ENRICHMENT } from './concepts_enrichment.js';

const RAW_ALL = [
  ...CONCEPTS_CORE,
  ...CONCEPTS_ROUTING,
  ...CONCEPTS_COMPLETE_CH123,
  ...CONCEPTS_COMPLETE_CH4
].map(c => {
  const extra = CONCEPT_ENRICHMENT[c.id];
  return extra ? { ...c, ...extra } : { verified: true, ...c };
});

const RAW_MAP = new Map(RAW_ALL.map(c => [c.id, c]));

// Strict pedagogical curriculum order across Ch.1 → Ch.2 → Ch.3 → Ch.4
const ORDERED_IDS = [
  // Ch.1 (6 concepts — Slides 1-1 → 1-53)
  'internet-and-protocols',
  'network-edge-access',
  'physical-media',
  'packet-switching',
  'delay-throughput',
  'protocol-layering',

  // Ch.2 (7 concepts — Slides 2-1 → 2-52)
  'app-architectures-requirements',
  'sockets-addressing',
  'http-web',
  'http-messages-status',
  'cookies-web-caching',
  'email-smtp-imap',
  'dns-system',

  // Ch.3 (6 concepts — Slides 3-1 → 3-57)
  'transport-services-actions',
  'udp-checksum',
  'rdt-principles',
  'tcp-reliability',
  'tcp-flow-and-connection',
  'tcp-congestion-control',

  // Ch.4 (20 concepts — Slides 4-1 → 4-121)
  'forwarding',
  'network-service-and-sdn',
  'forwarding-table',
  'longest-prefix-matching',
  'switching-fabrics',
  'router-architecture-hol',
  'network-neutrality',
  'ipv4-datagram-format',
  'ipv4-subnetting-cidr',
  'dhcp-dora',
  'nat-translation',
  'ipv6-tunneling',
  'routing',
  'link-state-dijkstra',
  'distance-vector-bellman-ford',
  'autonomous-system',
  'intra-as-routing',
  'inter-as-routing',
  'hot-potato-routing',
  'icmp-protocol'
];

export const CONCEPTS = ORDERED_IDS
  .map(id => RAW_MAP.get(id))
  .filter(Boolean);

export const CONCEPT_MAP = new Map(CONCEPTS.map(c => [c.id, c]));

export function getConcept(id) {
  return CONCEPT_MAP.get(id) || null;
}

export function getConceptsByChapter(chapterCode) {
  return CONCEPTS.filter(c => c.chapter === chapterCode);
}
