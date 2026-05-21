const Cart = require("../models/Cart");

const addToCart = async (req, res) => {

  const cart = await Cart.create({
    userId: req.user,
    productId: req.body.productId
  });

  res.status(201).json(cart);
};

const getCart = async (req, res) => {

  const cartItems = await Cart.find({
    userId: req.user
  });

  res.json(cartItems);
};

module.exports = {
  addToCart,
  getCart
};