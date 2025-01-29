import { Hono } from "hono";
import type { Credentials } from "../../types.js";
import { client } from "../../index.js";
import * as crypto from "crypto";
import { encodePassword } from "./utils.js";
import {
  findUser,
  insertNewSalt,
  insertNewUser,
} from "../../model/authentication.js";
import { ObjectId, type MongoClient } from "mongodb";
import TokenService, { type UserData } from "../../services/token-service.js";
import MailService from "../../services/mail-service.js";
import { setCookie } from "hono/cookie";

const app = new Hono();

app.post("/", async (c) => {
  const credentials = (await c.req.json()) as Credentials;

  try {
    // User already exists?
    const userExists = await findUser(client, credentials.email);
    if (userExists) {
      return c.text("User with such email already exists!", 409);
    }

    const { tokens, userData } = await CreateNewUser(client, credentials);

    console.log(
      `New user completed registration with name ${credentials.name}.`
    );

    setCookie(c, "accessToken", tokens.accessToken, { httpOnly: true });
    setCookie(c, "refreshToken", tokens.refreshToken, { httpOnly: true });

    return c.json(userData, 200);
  } catch (e) {
    const msg = "Exception raised when creating new user";
    console.error(`${msg}: \n ${e}`);
    return c.text(`${msg}. ${(e as Error).message}`, 500);
  }
});

async function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const encodedPassword = encodePassword(credentials.password, salt);
  const activationLink = crypto.randomUUID();

  await insertNewSalt(client, credentials.email, salt);
  await insertNewUser(client, {
    ...credentials,
    password: encodedPassword,
    activationLink,
  });

  const userData: UserData = {
    userId: new ObjectId(),
    email: credentials.email,
    name: credentials.name as string,
  };

  const tokens = await TokenService.generateTokens(userData);

  // Get user id before saving
  const freshlyCreatedUser = await findUser(client, credentials.email);
  credentials._id = (freshlyCreatedUser as Credentials)._id;
  await TokenService.saveToken(
    credentials._id as ObjectId,
    tokens.refreshToken
  );

  userData.userId = credentials._id as ObjectId;

  const emailAgent = new MailService();
  emailAgent.sendActivationMail(
    userData.email,
    `${process.env.API_URL}/activate/${activationLink}`
  );

  return {
    tokens,
    userData,
  };
}

export default app;
