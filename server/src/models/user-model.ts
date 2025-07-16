import { model, Schema } from "mongoose";

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, requried: true },
  activated: { type: Boolean, default: false },
  joined: { type: Date },
});

const userModel = model("User", UserSchema);

export default userModel;
