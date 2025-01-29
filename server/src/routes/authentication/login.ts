import { Hono } from "hono";
import type { Credentials, UserSalt } from "../../types.js";
import { findSalt, findUser } from "../../model/authentication.js";
import { client } from "../../index.js";
import { encodePassword } from "./utils.js";
import { sign } from "hono/jwt";
import { setCookie } from "hono/cookie";
import type { UserData } from "../../services/token-service.js";
import type { ObjectId } from "mongodb";
import TokenService from "../../services/token-service.js";

const app = new Hono();

app.post("/", async (c) => {
  const credentials = (await c.req.json()) as Credentials;
  const user = (await findUser(
    client,
    credentials.email
  )) as Credentials | null;
  const errorMsg = "Access denied. Invalid user credentials.";

  // Email validation
  if (!user) {
    return c.text(errorMsg, 403);
  }

  const saltRecord = (await findSalt(
    client,
    credentials.email
  )) as UserSalt | null;

  // Check if salt exists
  if (!saltRecord) {
    return c.text("No salt found for given user.", 500);
  }
  const salt = saltRecord.salt;
  const encodedPassword = encodePassword(credentials.password, salt);

  // Password validation
  if (encodedPassword !== user.password) {
    return c.text(errorMsg, 403);
  }

  // Success - Send user data

  const userData: UserData = {
    userId: user._id as ObjectId,
    email: credentials.email,
    name: user.name as string,
  };

  const tokens = await TokenService.generateTokens(userData);
  await TokenService.saveToken(
    userData.userId as ObjectId,
    tokens.refreshToken
  );

  setCookie(c, "accessToken", tokens.accessToken, { httpOnly: true });
  setCookie(c, "refreshToken", tokens.refreshToken, { httpOnly: true });

  return c.json(userData, 200);
});

export default app;
