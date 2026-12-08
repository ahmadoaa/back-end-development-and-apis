import express from "express";
import weatherRouter from "./weather.js";
import path from 'path';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

app.use("/api/weather", weatherRouter);

app.get("/api/info", (req, res) => {
    res.status(200).json({
        name: "Weather Service API",
        version: "1.0.0",
        endpoints: ["/api/weather/:city", "/api/greet/:name", "/api/data"],
    });
});

app.get("/", (req, res) => {
    res.sendFile("index.html");
});

app.get("/api/status", (req, res) => {
    res.status(200).json({
        status: 200
    });
});

app.get("/docs", (req, res) => {
    res.redirect("/api/info");
});

app.get("/api/greet/:name", (req, res) => {
    res.status(200).json({
        name: req.params.name
    });
});

app.route("/api/data")
    .get((req, res) => {
        res.status(200).json({
            status: 200
        });
    })
    .post((req, res) => {
        res.status(201).json({
            status: 201
        });
    });

app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});