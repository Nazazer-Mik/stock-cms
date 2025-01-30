import { createMiddleware } from "hono/factory";
import TokenService from "../services/token-service.js";

const authenticator = createMiddleware(async (c, next) => {
  try {
    const authHeader = c.req.header("Authorization") as string;
    if (!authHeader) {
      return c.text("User must be logged in!", 401);
    }

    const accessToken = authHeader.split(" ")[1];
    if (!accessToken) {
      return c.text("User must be logged in!", 401);
    }

    const decodedPayload = await TokenService.validateAccessToken(accessToken);
    if (!decodedPayload) {
      return c.text("User must be logged in!", 401);
    }

    c.set("user", decodedPayload);
    await next();
  } catch (e) {
    return c.text("User must be logged in!", 401);
  }
});

export default authenticator;
