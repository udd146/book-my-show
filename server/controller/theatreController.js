const theatreModel = require("../model/theatreModel")
const { find } = require("../model/userModel")

 
const createTheatre  = async (req,res)=>{
  try
  {
       console.log(req.body,"data") 
       const newTheatre= new theatreModel(req.body)
        await newTheatre.save()

        res.status(200).json({
            success:true,
            data:newTheatre,
            message:"New Theatre Added !!"
      })
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        success:true,
        message:"Something Went Wrong , Theatre is not added !!"
  })
  }
}

const getTheatreByOwner = async (req,res)=>{
  try
  {
    const ownerId = req.params.id
    const data = await theatreModel.find({"owner":ownerId})
    res.status(200).json({
         success:true,
         data:data
    })
  }
  catch(e)
  {
    res.status(500).json({
        success:false,
        message:"Something went wrong"
   })
  }
    
}

const getAllTheatre = async (req,res)=>{
    try
    {
     const data = await theatreModel.find()
      res.status(200).json({
           success:true,
           data:data
      })
    }
    catch(e)
    {
      res.status(500).json({
          success:false,
          message:"Something went wrong"
     })
    }
      
  }

  const approveTheatre = async (req,res)=>{
   try{
     const theatreId = req.params.id
     const data = await theatreModel.findByIdAndUpdate(theatreId,{isActive:true})
     res.status(200).json({
        success:true,
        message:"Theatre is Approved !!"
     })
   }
   catch(e)
   {
    res.status(500).json({
        success:true,
        message:"Something went wrong !!"
     })
   }
  }

  const blockTheatre = async (req,res)=>{
    try{
      const theatreId = req.params.id
      const data = await theatreModel.findByIdAndUpdate(theatreId,{isActive:false})
      res.status(200).json({
         success:true,
         message:"Theatre is Blocked !!"
      })
    }
    catch(e)
    {
     res.status(500).json({
         success:true,
         message:"Something went wrong !!"
      })
    }
   }

module.exports = {createTheatre,getTheatreByOwner,getAllTheatre,approveTheatre,blockTheatre}