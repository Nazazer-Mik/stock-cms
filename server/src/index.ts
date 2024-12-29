import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { MongoClient } from "mongodb";
import {
  connectToDatabase,
  DATABASE_URI,
  findSalt,
  findUser,
  getAllItems,
  getAllRecords,
  getRecordById,
  insertNewItem,
  insertNewStockRecord,
} from "./db_utils.js";
import { cors } from "hono/cors";
import type {
  Credentials,
  MinStockRecord,
  StockRecord,
  UserSalt,
} from "./types.js";
import { CreateNewUser, encodePassword } from "./credentials.js";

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

app.post("/authorization/login", async (c) => {
  const credentials = (await c.req.json()) as Credentials;
  const user = (await findUser(
    client,
    credentials.email
  )) as Credentials | null;
  const errorMsg = "Access denied. Invalid user credentials.";

  if (!user) {
    return c.text(errorMsg, 403);
  }

  const saltRecord = (await findSalt(
    client,
    credentials.email
  )) as UserSalt | null;

  if (!saltRecord) {
    return c.text("No salt found for given user.", 500);
  }
  const salt = saltRecord.salt;
  const encodedPassword = encodePassword(credentials.password, salt);

  if (encodedPassword !== user.password) {
    return c.text(errorMsg, 403);
  }

  return c.text("Login successfull.", 200);
});

app.post("/authorization/register", async (c) => {
  const credentials = (await c.req.json()) as Credentials;

  try {
    CreateNewUser(client, credentials);
    console.log(
      `New user completed registration with name ${credentials.name}.`
    );
    return c.text("User created successfully!", 200);
  } catch (e) {
    const msg = "Exception raised when creating new user";
    console.error(`${msg}: \n ${e}`);
    return c.text(`${msg}. ${(e as Error).message}`, 500);
  }
});

serve({
  fetch: app.fetch,
  port,
});
