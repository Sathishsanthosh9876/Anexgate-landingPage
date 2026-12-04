export type HeroBgPresetId = number;

export interface HeroBgPresetMeta {
  id: number;
  name: string;
  dark: boolean;
  cssClass?: string;
}

const RAW_LIST = (
  'Liquid Chrome*|Neon Plasma*|Aurora Veil*|Warp Tunnel*|Voronoi Neon*|Julia Fractal*|Silk Waves|Holo Foil|Ink Marble|Gyroid Grid*|Hex Pulse*|Sonar Pulse*|Lightning*|Metaballs*|Chroma Ribbons*|Star Nebula*|Digital Rain*|Bokeh Sparkle|Caustics|Cyber Horizon*|Gravity Lens*|Liquid Gold*|Smoke Flow*|Kaleidoscope*|Circuit Traces*|Spiral Galaxy*|Ember Rise*|Ocean Rays*|Moire|Truchet Maze*|Square Tunnel*|Dot Wave*|Laser Grid*|Mesh Flow|Glitch Scan*|Prism Beams*|Water Ripples|Diamond Facets|Energy Field*|Topo Gold|Quantum Dots*|Pastel Sweep|Soft Horizon|Pixel Glow*|Neon Tubes*|' +
  'Glass Sheen:f1|Chrome Spin:f2|Neon Orbit Frame*:f3|Glossy Orbs*:f4|Soap Bubbles:f5|Gloss Mesh Pop:f6|Brushed Steel:f7|Carbon Fiber*:f8|Starlight Parallax*:f9|Light Streaks*:f10|Mirror Panels:f11|Heartbeat Glow*:f12|Cursor Glow*:f13|Scan Beam*:f14|Ribbon Flow:f15|Dark Glass Cards*:f16|Zigzag Neon*:f17|Equalizer Bars*:f18|Ring Pulse:f19|Aurora Dawn:f20|Candy Spin:f21|Glossy Dome:f22|' +
  'Ripple Rings:e6|Grid Float:e7|Dot Matrix:e8|Checker Slide:e10|Holo Stripes:e11|Pearl Shimmer:e12|Neon Pulse*:e13|Cursor Spotlight:e14|Orbit Glow:e15|Sunburst Gloss:e16|Prism Glass:e18|Paper Grain:e19|Ocean Waves:e20|Gradient Blinds:e21|Lava Lamp:e22|Light Leaks:e23|Frosted Cards:e24|Cloud Drift:e25|Light Beams:e26|Radar Sweep*:e27|Sunset Breath*:e28|Stage Beams*:e29|Gold Shimmer*:e30|Cyber Floor*:e31|Synthwave*:e32|Northern Lights*:e33|Nebula Cloud*:e34|Twinkle Dots*:e35|Scan Lines*:e36|Laser Lines*:e37|Glitch Bars*:e38|Electric Arcs*:e39|Deep Waves*:e40'
).split('|');

export const HERO_BG_PRESETS: HeroBgPresetMeta[] = RAW_LIST.map((entry, idx) => {
  const [rawName, cssClass] = entry.split(':');
  return {
    id: idx + 1,
    name: rawName.replace('*', ''),
    dark: rawName.includes('*'),
    cssClass: cssClass || undefined,
  };
});
