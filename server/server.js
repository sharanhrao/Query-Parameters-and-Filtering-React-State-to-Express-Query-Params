import express from "express";
import cors from "cors";
import { threads } from "./data/threads.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/threads", (req, res) => {
  const { search = "", sort = "newest" } = req.query;

  let result = threads.filter((thread) =>
    thread.title.toLowerCase().includes(String(search).toLowerCase())
  );

  if (sort === "oldest") {
    result = [...result].reverse();
  }

  res.json(result);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Threadbase API running at http://localhost:${PORT}`);
});
