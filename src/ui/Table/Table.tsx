import { FC, ReactNode } from "react";
import { Th } from "@/ui/Table/Th";
import { Td } from "@/ui/Table/Td";

export interface TableColumn {
  key: string;
  label: string;
  attributes?: Record<string, unknown>;
}

export interface TableCell<T = string | number | boolean> {
  value: T;
  attributes?: Record<string, unknown>;
}

export type TableItem<T = string | number | boolean> = Record<string, TableCell<T>>

export interface TableProps {
  bodyRowClass?: string;
  className?: string;
  columns?: TableColumn[];
  headerRowClass?: string;
  items?: TableItem[];
  renderTd?: (column: TableCell) => ReactNode;
  renderTh?: (column: TableColumn) => ReactNode;
}

export const Table: FC<TableProps> = ({ bodyRowClass = '', className = '', columns = [], headerRowClass = '', items = [], renderTd, renderTh }) => {
  return (
    <table className={className}>
      <thead className={headerRowClass}>
        <tr>
          {columns.map((column) => (
            <Th key={column.key} column={column} renderTh={renderTh} />
          ))}
        </tr>
      </thead>

      <tbody>
        {!items.length && (
          <tr className={bodyRowClass}>
            <td className="text-center" colSpan={columns.length}>Записи не обнаружены</td>
          </tr>
        )}
        {items.length && (
          items.map((item, index) => (
            <tr key={`row-${index}`} className={bodyRowClass}>
              {columns.map((column, cellIndex) => (
                <Td key={`cell-${cellIndex}`} cell={item[column.key]} renderTd={renderTd} />
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};
