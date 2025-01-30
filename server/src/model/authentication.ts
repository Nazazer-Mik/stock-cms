import type { MongoClient, ObjectId } from "mongodb";
import type { Credentials } from "../types.js";
import { db_name } from "../db_utils.js";

export async function insertNewUser(
  client: MongoClient,
  credentials: Credentials
) {
  const collection = client.db(db_name).collection("credentials");
  await collection.insertOne({ ...credentials, activated: false });
}

export async function insertNewSalt(
  client: MongoClient,
  email: string,
  salt: string
) {
  const collection = client.db(db_name).collection("salt");
  await collection.insertOne({
    email: email,
    salt: salt,
  });
}

export async function findUser(client: MongoClient, email: string) {
  const collection = client.db(db_name).collection("credentials");
  return await collection.findOne({ email: email });
}

export async function activateUser(client: MongoClient, link: string) {
  const collection = client.db(db_name).collection("credentials");
  const result = await collection.updateOne(
    { activationLink: link },
    {
      $set: {
        activated: true,
      },
    }
  );

  return result.modifiedCount >= 1;
}

export async function findSalt(client: MongoClient, email: string) {
  const collection = client.db(db_name).collection("salt");
  return await collection.findOne({ email: email });
}

export async function findTokenAndUpdate(
  client: MongoClient,
  userId: ObjectId,
  token: string
) {
  const collection = client.db(db_name).collection("refreshTokens");
  const existingRecord = await collection.findOne({ userId: userId });

  if (existingRecord) {
    console.log("found");
    await collection.updateOne({ userId: userId }, { $set: { token: token } });
    return true;
  }

  return false;
}

export async function findTokenByUserId(client: MongoClient, userId: ObjectId) {
  const collection = client.db(db_name).collection("refreshTokens");
  return await collection.findOne({ userId: userId });
}

export async function findTokenByToken(
  client: MongoClient,
  refreshToken: string
) {
  const collection = client.db(db_name).collection("refreshTokens");
  return await collection.findOne({ token: refreshToken });
}

export async function insertNewToken(
  client: MongoClient,
  obj: { userId: ObjectId; token: string }
) {
  const collection = client.db(db_name).collection("refreshTokens");
  await collection.insertOne(obj);
}

export async function removeToken(client: MongoClient, token: string) {
  const collection = client.db(db_name).collection("refreshTokens");
  await collection.deleteOne({ token });
}
