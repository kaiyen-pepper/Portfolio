/**
 * Portfolio content types. This file defines data only; it is not site code.
 * Build-time validation rules are specified in build.md.
 */

export const NODE_TYPES = ["curiosity", "project", "role", "lesson", "credential"] as const;
export type NodeType = (typeof NODE_TYPES)[number];

export const NODE_STATUSES = ["shipped", "in-development", "planned"] as const;
export type NodeStatus = (typeof NODE_STATUSES)[number];

export const PERMISSION_STATES = ["cleared", "uncleared", "not needed"] as const;
export type PermissionState = (typeof PERMISSION_STATES)[number];

export const EDGE_KINDS = ["led_to", "concept", "parallel"] as const;
export type EdgeKind = (typeof EDGE_KINDS)[number];

export const EDGE_APPROVALS = ["yes", "no", "pending"] as const;
export type EdgeApproval = (typeof EDGE_APPROVALS)[number];

/** Links retain access classification in the private authoring record. */
export interface PortfolioLink {
  url: string;
  label: string;
  visibility: "public" | "private";
}

export type NodeResult = number | "pending" | "TODO";
export type TodoString = string | "TODO";

export interface PortfolioNode {
  id: TodoString;
  title: TodoString;
  one_line: TodoString;
  category: TodoString;
  type: NodeType | "TODO";
  status: NodeStatus | "TODO";
  role: TodoString;
  dates: TodoString;
  trigger: TodoString;
  problem: TodoString;
  user: TodoString;
  reasoning: TodoString;
  key_decision: TodoString;
  why: TodoString;
  result: NodeResult;
  learned: TodoString;
  source: TodoString;
  links: PortfolioLink[];
  permissions: PermissionState | "TODO";
  /** Edge identifiers; the proposed convention is pending owner approval. */
  led_to: string[];
}

export interface PortfolioEdge {
  /**
   * Proposed format in build.md, pending owner approval:
   * `${from}__${kindToken}__${to}`. The mapping for `parallel` is unresolved.
   */
  id: TodoString;
  from: string;
  to: string;
  kind: EdgeKind | "TODO";
  label: TodoString;
  approved: EdgeApproval;
  basis: TodoString;
}
