const express = require('express');
const { signUp, login, verifyUser } = require('../../Contoller/Web/SignUpController');
const webSiteRouter = express.Router();

webSiteRouter.post('/user/sign-up',signUp);
webSiteRouter.post('/user/login',login)
webSiteRouter.get('/user/verify',verifyUser)

module.exports = webSiteRouter;