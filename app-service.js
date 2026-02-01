// app-service.js
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Node 18+ has fetch built-in.
// If you're on Node < 18, install node-fetch and import it.
const DB_SERVICE_URL = process.env.DB_SERVICE_URL || "http://localhost:3000";

app.get("/", async (req, res) => {
  try {
    const dbResp = await fetch(`${DB_SERVICE_URL}/db/hello`);
    if (!dbResp.ok) {
      throw new Error(`DB-Service returned ${dbResp.status}`);
    }

    const dbData = await dbResp.json();

    const finalText =
      "App Server says! Microservice is running on App-Server! " + dbData.message;

    res.type("text/plain").send(finalText);
  } catch (err) {
    res.status(500).type("text/plain").send(`App Server error: ${err.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`App-Service running on http://localhost:${PORT}`);
});
