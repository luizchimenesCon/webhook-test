const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.post("/webhook", (req, res) => {
  const receivedAt = new Date().toISOString();

  console.log("--- Webhook received ---");
  console.log("Time:", receivedAt);
  console.log("Headers:", req.headers);
  console.log("Query:", req.query);
  console.log("Body:", req.body);
  console.log("------------------------");

  res.status(200).json({ ok: true, receivedAt });
});

// Health check
app.get("/", (req, res) => {
  res.status(200).send("Webhook test server is running. POST to /webhook");
});

app.listen(port, () => {
  console.log(`Webhook test server listening on port ${port}`);
});
