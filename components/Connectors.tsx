import type { TreeConnector } from "@/lib/tree-connectors";
import styles from "@/components/Tree.module.css";

export function Connectors({
  connectors,
  highlightedIds,
  width,
  height,
}: {
  connectors: TreeConnector[];
  highlightedIds: ReadonlySet<string>;
  width: number;
  height: number;
}) {
  return (
    <svg aria-hidden="true" className={styles.treeConnectors} height={height} viewBox={`0 0 ${width} ${height}`} width={width}>
      {connectors.map((connector) => {
        const highlighted = connector.nodeIds.some((id) => highlightedIds.has(id));
        const dimmed = highlightedIds.size > 0 && !highlighted;
        return (
          <path
            className={`${styles.treeConnector} ${connector.kind === "parent" ? styles.connectorParent : connector.kind === "approved" ? styles.connectorApproved : ""}${highlighted ? ` ${styles.isHighlighted}` : ""}${dimmed ? ` ${styles.isDimmed}` : ""}`}
            d={connector.d}
            key={connector.id}
          />
        );
      })}
    </svg>
  );
}
