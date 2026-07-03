const moongoose = require('mongoose')

const SeatLockSchema = new moongoose.Schema({
    show:{type:moongoose.Schema.ObjectId,ref:"Show"},
    user:{type:moongoose.Schema.ObjectId,ref:"User"},
    seats:{type:Array,default:[]},
    expiresAt :{type:Date}
},{timestamps:true})


module.exports = moongoose.model("SeatLock",SeatLockSchema)