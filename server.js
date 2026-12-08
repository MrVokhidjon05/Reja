const http = require("http");

const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://ALEX:Ota.902614532@cluster0.vruk1ue.mongodb.net/Reja?retryWrites=true&w=majority";
mongodb.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true }, (err, client) => {
  if (err) {
    console.error("Failed to connect to MongoDB:", err);
  } else {
    module.exports = client;
    console.log("Connected to MongoDB");
    const app = require("./app");
    const server = http.createServer(app);
    let PORT = 3000;
    server.listen(PORT, function () {
      console.log(
        `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
      );
    });
  }
});

