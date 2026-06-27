const movieModel = require("../model/movieModel")


const getAllMovies = async(req,res)=>{
    try
    {
         const movies = await movieModel.find()
         
         res.status(200).json({
            "success":true,
            "data":movies
         })
    }
    catch(e)
    {
        res.status(500).json({
            "success":false,
            "message":"Something went wrong !!"
         })
    }
}

const getMovie = async(req,res) =>{
    try{
         const movieId = req.params.id
         const movie = await movieModel.findById(movieId)
         res.status(200).json({
            "success":true,
            "data":movie
         })
    }
    catch(e)
    {
        res.status(200).json({
            "success":false,
            "message":"Something went wrong !!"
         })
    }
}

const createMovie = async (req,res)=>{
    try{
         
      const movie = new movieModel(req.body)
      await movie.save()
      res.status(200).json({
        "success":true,
        "message":"Movie Updated Successfully",
        "data":movie
    })
    }
    catch(e)
    {
        res.status(200).json({
            "success":false,
            "message":"Not able to create Movie!!"
         })
    }
}

const updateMovie = async (req,res)=>{
    try
    {
    
        const movieId = req.body._id
        const movie = await movieModel.findByIdAndUpdate(movieId,req.body)

        res.status(200).json({
            "success":true,
            "message":"Movie Updated Successfully",
            "data":movie
        })
    }
    catch(e)
    {
        res.status(200).json({
            "success":false,
            "message":"Not able to update movie , Something went wrong!!"
         })
    }
}

const deleteMovie = async (req,res) =>{
    try{
       const movieId = req.params.id
       await movieModel.findByIdAndDelete(movieId)
       
       res.status(200).json({
        "success":true,
        "message":"Movie Deleted Successfully",
      })
    }
    catch(e)
    {
        res.status(200).json({
            "success":false,
            "message":"Not able to delete movie , Something went wrong!!"
         })
    }
}

module.exports = {getAllMovies,getMovie,createMovie,updateMovie,deleteMovie}