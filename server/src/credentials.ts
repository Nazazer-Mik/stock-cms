import type { MongoClient } from "mongodb";
import { insertNewSalt, insertNewUser } from "./db_utils.js";
import type { Credentials } from "./types.js";
import * as crypto from "crypto";

export function encodePassword(password: string): string {
  return "";
}

export function CreateNewUser(client: MongoClient, credentials: Credentials) {
  const salt = crypto.randomBytes(16).toString("hex");
  const saltedPassword = credentials.password + salt;
  const encodedPassword = crypto.hash("sha512", saltedPassword);

  insertNewSalt(client, credentials.email, salt);
  insertNewUser(client, { ...credentials, password: encodedPassword });
}
