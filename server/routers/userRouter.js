const express = require('express')
const {userRegister}= require('../controller/userController')
const userRouter = express.Router()

userRouter.post('/register',userRegister)


module.exports = {userRouter}