const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const auth = require("../middleware/authMiddleware");
const multer = require("multer");

// Multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Add Product (Protected)
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      image: req.file.path
    });

    await product.save();
    res.json(product);

  } catch (err) {
    res.status(500).json({ msg: "Error adding product" });
  }
});

// Get All Products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

module.exports = router;