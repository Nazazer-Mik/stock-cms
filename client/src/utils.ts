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
