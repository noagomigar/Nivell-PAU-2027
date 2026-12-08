import { describe, it, expect } from 'vitest';
import {
  buildRuleStatusMap,
  isCardEligibleForSrsRecommendations,
} from '../eligibility';
import type { CurricularBlock, VerificationStatus } from '../../../types';

describe('isCardEligibleForSrsRecommendations', () => {
  const ruleStatuses: Record<string, VerificationStatus> = {
    'QUI-B1-LEWIS': 'CONFIRMED_2027',
    'BIO-X-PEDIGRI': 'CONFIRMED_2027',
    'QUI-B3-REF': 'REFERENCE_2025',
    'QUI-B4-PEND': 'PENDING_VERIFICATION',
  };

  it('permet targetes amb regles verificades (CONFIRMED_2027 o REFERENCE_2025)', () => {
    expect(
      isCardEligibleForSrsRecommendations({ rule_ids: ['QUI-B1-LEWIS'] }, ruleStatuses)
    ).toBe(true);
    expect(
      isCardEligibleForSrsRecommendations({ rule_ids: ['QUI-B3-REF'] }, ruleStatuses)
    ).toBe(true);
  });

  it('exclou targetes amb regles PENDING_VERIFICATION', () => {
    expect(
      isCardEligibleForSrsRecommendations({ rule_ids: ['QUI-B4-PEND'] }, ruleStatuses)
    ).toBe(false);
  });

  it('exclou targetes amb múltiples regles quan almenys una està PENDING_VERIFICATION', () => {
    expect(
      isCardEligibleForSrsRecommendations(
        { rule_ids: ['QUI-B1-LEWIS', 'QUI-B4-PEND'] },
        ruleStatuses
      )
    ).toBe(false);
  });

  it('permet targetes sense rule_ids o amb una regla absent al mapa', () => {
    expect(
      isCardEligibleForSrsRecommendations({ rule_ids: [] }, ruleStatuses)
    ).toBe(true);
    expect(
      isCardEligibleForSrsRecommendations({ rule_ids: ['REG-INEXISTENT'] }, ruleStatuses)
    ).toBe(true);
  });

  it('funciona amb buildRuleStatusMap a partir de blocs curriculars', () => {
    const blocks: CurricularBlock[] = [
      {
        block_id: 'B1',
        subject: 'QUIMICA',
        order: 1,
        code: 'B1',
        title: 'Bloc 1',
        description: '',
        rules: [
          {
            rule_id: 'R-CONF',
            node_id: 'N1',
            block_id: 'B1',
            title: 'Confirmada',
            description: '',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'none',
            assessment_modes: [],
            source_ref: 'SRC-1',
          },
          {
            rule_id: 'R-PEND',
            node_id: 'N2',
            block_id: 'B1',
            title: 'Pendent',
            description: '',
            verification_status: 'PENDING_VERIFICATION',
            scope_condition: 'none',
            assessment_modes: [],
            source_ref: 'SRC-1',
          },
        ],
      },
    ];

    const map = buildRuleStatusMap(blocks);
    expect(isCardEligibleForSrsRecommendations({ rule_ids: ['R-CONF'] }, map)).toBe(true);
    expect(isCardEligibleForSrsRecommendations({ rule_ids: ['R-CONF', 'R-PEND'] }, map)).toBe(false);
  });
});
