import express, { json } from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(json());

app.get("/", (req, res) => {
  res.json({ message: "JobTrackr API running" });
});

export default app;