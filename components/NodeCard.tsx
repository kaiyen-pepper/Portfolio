import Link from "next/link";
import styles from "@/components/Tree.module.css";
import type { PositionedNode } from "@/lib/tree-layout";

function statusLabel(status: PositionedNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

export function NodeCard({
  node,
  selected,
  dimmed,
  onSelect,
  cardRef,
}: {
  node: PositionedNode;
  selected: boolean;
  dimmed: boolean;
  onSelect: (node: PositionedNode, opener: HTMLButtonElement) => void;
  cardRef: (element: HTMLElement | null) => void;
}) {
  return (
    <article
      className={`${styles.treeCard}${selected ? ` ${styles.isSelected}` : ""}${dimmed ? ` ${styles.isDimmed}` : ""}`}
      data-node-id={node.id}
      data-side={node.side}
      data-tier={node.tier}
      id={node.id}
      ref={cardRef}
    >
      <span className={styles.branchBadge}>{node.branch}</span>
      <button
        aria-expanded={selected}
        aria-haspopup="dialog"
        aria-label={`View details for ${node.title}`}
        className={styles.cardSelect}
        onClick={(event) => onSelect(node, event.currentTarget)}
        type="button"
      >
        <span className={styles.cardTitle}>{node.title}</span>
      </button>
      <p className={styles.cardDate}>{node.dateRange}</p>
      <p className={styles.cardSummary}>{node.one_line}</p>
      <p className="node-meta"><span>Status: {statusLabel(node.status)}</span><span>Result: {node.result}</span></p>
      <p className="node-source">Source: {node.source}</p>
      <Link className="evidence-link case-study-link" href={`/case-studies/${node.id}`}>Read case study</Link>
      {node.links?.filter((link) => link.visibility === "public").map((link) => (
        <a className="evidence-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>
      ))}
    </article>
  );
}
