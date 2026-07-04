const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");

// Get all products (Public)
router.get("/", getProducts);

// Create product (Protected)
router.post("/", protect, createProduct);

module.exports = router;