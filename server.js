console.log("Server is running on port 3000");
const express = require('express');
const app = express();
const http = require('http');

// 1. Kirish vaqti static fayllarni ulash
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code

// 3. Views code
app.set("views", "views");
app.set("view engine", "ejs"); //BSSR 

// 4. Routes code
app.get("/", function (req, res)  {
  res.end("<h1>Hello World By ALEX!</h1>");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});