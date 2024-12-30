import { Hono } from "hono";
import { client } from "../index.js";
import { getAllItems } from "../model/items.js";

const app = new Hono();

app.get("/", async (c) => {
  const itemsData = await getAllItems(client);
  return c.json(itemsData, 200);
});

export default app;
