"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

export type Column<T> = {
  title: string;
  cell: (row: T) => React.ReactNode;
  /** Gives the column sorting. */
  sort?: (row: T) => string | number;
  align?: "end";
  /** Hide on a phone. Keep two or three columns visible there. */
  wide?: boolean;
};

type Props<T> = {
  label: string;
  rows: T[];
  columns: Column<T>[];
  /** Last cell: usually a <Menu>. */
  actions?: (row: T) => React.ReactNode;
};

export function DataTable<T extends { id: string }>({ label, rows, columns, actions }: Props<T>) {
  const [order, setOrder] = useState<{ index: number; down: boolean } | null>(null);

  const key = order && columns[order.index].sort;
  const sorted = key
    ? rows.toSorted((a, b) => {
        const [x, y] = [key(a), key(b)];
        const result = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
        return order.down ? -result : result;
      })
    : rows;

  const look = (column: Column<T>) =>
    cn("px-4 first:pl-5", column.align === "end" && "text-right tabular-nums", column.wide && "hidden md:table-cell");

  return (
    <div className="overflow-x-auto rounded-panel border border-line">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{label}</caption>
        <thead className="border-b border-line text-muted">
          <tr>
            {columns.map((column, index) => {
              const current = order?.index === index;
              return (
                <th
                  key={column.title}
                  scope="col"
                  aria-sort={current ? (order.down ? "descending" : "ascending") : undefined}
                  className={cn("h-11 font-normal whitespace-nowrap", look(column))}
                >
                  {column.sort ? (
                    <button
                      type="button"
                      onClick={() => setOrder({ index, down: current ? !order.down : false })}
                      className="inline-flex h-11 items-center gap-1.5 hover:text-ink"
                    >
                      {column.title}
                      {current && (order.down ? <ArrowDown className="size-4" /> : <ArrowUp className="size-4" />)}
                    </button>
                  ) : (
                    column.title
                  )}
                </th>
              );
            })}
            {actions && <td />}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              {columns.map((column) => (
                <td key={column.title} className={cn("h-14 py-2", look(column))}>
                  {column.cell(row)}
                </td>
              ))}
              {actions && <td className="w-px pr-2 text-right">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
