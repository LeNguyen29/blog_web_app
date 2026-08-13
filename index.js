import express from "express";
import ejs from "ejs";

const SERVER_PORT = 3000;

var app = express();

app.set("view engine", ejs);
app.set(express.static("public"));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.listen(SERVER_PORT, () => {
    console.log("SERVER LISTENING ON PORT " + SERVER_PORT);
});