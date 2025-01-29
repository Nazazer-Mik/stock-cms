import { Hono } from "hono";
import { getCookie } from "hono/cookie";
import TokenService from "../../services/token-service.js";

const app = new Hono();

app.post("/", async (c) => {
  const refreshToken = getCookie(c, "refreshToken") as string;
  await TokenService.removeToken(refreshToken);
  c.text("User logged out.", 200);
});

export default app;
