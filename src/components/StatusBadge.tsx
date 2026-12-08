import React from 'react';
import { VerificationStatus, ScopeCondition } from '../types';
import { CheckCircle2, AlertCircle, Clock, ShieldAlert, BookOpen, HelpCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: VerificationStatus;
  condition?: ScopeCondition;
  difficultyCap?: 'basic' | 'intermediate';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  condition,
  difficultyCap
}) => {
  let badgeClass = 'badge-pending';
  let label = 'Pendent de verificació';
  let Icon = Clock;

  switch (status) {
    case 'CONFIRMED_2027':
      badgeClass = 'badge-confirmed';
      label = 'Confirmat PAU 2027';
      Icon = CheckCircle2;
      break;
    case 'OFFICIAL_CURRENT':
      badgeClass = 'badge-confirmed';
      label = 'Oficial vigent';
      Icon = CheckCircle2;
      break;
    case 'REFERENCE_2025':
      badgeClass = 'badge-ref2025';
      label = 'Referència 2025';
      Icon = AlertCircle;
      break;
    case 'SUPPORT_ONLY':
      badgeClass = 'badge-nuance';
      label = 'Material de suport';
      Icon = BookOpen;
      break;
    case 'EXCLUDED_2027':
      badgeClass = 'badge-pending';
      label = 'Exclòs PAU 2027';
      Icon = ShieldAlert;
      break;
    case 'NEEDS_REVIEW':
      badgeClass = 'badge-pending';
      label = 'Cal revisar';
      Icon = HelpCircle;
      break;
    case 'PENDING_VERIFICATION':
    default:
      badgeClass = 'badge-pending';
      label = 'Pendent de verificació';
      Icon = Clock;
      break;
  }

  return (
    <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
      <span className={`badge ${badgeClass}`}>
        <Icon size={12} strokeWidth={2.5} />
        {label}
      </span>
      {condition && condition !== 'none' && (
        <span className="badge badge-nuance" title="Aquest contingut té condicions específiques de tasca o profunditat">
          Amb matisos
        </span>
      )}
      {difficultyCap && (
        <span className="badge badge-pending" title="Tope conservador de dificultat">
          Tope {difficultyCap === 'basic' ? 'bàsic' : 'intermedi'}
        </span>
      )}
    </div>
  );
};
