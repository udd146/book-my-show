const express = require('express')
const { createBooking, getBooking } = require('../controller/userBookingController')

const userBookingRouter = express.Router()

userBookingRouter.post('/createBooking',createBooking)

userBookingRouter.get('/getBooking/:id',getBooking)

module.exports = userBookingRouter