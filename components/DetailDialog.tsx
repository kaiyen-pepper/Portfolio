"use client";

import { useEffect, useRef } from "react";
import type { PublicEdge, PublicNode } from "@/lib/public-content";

function statusLabel(status: PublicNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

function relationshipDescriptions(node: PublicNode, edges: PublicEdge[], nodes: PublicNode[]): string[] {
  return edges.flatMap((edge) => {
    if (edge.from !== node.id && edge.to !== node.id) return [];
    const from = nodes.find((candidate) => candidate.id === edge.from);
    const to = nodes.find((candidate) => candidate.id === edge.to);
    if (!from || !to) return [];
    return [`${from.title} → ${to.title} · ${edge.label}`];
  });
}

export function DetailDialog({
  node,
  nodes,
  edges,
  onDismiss,
}: {
  node: PublicNode | null;
  nodes: PublicNode[];
  edges: PublicEdge[];
  onDismiss: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const relationships = node ? relationshipDescriptions(node, edges, nodes) : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (node && !dialog.open) dialog.showModal();
    if (!node && dialog.open) dialog.close();
  }, [node]);

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      {node ? (
        <>
          <p className={styles.branchBadge}>{node.branch}</p>
          <h2 id="tree-detail-title">{node.title}</h2>
          <p>{node.one_line}</p>
          <dl className={styles.dialogFacts}>
            <dt>Date</dt><dd>{node.dateRange}</dd>
            <dt>Status</dt><dd>{statusLabel(node.status)}</dd>
            <dt>Result</dt><dd>{node.result}</dd>
          </dl>
          <button className={styles.dialogClose} onClick={onDismiss} type="button">Close</button>
        </>
      ) : null}
    </dialog>
  );
}
