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
  const hasMedia = Boolean(node?.videos?.length || node?.images?.length);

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
          <p className="detail-category">{node.category}</p>
          <h2 id="detail-title" className="detail-title">{node.title}</h2>
          <p className="detail-description">{node.one_line}</p>
          {hasMedia ? (
            <div className="detail-media">
              {node?.videos?.map((video) => (
                <figure key={video.src}>
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={video.poster}
                    aria-label={video.alt}
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption>{video.caption}</figcaption>
                </figure>
              ))}
              {node?.images?.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="detail-illustration" aria-hidden="true">
              <svg viewBox="0 0 240 140" focusable="false">
                <path d="M120 20 88 86h64L120 20Zm-44 58-26 46h56L76 78Zm88 0-26 46h56l-30-46Z" fill="var(--color-tree-leaf)" />
                <path d="M112 84h16v48h-16z" fill="var(--color-tree-trunk)" />
                <path d="M54 132h132" stroke="var(--color-rust)" strokeWidth="4" />
              </svg>
            </div>
          )}
          <dl className="detail-facts">
            <dt>Date</dt>
            <dd>{node.dates}</dd>
            <dt>Status</dt>
            <dd>{statusLabel(node.status)}</dd>
            <dt>Result</dt>
            <dd>{node.result}</dd>
          </dl>
          {relationships.length > 0 ? (
            <div className="relationship-explanation" aria-label="Approved relationships">
              {relationships.map((relationship) => <p key={relationship}>{relationship}</p>)}
            </div>
          ) : null}
          {node.links?.some((link) => link.visibility === "public") ? (
            <div className="detail-links">
              {node.links
                .filter((link) => link.visibility === "public")
                .map((link) => (
                  <a href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>
                ))}
            </div>
          ) : null}
          <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </>
      ) : null}
    </dialog>
  );
}
