import { model, Schema } from "mongoose";

const TokenSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User" },
  refreshToken: { type: String, default: "" },
});

const TokenModel = model("Token", TokenSchema);

export default TokenModel;
