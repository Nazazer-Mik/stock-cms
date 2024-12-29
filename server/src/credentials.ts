import type { MongoClient } from "mongodb";
import { insertNewSalt, insertNewUser } from "./db_utils.js";
import type { Credentials } from "./types.js";
import * as crypto from "crypto";

export function encodePassword(password: string, salt: string): string {
  return crypto
    .createHash("sha512")
    .update(password + salt)
    .digest("hex");
}

export function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const encodedPassword = encodePassword(credentials.password, salt);

  insertNewSalt(client, credentials.email, salt);
  insertNewUser(client, { ...credentials, password: encodedPassword });
}
