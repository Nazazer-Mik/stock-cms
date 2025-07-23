import { model, Schema } from "mongoose";

export interface IItem {
  name: string;
  current: number;
  minimum: number;
  price: number;
}

const ItemSchema = new Schema({
  name: { type: String, required: true },
  current: { type: Number, required: true },
  minimum: { type: Number, requried: true },
  price: { type: Number, required: true },
  addedOn: { type: Date, default: Date.now },
});

const ItemModel = model("Item", ItemSchema);

export default ItemModel;
