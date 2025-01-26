import { Hono } from "hono";
import type { Credentials } from "../../types.js";
import { client } from "../../index.js";
import * as crypto from "crypto";
import { encodePassword } from "./utils.js";
import { insertNewSalt, insertNewUser } from "../../model/authentication.js";
import type { MongoClient, ObjectId } from "mongodb";
import TokenService from "../../services/token-service.js";
import MailService from "../../services/mail-service.js";

const app = new Hono();

app.post("/", async (c) => {
  const credentials = (await c.req.json()) as Credentials;

  try {
    // NEED TO CHECK IF ONE ALREADY EXISTS

    const { token, userDataSafe } = await CreateNewUser(client, credentials);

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

async function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const encodedPassword = encodePassword(credentials.password, salt);

  // await insertNewSalt(client, credentials.email, salt);
  // await insertNewUser(client, { ...credentials, password: encodedPassword });

  const userData = {
    userId: credentials._id,
    email: credentials.email,
    name: credentials.name,
  };

  const tokens = await TokenService.generateTokens(userData);
  // await TokenService.saveToken(
  //   credentials._id as ObjectId,
  //   tokens.refreshToken
  // );

  const activationLink = crypto.randomUUID();

  const emailAgent = new MailService();
  await emailAgent.sendActivationMail(userData.email, activationLink);

  return {
    tokens,
    userData,
  };
}

export default app;
