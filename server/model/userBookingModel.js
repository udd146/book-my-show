const mongoose = require('mongoose')

const userBookingSchema = new mongoose.Schema({
  "user":{type:mongoose.Schema.ObjectId, ref:"User"},
  "bookedSeats":{type:Array, default:[]},
  "show":{type:mongoose.Schema.ObjectId,ref:"Show"}
},{timestamps:true})


module.exports = mongoose.model("UserBooking",userBookingSchema)