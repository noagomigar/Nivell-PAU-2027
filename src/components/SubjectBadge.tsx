import React from 'react';
import { SubjectId } from '../types';
import { FlaskConical, Dna, Compass } from 'lucide-react';

interface SubjectBadgeProps {
  subject: SubjectId;
  size?: 'sm' | 'md';
}

export const SubjectBadge: React.FC<SubjectBadgeProps> = ({ subject, size = 'md' }) => {
  switch (subject) {
    case 'QUIMICA':
      return (
        <span
          className="badge badge-chem"
          style={{ fontSize: size === 'sm' ? '0.7rem' : '0.75rem' }}
        >
          <FlaskConical size={size === 'sm' ? 11 : 13} />
          Química
        </span>
      );
    case 'BIOLOGIA':
      return (
        <span
          className="badge badge-bio"
          style={{ fontSize: size === 'sm' ? '0.7rem' : '0.75rem' }}
        >
          <Dna size={size === 'sm' ? 11 : 13} />
          Biologia
        </span>
      );
    case 'MATEMATIQUES':
      return (
        <span
          className="badge badge-math"
          style={{ fontSize: size === 'sm' ? '0.7rem' : '0.75rem' }}
        >
          <Compass size={size === 'sm' ? 11 : 13} />
          Matemàtiques (suport)
        </span>
      );
  }
};
