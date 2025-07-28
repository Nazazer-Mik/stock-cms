import { model, Schema } from "mongoose";

const RecordSchema = new Schema({
  agent: { type: String, required: true },
  completed: { type: Date, default: Date.now },
  missing: { type: Number, required: true },
  items: [
    { _id: Schema.ObjectId, name: String, minimum: Number, current: Number },
  ],
});

const RecordModel = model("Record", RecordSchema);

export default RecordModel;
