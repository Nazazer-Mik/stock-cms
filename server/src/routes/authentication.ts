import { Hono } from "hono";
import { client } from "../index.js";
import type { Credentials, UserSalt } from "../types.js";
import {
  findSalt,
  findUser,
  insertNewSalt,
  insertNewUser,
} from "../model/authentication.js";
import type { MongoClient, ObjectId } from "mongodb";
import * as crypto from "crypto";
import { decode, sign, verify } from "hono/jwt";

const app = new Hono();

app.post("/login", async (c) => {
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

app.post("/register", async (c) => {
  const credentials = (await c.req.json()) as Credentials;

  try {
    CreateNewUser(client, credentials);
    console.log(
      `New user completed registration with name ${credentials.name}.`
    );
    return c.text("User created successfully!", 200);
  } catch (e) {
    const msg = "Exception raised when creating new user";
    console.error(`${msg}: \n ${e}`);
    return c.text(`${msg}. ${(e as Error).message}`, 500);
  }
});

function encodePassword(password: string, salt: string): string {
  return crypto
    .createHash("sha512")
    .update(password + salt)
    .digest("hex");
}

function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const encodedPassword = encodePassword(credentials.password, salt);

  insertNewSalt(client, credentials.email, salt);
  insertNewUser(client, { ...credentials, password: encodedPassword });
}

export default app;
