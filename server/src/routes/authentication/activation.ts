import { Hono } from "hono";
import { activateUser } from "../../model/authentication.js";
import { client } from "../../index.js";

const app = new Hono();

app.get("/:link", async (c) => {
  const link = c.req.param("link");

  const updated = await activateUser(client, link);
  if (updated) {
    console.log("User was activated!");
  }

  return await c.redirect(process.env.CLIENT_URL as string, 302);
});

export default app;
