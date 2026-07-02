const express = require('express')
const { createBooking } = require('../controller/userBookingController')

const userBookingRouter = express.Router()

userBookingRouter.post('/createBooking',createBooking)

module.exports = userBookingRouter