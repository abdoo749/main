const express = require("express");
const { exec } = require("child_process");
const app = express();

// SQL Injection
app.get("/user", (req, res) => {
  const id = req.query.id;
  const sql = "SELECT * FROM users WHERE id = " + id;
  db.query(sql);
});

// XSS
app.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

// Command Injection
app.get("/file", (req, res) => {
  exec("cat /var/www/" + req.query.file);
});

app.listen(3000);
