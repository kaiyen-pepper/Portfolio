"use client";

import { useEffect, useRef } from "react";
import styles from "@/components/Tree.module.css";
import type { PositionedNode } from "@/lib/tree-layout";

function statusLabel(status: PositionedNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

export function DetailDialog({ node, onDismiss }: { node: PositionedNode | null; onDismiss: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (node && !dialog.open) dialog.showModal();
    if (!node && dialog.open) dialog.close();
  }, [node]);

  return (
    <dialog
      aria-labelledby="tree-detail-title"
      className={styles.treeDialog}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      onClose={onDismiss}
      ref={dialogRef}
    >
      {node && (
        <>
          <p className={styles.branchBadge}>{node.branch}</p>
          <h2 id="tree-detail-title">{node.title}</h2>
          <p>{node.one_line}</p>
          <dl className={styles.dialogFacts}>
            <dt>Date</dt><dd>{node.dateRange}</dd>
            <dt>Status</dt><dd>{statusLabel(node.status)}</dd>
            <dt>Result</dt><dd>{node.result}</dd>
            <dt>Source</dt><dd>{node.source}</dd>
          </dl>
          <p><a href={`/case-studies/${node.id}`}>Read case study</a></p>
          {node.links?.filter((link) => link.visibility === "public").map((link) => (
            <p key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.label}</a></p>
          ))}
          <button className={styles.dialogClose} onClick={onDismiss} type="button">Close</button>
        </>
      )}
    </dialog>
  );
}
