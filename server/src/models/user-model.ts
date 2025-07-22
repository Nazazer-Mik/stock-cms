import { model, Schema } from "mongoose";

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, requried: true },
  activated: { type: Boolean, default: true },
  joined: { type: Date, default: Date.now },
  lastLogin: { type: Date, default: Date.now },
});

const UserModel = model("User", UserSchema);

export default UserModel;
