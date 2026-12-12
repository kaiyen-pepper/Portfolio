import type { PublicNode } from "@/lib/public-content";

export type TreePlacement = "canopy-left" | "canopy-right" | "mid-left" | "mid-right" | "trunk-left";
export type ProjectTier = "canopy" | "mid" | "trunk";

const projectOrder = [
  "adaptive-calendar-scheduler",
  "claude-101-and-ai-fluency-certifications",
  "meal-prep",
  "missa-cybersecurity-awareness-fair-csaf",
  "missa-events-director",
];

const treePlacements: Record<string, TreePlacement> = {
  "adaptive-calendar-scheduler": "canopy-left",
  "claude-101-and-ai-fluency-certifications": "canopy-right",
  "missa-cybersecurity-awareness-fair-csaf": "mid-left",
  "meal-prep": "mid-right",
  "missa-events-director": "trunk-left",
};

const monthNumbers: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

export function orderPortfolioNodes(nodes: PublicNode[]): PublicNode[] {
  return [...nodes].sort((first, second) => {
    const firstIndex = projectOrder.indexOf(first.id);
    const secondIndex = projectOrder.indexOf(second.id);
    return (firstIndex < 0 ? projectOrder.length : firstIndex) - (secondIndex < 0 ? projectOrder.length : secondIndex);
  });
}

export function getTreePlacement(nodeId: string): TreePlacement | undefined {
  return treePlacements[nodeId];
}

export function getProjectTier(dates: string, now = new Date()): ProjectTier {
  const match = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:–(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec))?\s+(\d{4})/.exec(dates);
  if (!match) return "trunk";

  const projectMonth = Number(match[2]) * 12 + monthNumbers[match[1]];
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  const ageInMonths = currentMonth - projectMonth;

  if (ageInMonths < 12) return "canopy";
  if (ageInMonths < 24) return "mid";
  return "trunk";
}
