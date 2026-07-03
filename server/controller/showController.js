const showModel = require("../model/showModel")
 

const createShow  = async (req,res)=>{
    try
    {
       const data = new showModel(req.body)
       await data.save()
       res.status(200).json({
        "success":true,
        "data":data,
        "message":"Show created successfully"
     })

    }
    catch(e)
    {
        res.status(500).json({
            "success":false,
            "message":"Some error happened , show does not created"
         })
    }
}

const getShowsbyTheatre = async (req,res)=>{
  try
  {
    const theatreId = req.params.id
    const data = await showModel.find({"theatre":theatreId}).populate('movie')
    res.status(200).json({
        "success":true,
        "data":data,
        "message":"Show Fetched"
     })
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        "success":false,
        "message":"Some error happened , show does not fetched"
     })
  }
}

 
const getShowById  = async (req,res)=>{
  try
  {
     const id = req.params.id
     const response = await showModel.findById(id).populate('movie')
     res.status(200).json({
      "success":true,
      "data":response,
      "message":"Show Fetched"
   })
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        "success":false,
        "message":"Some error happened , show does not fetched"
     })
  }
}

const getShows = async (req,res)=>{
    try
    {
        
       const {movie,date} = req.query
       const response = await showModel.find({movie:movie,date:date}).populate('theatre')
        

       let uniqueTheatre = []
       response.forEach(data =>{
        let isUnique = uniqueTheatre.find(u=> u._id === data.theatre._id)
         if(!isUnique)
         {
           let showOfThisTheatre = response.filter(showObj =>{
            return showObj.theatre._id == data.theatre._id
           })
            
           uniqueTheatre.push({...data.theatre._doc,shows:showOfThisTheatre})
         }
       })
       
       res.status(200).json({
        "success":true,
        "data":uniqueTheatre,
        "message":"Show Fetched"
     })
      
    }
    catch(e)
    {  
        console.log(e)
        res.status(500).json({
            "success":false,
            "message":"Some error happened , show does not fetched"
         })
      } 
    
}

const updateBooking  =  async (req,res)=>{
   try
   { 
   const showId = req.body._id
   const response = await showModel.findByIdAndUpdate(showId,req.body)
   res.status(200).json({
      "success":true,
      "data":response,
      "message":"Show updated successfully"
   })
   }
   catch(e)
   {
      console.log(e)
      res.status(500).json({
          "success":false,
          "message":"Some error happened , show does not get updated"
       })
    } 
   
}
 


module.exports = {createShow,getShowsbyTheatre,getShows,getShowById,updateBooking}