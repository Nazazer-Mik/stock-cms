import express from "express";
import authRoutes from "./routes/authenticationRouter";
import ErrorMiddleware from "./middlewares/error-middleware";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";

mongoose.connect("mongodb://mongo/test");

const app = express();

console.log(process.env.CLIENT_ADDRESS);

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
