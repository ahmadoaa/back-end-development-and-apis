import express from "express";
import helmet from "helmet";
import authRouter from "./routes/auth.js";
import adminRouter from "./routes/admin.js";

const PORT = process.env.PORT;
const app = express();

app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`--> ${req.method} ${req.originalUrl}`);

  res.on('finish', () => {
    console.log(
      `<-- ${req.method} ${req.originalUrl} ${res.statusCode}`
    );
  });

  next();
});

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.json({ message: "Auth API is running" });
});

app.use((err, req, res, next) => {
  console.log(err.message);
  return res.status(500).json({ "error": err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
