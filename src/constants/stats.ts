export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export const STAT_ITEMS: StatItem[] = [
  {
    id: "performance",
    value: "400+",
    label: "Performance",
    description: "Horsepower engineered for effortless command on any terrain.",
  },
  {
    id: "innovation",
    value: "12",
    label: "Innovation",
    description: "Adaptive terrain systems refined across a dozen prototypes.",
  },
  {
    id: "safety",
    value: "360°",
    label: "Safety",
    description: "Full-perimeter sensing built for total situational awareness.",
  },
  {
    id: "capability",
    value: "900mm",
    label: "Capability",
    description: "Wading depth that turns rivers into another open road.",
  },
];
