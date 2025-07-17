import express from "express";
import authRoutes from "./routes/authenticationRouter";
import ErrorMiddleware from "./middlewares/error-middleware";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import "dotenv/config";

mongoose.connect("mongodb://mongo/", {
  user: "root",
  pass: "example",
  dbName: "stock-erp",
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

app.use("/authentication", authRoutes);

app.use(ErrorMiddleware);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
