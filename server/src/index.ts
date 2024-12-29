import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { MongoClient } from "mongodb";
import {
  connectToDatabase,
  DATABASE_URI,
  getAllItems,
  getAllRecords,
  getRecordById,
  insertNewItem,
  insertNewStockRecord,
} from "./db_utils.js";
import { cors } from "hono/cors";
import type { Credentials, MinStockRecord, StockRecord } from "./types.js";
import { encodePassword } from "./credentials.js";

const app = new Hono();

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

app.get("/items", async (c) => {
  const itemsData = await getAllItems(client);
  return c.json(itemsData, 200);
});

app.get("/records", async (c) => {
  const records = await getAllRecords(client);

  // Not returning items array
  const reducedRecords = records.map((r, i) => {
    const missingItems = r.stock.filter(
      (item: MinStockRecord) => item.quantity < item.minQuantity
    ).length;

    return {
      _id: r._id,
      timeSubmitted: r.timeSubmitted,
      agent: r.agent,
      itemsMissing: missingItems,
      itemsOrdered: r.itemsOrdered,
    };
  });

  return c.json(reducedRecords, 200);
});

app.get("/records/:id", async (c) => {
  const recordId = c.req.param("id");
  const record = await getRecordById(client, recordId);
  return c.json(record, 200);
});

app.post("/newRecord", async (c) => {
  const recordInfo = (await c.req.json()) as StockRecord;
  insertNewStockRecord(client, recordInfo);
  console.log(
    `Agent ${recordInfo.agent} submitted New Stock Record on ${recordInfo.timeSubmitted}!`
  );
  return c.text("ok", 200);
});

app.post("/authorization/manual", async (c) => {
  const credentials = (await c.req.json()) as Credentials;
  const encodedPassword = encodePassword(credentials.password);
  console.log(encodePassword);

  return c.text("ok", 200);
});

serve({
  fetch: app.fetch,
  port,
});
