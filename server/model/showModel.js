const moongoose = require('mongoose')

const ShowSchema = new moongoose.Schema({
    "name" : {type:String,required:true},
    "date":{type:String,required:true},
    "ticketPrice" :{type:Number,required:true},
    "totalSeats":{type:Number,required:true},
    "bookedSeats":{type:Array,default:[]},
    "time":{type:String,required:true},
    "theatre":{type:moongoose.Schema.ObjectId, ref:"Theatre"},
    "movie":{type:moongoose.Schema.ObjectId,ref:"Movie"}
    

},{timestamps:true})


module.exports = moongoose.model("Show",ShowSchema)