let express = require('express');
const adminRoute = require('./Routes/Admin/AdminRouter');
const CatRouter = require('./Routes/Admin/CategoreyRoutes');
const addProduct = require('./Routes/Admin/AddProduct');
const webSiteRouter = require('./Routes/Web/website');
const addressRoute = require('./Routes/Web/addressRouter');
const cartRouter = require('./Routes/Admin/Cart');
const orderRoute = require('./Routes/Web/OrderRouter');



let Route = express.Router();

// Importing the Admin routes
Route.use('/admin',adminRoute);

// Importing the User routes for categorey-page
Route.use('/categorey',CatRouter);

Route.use('/product',addProduct)

// Wesite Routes
Route.use('/web',webSiteRouter)

Route.use('/address',addressRoute)
Route.use('/carts',cartRouter)
Route.use('/order',orderRoute)



// Importing the routes in index page
module.exports = Route;

