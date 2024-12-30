import { ObjectId, type MongoClient } from "mongodb";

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
