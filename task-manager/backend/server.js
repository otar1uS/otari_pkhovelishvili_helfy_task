import express from "express";
import cors from "cors";
import taskRoutes from "./routes/tasks.js";
const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use((_, res) => res.status(404).json({ error: "route not found" }));
app.use((err, _, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "problem on server" });
});
app.listen(port, () => console.log(`server started `));
