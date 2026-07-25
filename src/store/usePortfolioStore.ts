import { create } from 'zustand';

export interface TerminalLine {
  text: string;
  type?: 'success' | 'error' | 'link' | 'normal' | 'info';
  linkUrl?: string;
}

interface PortfolioState {
  isLoaded: boolean;
  loadingProgress: number;
  activeZone: number;
  scrollProgress: number;
  terminalOpen: boolean;
  terminalHistory: TerminalLine[];
  prefersReducedMotion: boolean;
  setLoadingProgress: (progress: number) => void;
  setLoaded: (loaded: boolean) => void;
  setActiveZone: (zone: number) => void;
  setScrollProgress: (progress: number) => void;
  setTerminalOpen: (open: boolean) => void;
  addTerminalHistory: (line: TerminalLine) => void;
  clearTerminalHistory: () => void;
  setPrefersReducedMotion: (prefers: boolean) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  isLoaded: false,
  loadingProgress: 0,
  activeZone: 0,
  scrollProgress: 0,
  terminalOpen: false,
  terminalHistory: [
    { text: 'SPATIAL AI LABORATORY BOOT SEQUENCE v1.2.0', type: 'info' },
    { text: 'SYSTEM STABLE. SECURE LINK ESTABLISHED WITH USER.', type: 'info' },
    { text: 'Type "help" to display available commands.', type: 'success' },
  ],
  prefersReducedMotion: typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false,
  setLoadingProgress: (progress) => set({ loadingProgress: Math.min(100, Math.max(0, progress)) }),
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  setActiveZone: (zone) => set({ activeZone: zone }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setTerminalOpen: (open) => set({ terminalOpen: open }),
  addTerminalHistory: (line) =>
    set((state) => ({ terminalHistory: [...state.terminalHistory, line] })),
  clearTerminalHistory: () => set({ terminalHistory: [] }),
  setPrefersReducedMotion: (prefers) => set({ prefersReducedMotion: prefers }),
}));
