import { model, Schema } from "mongoose";

const WhiteListSchema = new Schema({
  email: { type: String, unique: true, required: true },
});

const WhiteListModel = model("WhiteList", WhiteListSchema);

export default WhiteListModel;
