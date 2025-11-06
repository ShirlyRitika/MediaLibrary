// src/app.ts
import express from "express";
import cors from "cors";
import mediaRouter from "./routes/mediaRoutes"; // <-- updated import

const app = express();
app.use(cors());
app.use(express.json());
app.use("/media", mediaRouter);

export default app;
