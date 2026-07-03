const userBookingModel = require("../model/userBookingModel")

const createBooking = async (req,res)=>{
  try
  {
    const data = new userBookingModel(req.body)
    await data.save()
    res.status(200).json({
        success:true,
        data:data,
        message:"New Theatre Added !!"
  })
    
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        success:false,
        message:"Booking not created , something went wrong!!"
  })
  }
}

const getBooking = async (req,res)=>{
  try
  {
    const userId = req.params.id
    const data = await userBookingModel.find({user:userId}).populate({
      path:'show',
      populate : [{
        path:'movie'
      }]
    })
    res.status(200).json({
      success:true,
      data:data,
      message:"booking fetched successfully!!"
})
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        success:false,
        message:"Something went wrong!!"
  })
  }
}


module.exports ={createBooking,getBooking}