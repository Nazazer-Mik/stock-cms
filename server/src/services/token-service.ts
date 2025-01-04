import { sign } from "hono/jwt";
import type { ObjectId } from "mongodb";
import { client } from "../index.js";
import { findTokenAndUpdate, insertNewToken } from "../model/authentication.js";

class TokenService {
  static async generateTokens(payload: any) {
    const accessToken = await sign(
      { ...payload, exp: Math.floor(Date.now() / 1000) + 60 * 30 }, // Expires in 30 minutes
      process.env.JWT_ACCESS_KEY as string,
      process.env.JWT_ALG as any
    );
    const refreshToken = await sign(
      { ...payload, exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60 * 30 }, // Expires in 30 days
      process.env.JWT_REFRESH_KEY as string,
      process.env.JWT_ALG as any
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  static async saveToken(userId: ObjectId, refreshToken: string) {
    const found = await findTokenAndUpdate(client, userId, refreshToken);
    if (found) {
      return;
    }

    await insertNewToken(client, { userId, token: refreshToken });
  }
}

export default TokenService;
