import express from "express";
import helmet from "helmet";

import authRoutes from "./routes/auth.js";
import watchlistRoutes from "./routes/watchlist.js";

import { authenticate } from "./middleware/authenticate.js";

const PORT = process.env.PORT;
const app = express();

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Family Movie Watchlist API");
});

app.use((req, res, next) => {
  console.log(`--> ${req.method} ${req.originalUrl}`);

  res.on('finish', () => {
    console.log(
      `<-- ${req.method} ${req.originalUrl} ${res.statusCode}`
    );
  });

  next();
});


app.use("/api/auth", authRoutes);
app.use("/api/watchlist", authenticate, watchlistRoutes);

app.use((err, req, res, next) => {
  console.log(err.message);
  return res.status(500).json({ "error": err.message });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
