import { IItem } from "./IItem";

export interface IRecord {
  _id?: string;
  agent: string;
  completed: string;
  missing: number;
  items?: IItem[];
}
