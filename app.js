const express = require("express");
const applicationRouter = require("./routes/application.route")
const app = express();

app.use(express.json());

app.use(express.static(__dirname));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Welcome route, just to confirm the server is alive.
app.get("/", (req, res) => {
  res.send("Welcome to the Job Tracker API");
});


app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal server error" });
});


app.get("/application",applicationRouter)

app.listen(3000, () => {
  console.log("Job Tracker API running on http://localhost:3000");
});