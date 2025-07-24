import { model, Schema } from "mongoose";

export interface IItem {
  name: string;
  minimum: number;
  price: number;
}

const ItemSchema = new Schema({
  name: { type: String, required: true },
  minimum: { type: Number, requried: true },
  price: { type: Number, required: true },
  addedOn: { type: Date, default: Date.now },
  addedBy: { type: String, required: true },
});

const ItemModel = model("Item", ItemSchema);

export default ItemModel;
