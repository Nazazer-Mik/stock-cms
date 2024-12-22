import type { MongoClient } from "mongodb";
import type { StockRecord } from "./types.js";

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

export async function insertNewStockRecord(
  client: MongoClient,
  body: StockRecord
) {
  const collection = client.db(db_name).collection("stockHistory");
  await collection.insertOne(body);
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

export async function findUser(client: MongoClient, email: string) {
  const collection = client.db("auth-lab2").collection("credentials");
  return await collection.findOne({ email: email });
}

// export async function resetPassword(
//   client: MongoClient,
//   email: string,
//   password: string
// ) {
//   const collection = client.db("auth-lab2").collection("credentials");
//   await collection.updateOne(
//     { email: email },
//     {
//       $set: { passwordExpired: false, password: password },
//     }
//   );
// }
