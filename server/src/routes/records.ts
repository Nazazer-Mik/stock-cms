import { Hono } from "hono";
import type { MinStockRecord, StockRecord } from "../types.js";
import { client } from "../index.js";
import {
  deleteStockRecordsByID,
  getAllRecords,
  getRecordById,
  insertNewStockRecord,
} from "../model/records.js";
import { ObjectId } from "mongodb";
import authenticator from "../middleware/auth-middleware.js";

const app = new Hono();

app.get("/", authenticator, async (c) => {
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

app.get("/:id", async (c) => {
  const recordId = c.req.param("id");
  const record = await getRecordById(client, recordId);
  return c.json(record, 200);
});

app.post("/", async (c) => {
  const recordInfo = (await c.req.json()) as StockRecord;
  insertNewStockRecord(client, recordInfo);
  console.log(
    `Agent ${recordInfo.agent} submitted New Stock Record on ${recordInfo.timeSubmitted}!`
  );
  return c.text("ok", 200);
});

app.delete("/", async (c) => {
  const deletionDetails = await c.req.json();
  const records: string[] = deletionDetails.records;

  await deleteStockRecordsByID(client, ...records.map((r) => new ObjectId(r)));
  console.log("Agent XYZ deleted records: " + records);

  return c.text("ok", 200);
});

export default app;
