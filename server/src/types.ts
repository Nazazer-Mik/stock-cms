import type { ObjectId } from "mongodb";

export interface MinStockRecord {
  _id: string;
  item: string;
  minQuantity: number;
  quantity: number;
}

export interface StockRecord {
  stock: MinStockRecord[];
  timeSubmitted: string;
  agent: string;
}

export interface Credentials {
  email: string;
  password: string;
  name?: string;
  _id?: ObjectId;
  activationLink?: string;
}

export interface UserSalt {
  email: string;
  salt: string;
}
