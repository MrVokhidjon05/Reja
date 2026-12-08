const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
  if (err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data);
  }
});

// Rejalarni fayldan o'qish va yozish
const PLANS_FILE = "database/plans.json";

function readPlans() {
  try {
    return JSON.parse(fs.readFileSync(PLANS_FILE, "utf8"));
  } catch (err) {
    return [];
  }
}

function savePlans(plans) {
  fs.writeFileSync(PLANS_FILE, JSON.stringify(plans, null, 2));
}

// 1. Kirish vaqti static fayllarni ulash
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code

// 3. Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4. Routes code
app.get("/", function (req, res) {
  res.render("project", { items: readPlans() });
});

app.post("/create-item", (req, res) => {
  const text = (req.body.item || "").trim();
  if (text) {
    const plans = readPlans();
    plans.push({ id: Date.now().toString(), reja: text });
    savePlans(plans);
  }
  res.redirect("/");
});

app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  const plans = readPlans().filter((p) => p.id !== id);
  savePlans(plans);
  res.json({ state: "success" });
});

app.get("/author", (req, res) => {
  res.render("author", { user: user });
});



const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`);
});