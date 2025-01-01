import { Hono } from "hono";
import type { Credentials, UserSalt } from "../../types.js";
import { findSalt, findUser } from "../../model/authentication.js";
import { client } from "../../index.js";
import { encodePassword } from "./utils.js";
import { sign } from "hono/jwt";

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

  // Success - Generate JWT Access Token
  const jwt_access = await sign(
    {
      userId: user._id?.toString(),
      userName: user.name,
    },
    process.env.JWT_ACCESS_KEY as string,
    process.env.JWT_ALG as any
  );
  console.log(jwt_access);

  return c.json({ accessToken: jwt_access }, 200);
});

export default app;
