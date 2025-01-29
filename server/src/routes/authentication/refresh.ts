import { Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import TokenService, { type UserData } from "../../services/token-service.js";
import { findTokenByToken } from "../../model/authentication.js";
import { client } from "../../index.js";
import type { ObjectId } from "mongodb";

const app = new Hono();

app.post("/", async (c) => {
  const refreshToken = getCookie(c, "refreshToken") as string;
  const newData = await updateRefreshToken(c, refreshToken);
  setCookie(c, "refreshToken", newData?.tokens.refreshToken as string);
  return c.json(newData?.userData);
});

async function updateRefreshToken(c: any, refreshToken: string) {
  if (!refreshToken) {
    c.text("Invalid Refresh Token!", 401);
    return;
  }

  const userData = (await TokenService.validateRefreshToken(
    refreshToken
  )) as unknown as UserData;
  const tokenFromDb = await findTokenByToken(client, refreshToken);

  if (!userData || !tokenFromDb) {
    c.text("Invalid Refresh Token!", 401);
    return;
  }

  const tokens = await TokenService.generateTokens(userData);
  await TokenService.saveToken(
    userData.userId as ObjectId,
    tokens.refreshToken
  );

  return { userData, tokens };
}

export default app;
