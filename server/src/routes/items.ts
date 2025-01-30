import { Hono } from "hono";
import { client } from "../index.js";
import { getAllItems } from "../model/items.js";
import authenticator from "../middleware/auth-middleware.js";

const app = new Hono();

app.get("/", authenticator, async (c) => {
  const itemsData = await getAllItems(client);
  return c.json(itemsData, 200);
});

export default app;
