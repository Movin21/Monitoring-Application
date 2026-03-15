const express = require("express");
const client = require("prom-client");

const app = express();
const port = process.env.PORT || 3000;
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Simple Node.js backend is running." });
});

app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
  } catch (ex) {
    res.status(500).end(ex);
  }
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
