export const ENDPOINT_ADDRESS = "http://localhost:3000";

export interface StockMinRecord {
  _id: string;
  timeSubmitted: string;
  agent: string;
  itemsMissing: number;
  itemsOrdered: boolean;
}
