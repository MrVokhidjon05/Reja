console.log("Server is running on port 3000");
const express = require('express');
const app = express();
const http = require('http');
const fs = require('fs');

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
  if(err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data)
  }
});


// 1. Kirish vaqti static fayllarni ulash
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code

// 3. Views code
app.set("views", "views");
app.set("view engine", "ejs"); //BSSR 

// 4. Routes code
app.post("/create-item",  (req, res) => {
  console.log(req.body);
  res.json({ test: "success" });
});

app.get('/author', function (req, res) {
  res.render('author', { user: user });
});

app.get("/main", function (req, res) {
  res.end(`<h1>Hello World By ALEX!</h1>`);
});

app.get("/gift", function (req, res) {
  res.end(`<h1>Gift Page</h1>`);
});

app.get("/", function (req, res)  {
  res.render('project');
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});