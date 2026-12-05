export type HeroBgPresetId = 1 | 2 | 3 | 4;

export interface HeroBgPresetMeta {
  id: HeroBgPresetId;
  name: string;
  dark: boolean;
  cssClass?: string;
}

export const HERO_BG_PRESETS: HeroBgPresetMeta[] = [
  { id: 1, name: 'Sonar Pulse', dark: true },
  { id: 2, name: 'Gravity Lens', dark: true },
  { id: 3, name: 'Heartbeat Glow', dark: true, cssClass: 'f12' },
  { id: 4, name: 'Dark Glass Cards', dark: true, cssClass: 'f16' },
];
