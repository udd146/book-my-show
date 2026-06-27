const moongoose = require('mongoose')

const MovieSchema = new moongoose.Schema({
    "title" : {type:String,required:true},
    "description" :{type:String,required:true},
    "rating" :{type:String},
    "genre":{type:String,required:true},
    "releaseDate":{type:Date,required:true},
    "language":{type:String,required:true},
    "duration":{type:String,required:true},
    "posterPath":{type:String,required:true},
    
    
},{timestamps:true})


module.exports = moongoose.model("Movie",MovieSchema)