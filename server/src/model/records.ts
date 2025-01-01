import { ObjectId, type MongoClient } from "mongodb";
import { db_name } from "../db_utils.js";
import type { StockRecord } from "../types.js";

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

export async function deleteStockRecordsByID(
  client: MongoClient,
  ...recordsIDs: ObjectId[]
) {
  const collection = client.db(db_name).collection("stockHistory");
  await collection.deleteMany({ _id: { $in: recordsIDs } });
}
