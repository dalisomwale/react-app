const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/api/data", (req, res) => {
  res.json({ message: "Hello from server" });
});

app.post("/api/data", (req, res) => {
  const data = req.body;
  res.json({ received: data });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
