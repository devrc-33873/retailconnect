const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// Customer: place an order
router.post("/", requireAuth, async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, quantity }]
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }
      total += product.price * item.quantity;
      orderItems.push({ product: product._id, quantity: item.quantity, priceAtPurchase: product.price });
      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({ user: req.user.id, items: orderItems, total });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Customer: view own orders
router.get("/my", requireAuth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("items.product");
  res.json(orders);
});

// Admin: view all orders
router.get("/", requireAuth, requireAdmin, async (req, res) => {
  const orders = await Order.find().populate("user", "name email").populate("items.product");
  res.json(orders);
});

// Admin: update order status
router.put("/:id/status", requireAuth, requireAdmin, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

module.exports = router;
