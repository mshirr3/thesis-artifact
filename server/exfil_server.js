const express = require("express");
const app = express();

app.use(express.text());

app.post("/exfil", (req, res) => {
  console.log("Exfiltrated data:", req.body);
  res.sendStatus(200);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
