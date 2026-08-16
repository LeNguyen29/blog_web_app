import express, { urlencoded } from "express";
import ejs from "ejs";
import * as fs from 'node:fs/promises';

const SERVER_PORT = 3000;

var app = express();

var blogPosts = [];

app.set("view engine", ejs);

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/browse", (req, res) => {
    res.render("browse.ejs", blogPosts);
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.post("/publishBlog", (req, res) => {
    console.log("PUBLISH TRIGGERED!")
    console.log(req.body);

    blogPosts.push(req.body);

    console.log(blogPosts);
    saveData();

    res.render("browse.ejs");
});

app.listen(SERVER_PORT, () => {
    console.log("SERVER LISTENING ON PORT " + SERVER_PORT);
});

async function saveData() {
    try {
        // The '2' argument formats/indents the file nicely (pretty print)
        const jsonString = JSON.stringify(blogPosts, null, 2);
        await fs.writeFile('blogPosts.json', jsonString, 'utf8');
        console.log('File successfully saved!');
    } catch (error) {
        console.log('Error writing file:', error);
    }
}