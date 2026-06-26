import type { TableBodyProps as StatelyTableBodyProps } from "@react-stately/table";
import { TableBody as StatelyTableBody } from "@react-stately/table";
import type { ReactNode } from "react";

export interface TableBodyProps<
  T extends object = object,
> extends StatelyTableBodyProps<T> {
  className?: string;
  /** used to re-render body when external deps change (Storybook/demo convenience). */
  dependencies?: unknown[];
  /** empty state renderer (handled by Cocon UI Table renderer). */
  renderEmptyState?: () => ReactNode;
}

/** The body section of the table. Renders a <tbody> element. */
export function TableBody<T extends object>(props: TableBodyProps<T>) {
  return (
    <StatelyTableBody {...(props as unknown as StatelyTableBodyProps<T>)} />
  );
}

TableBody.displayName = "Table.Body";

// Forward React Stately collection static for useTableState.
(TableBody as any).getCollectionNode = (
  StatelyTableBody as any
).getCollectionNode;
