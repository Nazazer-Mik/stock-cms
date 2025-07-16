import jwt from "jsonwebtoken";
import UserDTO from "../dtos/user-dto";
import TokenModel from "../models/token-model";
import { Schema, Types } from "mongoose";

class TokenService {
  static async generateTokens(payload: UserDTO) {
    const accessToken = await this.#generateAccessToken(payload);
    const refreshToken = await jwt.sign(
      { ...payload },
      process.env.JWT_REFRESH_KEY as string,
      { expiresIn: "7d" }
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  static async validateAccessToken(token: string) {
    try {
      return await jwt.verify(token, process.env.JWT_ACCESS_KEY as string);
    } catch (e) {
      return null;
    }
  }

  static async validateRefreshToken(token: string) {
    try {
      return await jwt.verify(token, process.env.JWT_REFRESH_KEY as string);
    } catch (e) {
      return null;
    }
  }

  static async #generateAccessToken(payload: UserDTO) {
    return await jwt.sign(
      { ...payload },
      process.env.JWT_ACCESS_KEY as string,
      {
        expiresIn: "30m",
      }
    );
  }

  static async saveToken(userId: Types.ObjectId, refreshToken: string) {
    const tokenData = await TokenModel.findOne({ user: userId });
    if (tokenData) {
      tokenData.refreshToken = refreshToken;
      return tokenData.save();
    }

    const token = await TokenModel.create({ user: userId, refreshToken });
    return token;
  }

  static async removeToken(refreshToken: string) {
    const tokenData = await TokenModel.deleteOne({ refreshToken });
    return tokenData;
  }
}

export default TokenService;
