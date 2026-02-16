const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

const port = 3000;

app.listen(port, () => {
  console.log("listening...");
});

console.log("Server file fully executed");
