/**
 * eligibility.ts — Elegibilitat pura de targetes per a recomanacions SRS.
 *
 * Les targetes vinculades a regles `PENDING_VERIFICATION` continuen visibles i
 * accessibles lliurement al catàleg, però s'exclouen de les recomanacions SRS
 * fins que el seu contingut estigui verificat (decisió aprovada 29/11/2026).
 *
 * Nota: El tractament específic de `EXCLUDED_2027` en targetes queda pendent
 * de decisió formal i no s'introdueix aquí com a regla aprovada.
 */

import type { CurricularBlock, Flashcard, VerificationStatus } from '../../types';

export type RuleStatusLookup =
  | ReadonlyMap<string, VerificationStatus>
  | Readonly<Record<string, VerificationStatus>>;

/** Construeix un mapa `rule_id -> verification_status` a partir dels blocs del temari. */
export function buildRuleStatusMap(
  blocks: readonly CurricularBlock[]
): Map<string, VerificationStatus> {
  const map = new Map<string, VerificationStatus>();
  for (const block of blocks) {
    for (const rule of block.rules) {
      map.set(rule.rule_id, rule.verification_status);
    }
  }
  return map;
}

/**
 * Indica si una targeta és elegible per aparèixer a les recomanacions SRS.
 * Retorna `false` si qualsevol de les seves `rule_ids` té estat `PENDING_VERIFICATION`.
 */
export function isCardEligibleForSrsRecommendations(
  card: Pick<Flashcard, 'rule_ids'>,
  ruleStatuses: RuleStatusLookup
): boolean {
  for (const ruleId of card.rule_ids) {
    const status =
      ruleStatuses instanceof Map
        ? ruleStatuses.get(ruleId)
        : (ruleStatuses as Readonly<Record<string, VerificationStatus | undefined>>)[ruleId];

    if (status === 'PENDING_VERIFICATION') {
      return false;
    }
  }
  return true;
}
