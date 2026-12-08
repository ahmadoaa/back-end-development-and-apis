const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res)=>{
    res
    .status(200)
    .send("Welcome to Camper Bot's homepage!");
});


app.get("/hobbies", (req, res)=>{
    res
    .status(200)
    .send("I cycle, go boating, and play guitar.");
});


app.get("/skills", (req, res)=>{
    res
    .status(200)
    .send("JavaScript, Node.js, and Express.js!");
});

app.get("/api/profile", (req, res)=>{
    res
    .status(200)
    .type("application/json")
    .send('{"name":"Camper Bot","hobbies":["cycling","boating","guitar"],"skills":["JavaScript","Node.js","Express.js"]}');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});