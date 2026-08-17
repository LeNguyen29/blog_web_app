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

async function loadData() {
  try {
    const rawData = await fs.readFile('blogPosts.json', 'utf-8');
    
    const jsonData = JSON.parse(rawData);

    // console.log(jsonData);
    
    blogPosts = jsonData;
  } catch (error) {
    console.error('Error reading the file:', error);
  }
}

loadData();

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/browse", (req, res) => {
    res.render("browse.ejs", {blogPosts: blogPosts});
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.get("/readBlog", (req, res) => {
    // console.log(req.query.blogId);

    const blogId = req.query.blogId;

    const blog = blogPosts.find((obj) => obj.postID == blogId);
    // console.log(blog);

    res.render("readBlog.ejs", {blog: blog});
})

app.post("/publishBlog", (req, res) => {
    console.log("PUBLISH TRIGGERED!")
    // console.log(req.body);
    const blog = req.body;

    blog["postID"] = String(Date.now());
    
    blogPosts.push(req.body);

    // console.log(blogPosts);
    saveData();

    res.render("browse.ejs", {blogPosts: blogPosts});
});

app.post("/deleteBlog", (req, res) => {
    // console.log(req.body.blogId);
    const blogId = req.body.blogId;

    const blogIndex = blogPosts.findIndex((obj) => obj.postID == blogId);

    if (blogIndex !== -1) {
        blogPosts.splice(blogIndex, 1);
    }
    console.log(blogPosts);
    saveData();

    // Client side
    // window.location.reload();

    // Server side 
    // - Tell client to go back to page that sent the request
    // res.redirect(req.get('referer'));
    
    // - Redirect the page to refresh it
    res.redirect('/browse'); 
});

app.post("/editBlog", (req, res) => {
    const blogId = req.body.blogId;
    const blog = blogPosts.find((obj) => obj.postID == blogId);

    res.render("editBlog.ejs", {blog: blog});
});

app.post("/saveEdit", (req, res) => {
    console.log("EDIT SAVING");
    console.log(req.body);
    const blogId = req.body.postID;
    const blog = blogPosts.find((obj) => obj.postID == blogId);
    
    console.log(blog);

    if (blog) {
        blog.postTitle = req.body.postTitle;
        blog.authorName = req.body.authorName;
        blog.blogContent = req.body.blogContent;
    }

    console.log(blogPosts);

    saveData();

    res.render("browse.ejs", {blogPosts: blogPosts});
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

app.listen(SERVER_PORT, () => {
    console.log("SERVER LISTENING ON PORT " + SERVER_PORT);
});