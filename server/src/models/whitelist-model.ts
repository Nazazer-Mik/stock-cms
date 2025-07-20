import { model, Schema } from "mongoose";

const WhiteListSchema = new Schema({
  email: { type: String, unique: true, required: true },
  addedBy: { type: String, required: true },
  dateAdded: { type: Date, default: Date.now },
});

const WhiteListModel = model("WhiteList", WhiteListSchema);

export default WhiteListModel;
