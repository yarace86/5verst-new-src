import { FC, ReactNode } from "react";

import { TableCell } from "@/ui/Table/Table";

export interface TdProps {
  cell: TableCell
  renderTd?: (column: TableCell) => ReactNode;
}

export const Td: FC<TdProps> = ({ cell, renderTd }) => {
  if (renderTd) {
    return <td {...(cell?.attributes || {})}>{renderTd(cell)}</td>;
  }
  return <td {...(cell.attributes || {})}>{ cell.value }</td>
};
