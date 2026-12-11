
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Test API
app.get("/api/users", (req, res) => {
  res.json({
    success: true,
    message: "Backend connected successfully for LeagalAssist AI :) HappyCoding!",
    users: [
      { id: 1, name: "Yash Munde" },
      { id: 2, name: "Yash Sharma" }
    ]
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
