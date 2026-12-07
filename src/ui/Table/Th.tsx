import { FC, ReactNode } from "react";

import { TableColumn } from "@/ui/Table/Table";

interface ThProps {
  column: TableColumn;
  renderTh?: (column: TableColumn) => ReactNode;
}

export const Th: FC<ThProps> = ({ column, renderTh }) => {
  if (renderTh) {
    return <th {...(column.attributes || {})}>{renderTh(column)}</th>;
  }
  return <th {...(column.attributes || {})}>{column.label}</th>;
};
