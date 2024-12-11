import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { MongoClient } from "mongodb";
import {
  connectToDatabase,
  DATABASE_URI,
  getAllItems,
  insertNewItem,
} from "./db_utils.js";
import { cors } from "hono/cors";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

const client = new MongoClient(DATABASE_URI);
connectToDatabase(client);

app.use(
  "*",
  cors({
    origin: "*",
  })
);

app.get("/itemsList", async (c) => {
  const itemsData = await getAllItems(client);
  console.log(itemsData);
  return c.json(JSON.stringify(itemsData), 200);
});

serve({
  fetch: app.fetch,
  port,
});
