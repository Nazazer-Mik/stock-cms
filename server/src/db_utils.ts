import { ObjectId, type MongoClient } from "mongodb";
import type { Credentials, StockRecord } from "./types.js";

export const DATABASE_URI = "mongodb://127.0.0.1:27017";
const db_name = "stock";

export async function connectToDatabase(client: MongoClient) {
  try {
    await client.connect(); // Connects to the MongoDB server
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
  }
}

export async function getAllItems(client: MongoClient) {
  {
    const collection = client.db(db_name).collection("itemsList");
    return await collection.find({}).toArray();
  }
}

export async function getAllRecords(client: MongoClient) {
  const collection = client.db(db_name).collection("stockHistory");
  return await collection.find({}).toArray();
}

export async function getRecordById(client: MongoClient, id: string) {
  const collection = client.db(db_name).collection("stockHistory");
  return await collection.findOne({ _id: new ObjectId(id) });
}

export async function insertNewStockRecord(
  client: MongoClient,
  body: StockRecord
) {
  const collection = client.db(db_name).collection("stockHistory");
  await collection.insertOne(body);
}

export async function insertNewUser(
  client: MongoClient,
  credentials: Credentials
) {
  const collection = client.db(db_name).collection("credentials");
  await collection.insertOne(credentials);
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

export async function findSalt(client: MongoClient, email: string) {
  const collection = client.db(db_name).collection("salt");
  return await collection.findOne({ email: email });
}

export async function insertNewItem(
  client: MongoClient,
  item: string,
  minQuantity: number
) {
  const collection = client.db(db_name).collection("itemsList");
  await collection.insertOne({
    item: item,
    minQuantity: minQuantity,
  });
}
