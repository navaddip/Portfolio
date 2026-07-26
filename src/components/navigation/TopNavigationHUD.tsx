import React, { useState } from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { Terminal, Layers, User, Award, Code, GraduationCap, Mail, Sparkles, Type } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Landing', zone: 0, icon: Sparkles },
  { label: 'About', zone: 1, icon: User },
  { label: 'Research', zone: 2, icon: Code },
  { label: 'Skills', zone: 3, icon: Layers },
  { label: 'Projects', zone: 4, icon: Award },
  { label: 'Education', zone: 7, icon: GraduationCap },
  { label: 'Terminal', zone: 9, icon: Terminal },
  { label: 'Contact', zone: 10, icon: Mail },
];

const FONT_THEMES = [
  { id: 'cyber', label: 'Cyber AI' },
  { id: 'matrix', label: 'Matrix' },
  { id: 'modern', label: 'Modern' },
  { id: 'outfit', label: 'Executive' },
] as const;

export const TopNavigationHUD: React.FC = () => {
  const { scrollProgress } = usePortfolioStore();
  const [themeIndex, setThemeIndex] = useState(0);
  const activeZoneIndex = Math.min(10, Math.floor(scrollProgress * 11));

  const handleNavClick = (targetZone: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;

    // Calculate exact scroll Y for target zone (11 total zones from 0 to 10)
    const targetY = (targetZone / 10) * totalHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleCycleFontTheme = () => {
    const nextIdx = (themeIndex + 1) % FONT_THEMES.length;
    setThemeIndex(nextIdx);
    document.documentElement.setAttribute('data-font-theme', FONT_THEMES[nextIdx].id);
  };

  const currentFontTheme = FONT_THEMES[themeIndex];

    const scrollPercent = Math.round(scrollProgress * 100);

    return (
      <header className="top-hud">
        <div className="top-hud__brand">
          <span className="top-hud__status-dot" />
          <span className="top-hud__title">NAVADDIP // AI LAB</span>
          <span className="top-hud__badge">ZONE 0{activeZoneIndex}</span>
          <span
            className="top-hud__badge"
            style={{
              background: 'rgba(0, 191, 255, 0.12)',
              borderColor: 'rgba(0, 191, 255, 0.3)',
              color: 'var(--electric-blue)',
            }}
          >
            {scrollPercent}%
          </span>
        </div>

      <nav className="top-hud__nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.zone === 4
              ? activeZoneIndex >= 4 && activeZoneIndex <= 6
              : activeZoneIndex === item.zone;

          return (
            <button
              key={item.label}
              className={`top-hud__link ${isActive ? 'top-hud__link--active' : ''}`}
              onClick={() => handleNavClick(item.zone)}
              title={`Jump to ${item.label}`}
            >
              <Icon size={13} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          className="top-hud__link"
          onClick={handleCycleFontTheme}
          title={`Current Font Theme: ${currentFontTheme.label}. Click to cycle fonts.`}
          style={{ borderLeft: '1px solid rgba(255,255,255,0.15)', paddingLeft: '0.65rem' }}
        >
          <Type size={13} color="var(--gold-accent)" />
          <span style={{ color: 'var(--gold-accent)', fontWeight: 600 }}>{currentFontTheme.label}</span>
        </button>
      </nav>
    </header>
  );
};
