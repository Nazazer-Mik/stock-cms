import { ObjectId, type MongoClient } from "mongodb";
import type { Credentials, StockRecord } from "./types.js";

export const DATABASE_URI = "mongodb://127.0.0.1:27017";
export const db_name = "stock";

export async function connectToDatabase(client: MongoClient) {
  try {
    await client.connect(); // Connects to the MongoDB server
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
  }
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
