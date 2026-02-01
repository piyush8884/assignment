// db-service.js
const express = require("express");
const app = express();

const PORT = process.env.PORT || 4000;

app.get("/db/hello", (req, res) => {
  // This is what the DB server "says" back to the App server
  res.json({
    message: "DB-Server says Hello App-Server! DB-Server is responding on your request Perfectly."
  });
});

app.listen(PORT, () => {
  console.log(`DB-Service running on http://localhost:${PORT}`);
});
