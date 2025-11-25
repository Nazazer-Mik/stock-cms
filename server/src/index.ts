import express from "express";
import authRoutes from "./routes/authenticationRouter";
import usersRoutes from "./routes/usersRouter";
import itemsRoutes from "./routes/itemsRouter";
import recordsRoutes from "./routes/recordsRouter";
import ErrorMiddleware from "./middlewares/error-middleware";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import "dotenv/config";
import WhiteListModel from "./models/whitelist-model";
import AuthMiddleware from "./middlewares/auth-middleware";
import { Router } from "express";
import path from "path";

mongoose
  .connect("mongodb://mongo/", {
    user: "root",
    pass: "example",
    dbName: "stock-erp",
  })
  .then(async () => {
    // Adding first user to whitelist
    const email = process.env.ADMIN_EMAIL;
    const record = await WhiteListModel.findOne({ email });
    if (!record) {
      WhiteListModel.create({ email, addedBy: "System" });
    }
  });

const app = express();

app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_ADDRESS,
  })
);
app.use(cookieParser());
app.use(express.json());

const api = Router();
app.use("/api", api);

api.use("/authentication", authRoutes);
api.use("/users", AuthMiddleware, usersRoutes);
api.use("/items", AuthMiddleware, itemsRoutes);
api.use("/records", AuthMiddleware, recordsRoutes);

app.use(ErrorMiddleware);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
