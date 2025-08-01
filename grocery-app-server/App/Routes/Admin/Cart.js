const express = require('express');
const { addToCart, viewCart, deleteCartItem } = require('../../Contoller/Web/SignUpController');
// const { addToCart } = require('../../Contoller/Web/add-to-cart');

const cartRouter = express.Router();

cartRouter.post('/add-cart',addToCart)
cartRouter.get('/view-cart/:id',viewCart)
cartRouter.delete('/delete-cart',deleteCartItem)

module.exports = cartRouter