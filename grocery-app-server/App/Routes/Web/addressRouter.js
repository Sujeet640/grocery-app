const express = require('express');
const { addAddress, getAddress } = require('../../Contoller/Admin/addressController');

const addressRoute = express.Router();

addressRoute.post("/add-address",addAddress);
addressRoute.get("/get-address/:id",getAddress);

module.exports = addressRoute;