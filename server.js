const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// Static folder for images
app.use("/uploads", express.static("uploads"));

// Payment Mock API
app.post("/api/payment", (req, res) => {
  const { amount } = req.body;

  if (amount > 0) {
    return res.json({ status: "success", message: "Payment Successful" });
  }
  res.status(400).json({ status: "failed", message: "Invalid Amount" });
});

// Test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);