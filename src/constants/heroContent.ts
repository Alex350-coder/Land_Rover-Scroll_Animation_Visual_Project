export type HeroContentAlign = "center" | "left" | "right";

export interface HeroContentBlock {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align: HeroContentAlign;
  /** [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] as scroll progress 0..1 */
  range: [number, number, number, number];
}

export const HERO_CONTENT_BLOCKS: HeroContentBlock[] = [
  {
    id: "intro",
    eyebrow: "DEFENDER",
    title: "Luxury Beyond Roads",
    align: "center",
    range: [0, 0.05, 0.14, 0.2],
  },
  {
    id: "engineered",
    title: "Engineered for exploration.",
    align: "left",
    range: [0.28, 0.35, 0.42, 0.48],
  },
  {
    id: "designed",
    title: "Designed for modern adventures.",
    align: "right",
    range: [0.56, 0.63, 0.7, 0.76],
  },
  {
    id: "built",
    title: "Built without compromise.",
    subtitle: "The new Defender concept.",
    align: "center",
    range: [0.84, 0.92, 1, 1],
  },
];
