import { Hono } from "hono";
import type { MinStockRecord, StockRecord } from "../types.js";
import { client } from "../index.js";
import {
  getAllRecords,
  getRecordById,
  insertNewStockRecord,
} from "../model/records.js";

const app = new Hono();

app.get("/", async (c) => {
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

app.post("/new", async (c) => {
  const recordInfo = (await c.req.json()) as StockRecord;
  insertNewStockRecord(client, recordInfo);
  console.log(
    `Agent ${recordInfo.agent} submitted New Stock Record on ${recordInfo.timeSubmitted}!`
  );
  return c.text("ok", 200);
});

export default app;
