const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  getProducts,
  addProduct
} = require("../controllers/productController");

router.get("/", getProducts);

router.post("/", protect, admin, addProduct);

module.exports = router;