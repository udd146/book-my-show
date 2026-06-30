const mongoose = require('mongoose')

const TheatreSchema = new mongoose.Schema({
    "title" : {type:String,required:true},
    "location" :{type:String,required:true},
    "totalScreens":{type:Number,required:true},
    "owner":{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    "email":{type:String,required:true},
    "isActive":{type:Boolean,required:true,default:false},
    "posterPath":{type:String},
  },{timestamps:true})


module.exports = mongoose.model("Theatre",TheatreSchema)