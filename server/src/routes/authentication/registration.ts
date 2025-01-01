import { Hono } from "hono";
import type { Credentials } from "../../types.js";
import { client } from "../../index.js";
import * as crypto from "crypto";
import { encodePassword } from "./utils.js";
import { insertNewSalt, insertNewUser } from "../../model/authentication.js";
import type { MongoClient } from "mongodb";

const app = new Hono();

app.post("/", async (c) => {
  const credentials = (await c.req.json()) as Credentials;

  try {
    // NEED TO CHECK IF ONE ALREADY EXISTS

    // CreateNewUser(client, credentials);
    console.log(
      `New user completed registration with name ${credentials.name}.`
    );

    const activationLink = crypto.randomUUID();
    console.log(activationLink);

    return c.text("User created successfully!", 200);
  } catch (e) {
    const msg = "Exception raised when creating new user";
    console.error(`${msg}: \n ${e}`);
    return c.text(`${msg}. ${(e as Error).message}`, 500);
  }
});

function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const encodedPassword = encodePassword(credentials.password, salt);

  insertNewSalt(client, credentials.email, salt);
  insertNewUser(client, { ...credentials, password: encodedPassword });
}

export default app;
