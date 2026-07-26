import React from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ChevronUp } from 'lucide-react';

const ZONE_LABELS = [
  '00: Landing',
  '01: About Me',
  '02: Core AI Research',
  '03: Technical Skills',
  '04: Grammar AI Project',
  '05: IoT Crop Yield',
  '06: Biomedical Vision',
  '07: Education',
  '08: Leadership',
  '09: Terminal CLI',
  '10: Feedback Node',
];

export const ZoneProgressHUD: React.FC = () => {
  const { scrollProgress } = usePortfolioStore();
  const activeZoneIndex = Math.min(10, Math.floor(scrollProgress * 11));

  const scrollToZone = (zoneIndex: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const targetY = (zoneIndex / 10) * totalHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="zone-progress-hud">
      <div className="zone-progress-hud__track">
        {ZONE_LABELS.map((label, index) => {
          const isActive = activeZoneIndex === index;
          return (
            <div
              key={label}
              className={`zone-progress-hud__node ${isActive ? 'zone-progress-hud__node--active' : ''}`}
              onClick={() => scrollToZone(index)}
            >
              <span className="zone-progress-hud__dot" />
              <div className="zone-progress-hud__tooltip">{label}</div>
            </div>
          );
        })}
      </div>

      {scrollProgress > 0.15 && (
        <button
          className="zone-progress-hud__top-btn"
          onClick={scrollToTop}
          title="Return to top"
        >
          <ChevronUp size={16} />
        </button>
      )}
    </aside>
  );
};
