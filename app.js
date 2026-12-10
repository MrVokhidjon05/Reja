const express = require("express");
const app = express();
const fs = require("fs");
const mongodb = require("mongodb");

// MongoDB connection
const db = require("./server").db();

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
  if (err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data);
  }
});

// 1. Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code

// 3. Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4. Routes code

// Barcha rejalarni ko'rsatish
app.get("/", function (req, res) {
  db.collection("plans").find().toArray((err, data) => {
    if (err) {
      console.error("ERROR:", err);
      res.end("Xatolik yuz berdi");
    } else {
      res.render("project", { items: data });
    }
  });
});

// Yangi reja qo'shish
app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    console.log(data.ops);
    res.json(data.ops[0]);
  });
});



app.get("/author", (req, res) => {
  res.render("author", { user: user });
});

module.exports = app;