export interface HubPack {
  meta: { title: string; description: string };
  ui: {
    skip: string; navRoadmap: string; navHow: string; navFinal: string; theme: string; themeMenu: string; langMenu: string;
    kicker: string; heroA: string; heroBoom: string; heroB: string; heroSub: string; ctaStart: string; ctaRoadmap: string;
    mascotAlt: string; rmTitle: string; rmSub: string; filters: string; whereGroup: string; all: string; browser: string; app: string;
    difficulty: string; allTiers: string; onlyLive: string; count1: string; countN: string; empty: string;
    howTitle: string; s1t: string; s1p: string; s2t: string; s2p: string; s3t: string; s3p: string;
    finalKicker: string; finalTitle: string; finalP: string; idea1b: string; idea1: string; idea2b: string; idea2: string;
    idea3b: string; idea3: string; idea4b: string; idea4: string; finalMuted: string;
    footA: string; footB: string; close: string;
    live: string; next: string; round: string; level: string;
    dDifficulty: string; dWhere: string; dRuns: string; dBuild: string; dNote: string; dStart: string; dSoonNext: string; dSoonRound: string;
    colBrowser: string; colApp: string; levelAria: string;
    themes: Record<'system' | 'papel' | 'noche' | 'menta' | 'matrix' | 'uva' | 'chicle' | 'oceano', string>;
  };
  mascot: string[];
  tiers: Record<number, { name: string; blurb: string }>;
  langs: Record<string, { name?: string; why: string; runs: string; build: string; note?: string }>;
}
