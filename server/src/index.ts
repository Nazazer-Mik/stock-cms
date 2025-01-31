import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { MongoClient } from "mongodb";
import { connectToDatabase, DATABASE_URI } from "./db_utils.js";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import "dotenv/config";

import items from "./routes/items.js";
import records from "./routes/records.js";
import login from "./routes/authentication/login.js";
import register from "./routes/authentication/registration.js";
import activation from "./routes/authentication/activation.js";
import logout from "./routes/authentication/logout.js";
import refresh from "./routes/authentication/refresh.js";

const app = new Hono();

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

export const client = new MongoClient(DATABASE_URI);
connectToDatabase(client);

app.use(
  "*",
  cors({
    origin: process.env.CLIENT_URL as string,
  })
);
app.use(logger());

app.route("/items", items);
app.route("/records", records);
app.route("/authentication/login", login);
app.route("/authentication/register", register);
app.route("/activate", activation);
app.route("/authentication/logout", logout);
app.route("/authentication/refresh", refresh);

serve({
  fetch: app.fetch,
  port,
});
