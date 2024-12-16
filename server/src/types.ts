export interface MinStockRecord {
  _id: string;
  item: string;
  minQuantity: number;
  quantity?: number;
}

export interface StockRecord {
  stock: MinStockRecord[];
  timeSubmitted: string;
  agent: string;
}
