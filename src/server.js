const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Simple Node.js backend is running." });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/echo", (req, res) => {
  res.json({
    received: req.body,
  });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
