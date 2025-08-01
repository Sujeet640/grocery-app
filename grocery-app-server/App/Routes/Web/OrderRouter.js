const express = require('express');
const { placeOrder, getPlaceOrder, getAllOrder } = require('../../Contoller/Web/OrderController');


const orderRoute = express.Router();

orderRoute.post('/create-order',placeOrder);
orderRoute.get('/view-order',getPlaceOrder);
orderRoute.get('/get-all-order',getAllOrder);


module.exports = orderRoute;