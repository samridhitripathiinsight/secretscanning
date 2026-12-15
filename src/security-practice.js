const express = require("express");
const app = express();

app.get("/run", (req, res) => {
  const userInput = req.query.code;

  // Intentionally vulnerable: user input passed to eval
  eval(userInput);

  res.send("Executed");
});
