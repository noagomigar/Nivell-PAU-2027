import React from 'react';
import { Info } from 'lucide-react';

interface PlaceholderNoticeProps {
  phase: string;
  title: string;
  description: string;
}

export const PlaceholderNotice: React.FC<PlaceholderNoticeProps> = ({
  phase,
  title,
  description
}) => {
  return (
    <div className="placeholder-notice" role="note">
      <Info size={18} style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginTop: '2px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="placeholder-tag">{phase}</span>
          <strong style={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>{title}</strong>
        </div>
        <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{description}</p>
      </div>
    </div>
  );
};
