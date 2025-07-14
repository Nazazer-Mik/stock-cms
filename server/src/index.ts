import express from "express";
import authRoutes from "./routes/authenticationRouter";

const app = express();

app.use(express.json());

app.use("/authentication", authRoutes);

// app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

// export default app;
