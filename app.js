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
  console.log("Formadan keldi:", req.body);
  const reja = req.body.item || req.body.reja;
  if (!reja) return res.redirect("/");

  db.collection("plans").insertOne({ reja: reja }, (err, result) => {
    if (err) {
      console.error(err);
      res.end("Xatolik yuz berdi");
    } else {
      res.redirect("/");
    }
  });
});

// Bitta rejani o'chirish
app.post("/delete-item", async (req, res) => {
  const id = req.body.id;
  await db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id) });
  res.json({ state: "success" });
});



app.get("/author", (req, res) => {
  res.render("author", { user: user });
});

module.exports = app;