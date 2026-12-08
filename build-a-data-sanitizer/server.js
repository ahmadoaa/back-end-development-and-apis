import express from "express";
import { inputCleaner, inputValidator } from "./middleware.js";
import { readFileSync } from 'fs';
import path from "path";
import { fileURLToPath } from 'url';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//app.use(inputCleaner);
//app.use(inputValidator);

app.get("/", (req, res) => {
    res.redirect("/form");
});

app.get("/form", (req, res) => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const formPath = path.join(__dirname, "public/index.html");
    const formHTML = readFileSync(formPath, { encoding: "utf8" });

    res.status(200).send(formHTML);
});

app.post("/submit", inputCleaner, inputValidator, (req, res) => {    
    res.status(200).json({
        "username": req.body?.username || '',
        "comment": req.body?.comment || ''
    });
});

app.listen(3000, () => {
    console.log(`Server started at http://localhost:3000/`);
});