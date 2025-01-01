import { sign } from "hono/jwt";
import type { ObjectId } from "mongodb";

export class TokenService {
  generateToken(payload: any) {
    const accessToken = sign(
      { ...payload, exp: Math.floor(Date.now() / 1000) + 60 * 30 }, // Expires in 30 minutes
      process.env.JWT_ACCESS_KEY as string,
      process.env.JWT_ALG as any
    );
    const refreshToken = sign(
      { ...payload, exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60 * 30 }, // Expires in 30 days
      process.env.JWT_REFRESH_KEY as string,
      process.env.JWT_ALG as any
    );

    return {
      accessToken,
      refreshToken,
    };
  }

  async saveToken(userId: ObjectId, refreshToken: string) {
    //
  }
}
