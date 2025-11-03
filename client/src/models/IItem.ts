export interface IItem {
  _id: any;
  name: string;
  minimum: number;
  price: number;
  sku: string;
  link: string;
  addedBy: string;
  current?: number;
}
