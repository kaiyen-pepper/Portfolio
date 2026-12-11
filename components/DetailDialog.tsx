"use client";

import { useEffect, useRef } from "react";
import type { PublicNode } from "@/lib/public-content";

function statusLabel(status: PublicNode["status"]): string {
  return status === "in-development" ? "In development" : status === "shipped" ? "Shipped" : "Planned";
}

export function DetailDialog({
  node,
  onDismiss,
}: {
  node: PublicNode | null;
  onDismiss: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
          <h2 id="detail-title" className="detail-title">{node.title}</h2>
          <p className="detail-description">{node.one_line}</p>
          <dl className="detail-facts">
            <dt>Status</dt>
            <dd>{statusLabel(node.status)}</dd>
            <dt>Result</dt>
            <dd>{node.result}</dd>
            <dt>Source</dt>
            <dd>{node.source}</dd>
          </dl>
          <div className="detail-links">
            <a href={`/case-studies/${node.id}`}>Read case study</a>
            {node.links?.filter((link) => link.visibility === "public").map((link) => (
              <a href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
          <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </>
      ) : null}
    </dialog>
  );
}
