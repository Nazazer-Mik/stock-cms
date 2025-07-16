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
