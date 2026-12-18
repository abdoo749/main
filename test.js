const password = "SuperSecret123";

// SQL Injection
function getUser(req) {
  const id = req.query.id;
  const sql = "SELECT * FROM users WHERE id = " + id;
  return sql;
}

// XSS
function greet(req) {
  const name = req.query.name;
  return "<h1>Hello " + name + "</h1>";
}

// Command Injection
const { exec } = require("child_process");
function readFile(req) {
  const file = req.query.file;
  exec("cat /var/www/" + file);
}

// خطأ منطقي: = بدل ==
let id = req.query.id;
if (id = 5) {
  console.log("ok");
}
