import nodesJson from "@/content/nodes.json";
import edgesJson from "@/content/edges.json";

export interface PublicLink {
  url: string;
  label: string;
  visibility: "public";
}

export interface PublicNode {
  id: string;
  title: string;
  one_line: string;
  category: string;
  dates: string;
  status: "shipped" | "in-development" | "planned";
  result: number | "pending";
  source: string;
  links?: PublicLink[];
}

export interface PublicEdge {
  id: string;
  from: string;
  to: string;
  kind: "led_to" | "concept" | "parallel";
  label: string;
  approved: "yes";
}

export const nodes = nodesJson as PublicNode[];
export const edges = (edgesJson as PublicEdge[]).filter((edge) => edge.approved === "yes");

export function getNode(id: string): PublicNode | undefined {
  return nodes.find((node) => node.id === id);
}
