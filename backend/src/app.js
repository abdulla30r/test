import express from "express";
import cors from "cors";
import quranRouter from "./routes/quran.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "running" });
});

app.use("/api", quranRouter);

export default app;
