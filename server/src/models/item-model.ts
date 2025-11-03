import { model, Schema } from "mongoose";

export interface IItem {
  _id?: string;
  name: string;
  minimum: number;
  price: number;
}

const ItemSchema = new Schema({
  name: { type: String, required: true },
  minimum: { type: Number, requried: true },
  price: { type: Number, required: true },
  sku: { type: String, default: "" },
  link: { type: String, default: "" },
  addedOn: { type: Date, default: Date.now },
  addedBy: { type: String, required: true },
});

const ItemModel = model("Item", ItemSchema);

export default ItemModel;
