import type { MongoClient } from "mongodb";
import { db_name } from "../db_utils.js";

export async function getAllItems(client: MongoClient) {
  const collection = client.db(db_name).collection("itemsList");
  return await collection.find({}).toArray();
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
