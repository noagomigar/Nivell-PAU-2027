import React from 'react';
import { ScreenId } from '../types';
import { STUDY_SUMMARY } from '../data/mockData';
import { Home, Calendar, BookOpen, Zap, Layers, BarChart3, LucideIcon } from 'lucide-react';

interface NavigationProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

interface NavItemDef {
  id: ScreenId;
  label: string;
  icon: LucideIcon;
  badgeCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({ currentScreen, onNavigate }) => {
  const items: NavItemDef[] = [
    { id: 'inici', label: 'Inici', icon: Home },
    { id: 'planificador', label: 'Pla PAU', icon: Calendar },
    { id: 'temari', label: 'Temari', icon: BookOpen },
    { id: 'estudi-rapid', label: 'Estudi ràpid', icon: Zap },
    { id: 'targetes', label: 'Targetes', icon: Layers, badgeCount: STUDY_SUMMARY.cardsDueToday },
    { id: 'progres', label: 'Progrés', icon: BarChart3 }
  ];

  return (
    <>
      {/* Barra de navegació superior per a escriptori */}
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-badge" onClick={() => onNavigate('inici')} style={{ cursor: 'pointer' }}>
            <div className="brand-symbol">N</div>
            <div>
              <div className="brand-title">Nivell PAU 2027</div>
              <div className="brand-subtitle">Química · Biologia · Matemàtiques</div>
            </div>
          </div>

          <nav
            aria-label="Navegació principal d'escriptori"
            style={{
              display: 'none',
              gap: '0.4rem',
              alignItems: 'center'
            }}
            className="desktop-nav"
          >
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--chem-primary)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--chem-soft)' : 'transparent',
                    border: isActive ? '1px solid var(--chem-border)' : '1px solid transparent',
                    transition: 'all var(--transition-fast)'
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{item.label}</span>
                  {item.badgeCount && (
                    <span
                      style={{
                        backgroundColor: isActive ? 'var(--chem-primary)' : 'var(--border-medium)',
                        color: isActive ? 'var(--text-inverse)' : 'var(--text-secondary)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.4rem',
                        borderRadius: 'var(--radius-full)'
                      }}
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Estil responsive per a activar desktop-nav a partir de 768px */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .bottom-nav {
            display: none !important;
          }
        }
      `}</style>

      {/* Barra de navegació inferior flotant per a mòbil */}
      <nav className="bottom-nav" aria-label="Navegació principal mòbil">
        <div className="bottom-nav-inner">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className="nav-icon-wrapper" style={{ position: 'relative' }}>
                  <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                  {item.badgeCount && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '-3px',
                        right: '-6px',
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--chem-primary)',
                        color: '#FFFFFF',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
