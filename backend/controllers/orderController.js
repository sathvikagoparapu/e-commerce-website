const Order = require("../models/Order");

const placeOrder = async (req, res) => {

  const order = await Order.create({
    userId: req.user,
    products: req.body.products,
    totalAmount: req.body.totalAmount
  });

  res.status(201).json(order);
};

const getOrders = async (req, res) => {

  const orders = await Order.find({
    userId: req.user
  });

  res.json(orders);
};

module.exports = {
  placeOrder,
  getOrders
};