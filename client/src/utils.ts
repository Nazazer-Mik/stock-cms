import { RefObject } from "react";

export interface StockMinRecord {
  _id: string;
  timeSubmitted: string;
  agent: string;
  itemsMissing: number;
  itemsOrdered: boolean;
  stock?: MinItemRecord[];
}

export interface MinItemRecord {
  _id: string;
  item: string;
  minQuantity: number;
  quantity?: number;
}

export interface ITableOptions {
  pagesTotal: number;
  pageNumber: number;
  search: string;
}

export const DEFAULT_TABLE_OPTIONS = {
  pagesTotal: 1,
  pageNumber: 1,
  search: "",
};

export function lockComponent(
  ref: RefObject<HTMLFormElement>,
  timeout: number = 2000
) {
  ref.current?.classList.add("inactive");

  return new Promise<void>((resolve) => {
    setTimeout(() => {
      ref.current?.classList.remove("inactive");
      resolve();
    }, timeout);
  });
}

export function getDateTime(timeStr: string) {
  const date = new Date(timeStr);
  const padNum = (num: number) => num.toString().padStart(2, "0");

  return `${padNum(date.getDate())}.${padNum(date.getMonth() + 1)}.${date.getFullYear()}`;
}
