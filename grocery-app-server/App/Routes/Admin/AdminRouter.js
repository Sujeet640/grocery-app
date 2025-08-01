let express = require('express');
const { loginAdmin, verifyAdmin } = require('../../Contoller/Admin/adminLoginController');

let adminRoute = express.Router();

adminRoute.post('/login',loginAdmin);
adminRoute.get('/verify',verifyAdmin)


// Importing the routes in Router.js page
module.exports = adminRoute;

